import "server-only";
import { requireRole } from "@/services/auth";

export const studentsPath = "/administracion/estudiantes";
export const schoolFilterKeys = ["q", "grade", "department", "municipality", "school", "campus", "status"] as const;
export type SchoolFilters = Partial<Record<(typeof schoolFilterKeys)[number] | "id", string>>;
export type School = { id: string; name: string; campus: string; department: string; municipality: string; active: boolean };
export type Catalog = { grades: { id: string; name: string }[]; schools: School[]; years: number[]; documentTypes: string[] };
export type Student = {
  id: string; first_name: string | null; last_name: string | null;
  document_type: string | null; id_document_number: string | null; email: string | null; phone: string | null;
  status: string; created_at: string; school_year: number | null; start_date: string | null;
  grade_id: string | null; school_id: string | null; grade: string | null; grade_order: number | null;
  school: string | null; campus: string | null; municipality: string | null; department: string | null;
};
export type History = { year: number; grade: string; school: string; campus: string; start: string; end: string | null };

export const uuid = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
export const bogotaDate = (date = new Date()) => new Intl.DateTimeFormat("sv-SE", {
  timeZone: "America/Bogota", year: "numeric", month: "2-digit", day: "2-digit",
}).format(date);

export function parseStudentFilters(params: URLSearchParams) {
  const requestedYear = Number(params.get("year"));
  const year = Number.isInteger(requestedYear) && requestedYear >= 1900 && requestedYear <= 2200
    ? requestedYear : Number(bogotaDate().slice(0, 4));
  const filters: SchoolFilters = {};
  for (const key of schoolFilterKeys) {
    const value = params.get(key)?.trim().slice(0, 180);
    if (value) filters[key] = value;
  }
  return { year, filters };
}

export async function loadSchoolCatalog() {
  const { supabase } = await requireRole(["admin"]);
  const { data, error } = await supabase.rpc("bertel_school_catalog");
  if (error || !data) throw new Error("No se pudo consultar el catálogo escolar.");
  return data as Catalog;
}

export async function loadStudents(year: number, filters: SchoolFilters, offset: number, limit: number) {
  const { supabase } = await requireRole(["admin"]);
  const { data, error } = await supabase.rpc("bertel_school_students", {
    p_year: year, p_filters: filters, p_offset: offset, p_limit: limit,
  });
  if (error || !data) throw new Error("No se pudo consultar el listado de estudiantes.");
  return data as { total: number; rows: Student[] };
}
