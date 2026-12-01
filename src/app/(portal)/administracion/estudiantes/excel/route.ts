import { createClient } from "@/lib/supabase/server";
import { bogotaDate, loadSchoolCatalog, loadStudents, parseStudentFilters } from "@/services/school-students";
import { buildSchoolWorkbook } from "@/services/school-workbook";

export const runtime = "nodejs";
const pageSize = 500;
const privateHeaders = { "Cache-Control": "private, no-store" };

export async function GET(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return new Response("Inicia sesión para exportar.", { status: 401, headers: privateHeaders });
  // The RPC uses the same active-admin check as the directory. A denial is reported as 403.
  const permission = await supabase.rpc("bertel_school_catalog");
  if (permission.error) return new Response("No se pudo autorizar la exportación.", {
    status: permission.error.code === "42501" ? 403 : 503, headers: privateHeaders,
  });
  const params = new URL(request.url).searchParams;
  const { year, filters: chosen } = parseStudentFilters(params);
  const filters = params.get("all") === "1" ? {} : chosen;
  try {
    const first = await loadStudents(year, filters, 0, pageSize);
    const rows = [...first.rows];
    for (let offset = pageSize; offset < first.total; offset += pageSize) {
      const next = await loadStudents(year, filters, offset, pageSize);
      if (next.total !== first.total) throw new Error("Student totals changed during export");
      rows.push(...next.rows);
    }
    if (rows.length !== first.total || new Set(rows.map(({ id }) => id)).size !== first.total) {
      throw new Error("Student export row count did not match");
    }
    const catalog = filters.grade ? await loadSchoolCatalog() : null;
    const labels: Record<string, string> = { q: "Búsqueda", grade: "Grado", department: "Departamento",
      municipality: "Municipio", school: "Institución", campus: "Sede", status: "Estado" };
    const filterRows = Object.entries(filters).map(([key, value]): [string, string] =>
      [labels[key] ?? key, key === "grade" ? catalog?.grades.find(({ id }) => id === value)?.name ?? value : value]);
    const generated = bogotaDate();
    const file = await buildSchoolWorkbook(rows, year, filterRows, generated);
    return new Response(new Uint8Array(file), { headers: {
      ...privateHeaders,
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="Estudiantes_Bertel_${year}_${generated}.xlsx"`,
    } });
  } catch {
    return new Response("No se pudo generar el archivo completo. Vuelve al listado e inténtalo nuevamente.", {
      status: 503, headers: privateHeaders,
    });
  }
}
