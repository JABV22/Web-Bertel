import ExcelJS from "exceljs";
import type { Student } from "@/services/school-students";

const missing = "Sin registrar";
type CellValue = string | number;

function addSheet(workbook: ExcelJS.Workbook, name: string, headers: string[], widths: number[], rows: CellValue[][]) {
  const sheet = workbook.addWorksheet(name, { views: [{ state: "frozen", ySplit: 1 }] });
  sheet.columns = headers.map((header, index) => ({ header, width: widths[index] }));
  sheet.getRow(1).height = 30;
  sheet.getRow(1).eachCell((cell) => {
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF183153" } };
    cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
    cell.alignment = { wrapText: true, vertical: "middle" };
  });
  rows.forEach((values, index) => {
    const row = sheet.addRow(values);
    row.eachCell({ includeEmpty: true }, (cell) => {
      cell.alignment = { wrapText: true, vertical: "top" };
      if (index % 2 === 1) cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF1F5FA" } };
      if (typeof cell.value === "string") cell.numFmt = "@";
    });
  });
  sheet.autoFilter = { from: { row: 1, column: 1 }, to: { row: Math.max(1, sheet.rowCount), column: headers.length } };
}

function addCount(groups: Map<string, { key: CellValue[]; count: number; schools: Set<string> }>, key: CellValue[], institution?: string) {
  const encoded = JSON.stringify(key);
  const group = groups.get(encoded) ?? { key, count: 0, schools: new Set<string>() };
  group.count++;
  if (institution) group.schools.add(institution);
  groups.set(encoded, group);
}

export async function buildSchoolWorkbook(students: Student[], year: number, filters: [string, string][], generated: string) {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "Preicfés Bertel";
  const gradeGroups = new Map<string, { key: CellValue[]; count: number; schools: Set<string> }>();
  const gradeOrder = new Map<string, number>();
  const institutionGroups = new Map<string, { key: CellValue[]; count: number; schools: Set<string> }>();
  const locationGroups = new Map<string, { key: CellValue[]; count: number; schools: Set<string> }>();
  const date = new Intl.DateTimeFormat("es-CO", { dateStyle: "medium", timeZone: "America/Bogota" });
  const rows = students.map((student) => {
    const location = [student.department ?? missing, student.municipality ?? missing];
    addCount(gradeGroups, [year, student.grade ?? missing]);
    if (student.grade && student.grade_order !== null) gradeOrder.set(student.grade, student.grade_order);
    addCount(institutionGroups, [...location, student.school ?? missing, student.campus || missing]);
    addCount(locationGroups, location, student.school ? JSON.stringify([...location, student.school]) : undefined);
    return [
      student.id_document_number ?? missing, student.document_type ?? "", student.id_document_number ?? "", student.first_name ?? "",
      student.last_name ?? "", student.email ?? "", student.phone ?? "", student.school_year ?? missing,
      student.grade ?? missing, student.school ?? missing, student.campus || missing,
      student.municipality ?? missing, student.department ?? missing,
      ({ active: "Activo", inactive: "Inactivo", blocked: "Bloqueado" } as Record<string, string>)[student.status] ?? student.status,
      date.format(new Date(student.created_at)), student.grade_id && student.school_id ? "Sí" : "No",
    ];
  });
  addSheet(workbook, "Estudiantes", [
    "ID del estudiante", "Tipo de documento", "Número de documento", "Nombres", "Apellidos", "Correo", "Teléfono",
    "Año escolar", "Grado", "Institución educativa", "Sede de la institución", "Municipio de la institución",
    "Departamento de la institución", "Estado del perfil", "Fecha de registro", "Información escolar completa",
  ], [40, 22, 24, 24, 24, 36, 22, 16, 19, 35, 25, 25, 27, 20, 21, 27], rows);
  const summary = (groups: typeof gradeGroups) => [...groups.values()].map(({ key, count }) => [...key, count]);
  const byGrade = summary(gradeGroups).sort((a, b) =>
    (gradeOrder.get(String(a[1])) ?? Infinity) - (gradeOrder.get(String(b[1])) ?? Infinity) ||
    String(a[1]).localeCompare(String(b[1]), "es", { numeric: true }));
  addSheet(workbook, "Resumen por grado", ["Año escolar", "Grado", "Estudiantes"], [18, 26, 18], byGrade);
  addSheet(workbook, "Resumen por institución", ["Departamento", "Municipio", "Institución", "Sede", "Estudiantes"],
    [25, 25, 35, 26, 18], summary(institutionGroups));
  addSheet(workbook, "Resumen por ubicación", ["Departamento", "Municipio", "Estudiantes", "Instituciones identificadas"],
    [25, 25, 18, 29], [...locationGroups.values()].map(({ key, count, schools }) => [...key, count, schools.size]));
  addSheet(workbook, "Datos de exportación", ["Campo", "Valor"], [28, 48], [
    ["Fecha (Bogotá)", generated], ["Año escolar", year], ["Estudiantes exportados", students.length],
    ...(filters.length ? filters : [["Filtros", "Sin filtros"]]),
  ]);
  return workbook.xlsx.writeBuffer();
}
