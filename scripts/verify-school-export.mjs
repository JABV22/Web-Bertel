import assert from "node:assert/strict";
import fs from "node:fs";
import Module from "node:module";
import path from "node:path";
import ts from "typescript";
import ExcelJS from "exceljs";

function loadTypescript(filename, imports = {}) {
  const absolute = path.resolve(filename);
  const source = ts.transpileModule(fs.readFileSync(absolute, "utf8"), {
    compilerOptions: { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.CommonJS, esModuleInterop: true },
  }).outputText;
  const compiledModule = new Module(absolute);
  compiledModule.filename = absolute;
  const localRequire = Module.createRequire(absolute);
  compiledModule.require = (name) => imports[name] ?? localRequire(name);
  compiledModule._compile(source, absolute);
  return compiledModule.exports;
}

const { buildSchoolWorkbook } = loadTypescript("src/services/school-workbook.ts");
const students = Array.from({ length: 1103 }, (_, index) => {
  const school = index % 2 === 1;
  return {
    id: String(index), document_type: "TI", id_document_number: "000000000001234567",
    first_name: "=2+2", last_name: "Álvarez", phone: "+05700012",
    email: "example@example.invalid", status: "active", created_at: "2026-12-01T03:00:00Z",
    school_year: school ? 2026 : null, grade: school ? "Grado 11" : null,
    grade_id: school ? "g" : null, grade_order: school ? 11 : null, school_id: school ? "s" : null,
    school: school ? "Institución A" : null, campus: school ? "Principal" : null,
    municipality: school ? "Montería" : null, department: school ? "Córdoba" : null,
  };
});

let actor = "admin";
let failPage = false;
const calls = [];
const { GET } = loadTypescript("src/app/(portal)/administracion/estudiantes/excel/route.ts", {
  "@/lib/supabase/server": { createClient: async () => ({
    auth: { getUser: async () => ({ data: { user: actor === "anonymous" ? null : { id: actor } } }) },
    rpc: async () => ({ error: actor === "admin" ? null : { code: "42501" } }),
  }) },
  "@/services/school-students": {
    bogotaDate: () => "2026-11-30",
    parseStudentFilters: (params) => ({ year: 2026, filters: { department: params.get("department") } }),
    loadStudents: async (year, filters, offset, limit) => {
      calls.push([year, filters.department, offset]);
      if (failPage && offset) throw new Error("Could not load page");
      return { total: students.length, rows: students.slice(offset, offset + limit) };
    },
  },
  "@/services/school-workbook": { buildSchoolWorkbook },
});

async function verify() {
  const request = new Request("https://example.invalid/estudiantes/excel?department=Cordoba");
  const response = await GET(request);
  assert.equal(response.status, 200);
  assert.deepEqual(calls, [[2026, "Cordoba", 0], [2026, "Cordoba", 500], [2026, "Cordoba", 1000]]);
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(await response.arrayBuffer());
  const detail = workbook.getWorksheet("Estudiantes");
  assert.equal(detail.rowCount, 1104);
  assert.equal(detail.getCell("A2").value, "000000000001234567");
  assert.equal(detail.getCell("C2").value, "000000000001234567");
  assert.equal(detail.getCell("D2").value, "=2+2");
  assert.equal(detail.getCell("D2").type, ExcelJS.ValueType.String);
  assert.equal(detail.getCell("E2").value, "Álvarez");
  assert.equal(detail.getCell("G2").value, "+05700012");
  assert.equal(detail.getCell("O2").value,
    new Intl.DateTimeFormat("es-CO", { dateStyle: "medium", timeZone: "America/Bogota" }).format(new Date(students[0].created_at)));
  assert.equal(detail.getCell("P2").value, "No");
  for (const [name, column] of [["Resumen por grado", 3], ["Resumen por institución", 5], ["Resumen por ubicación", 3]]) {
    const sheet = workbook.getWorksheet(name);
    let total = 0;
    for (let row = 2; row <= sheet.rowCount; row++) total += sheet.getCell(row, column).value;
    assert.equal(total, students.length);
  }
  failPage = true;
  assert.equal((await GET(request)).status, 503);
  for (const role of ["profesor", "estudiante", "anonymous"]) {
    actor = role;
    assert.equal((await GET(request)).status, role === "anonymous" ? 401 : 403);
  }
  console.log("Verified 1103 students over three pages, workbook contents, totals and route authorization.");
}

verify().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
