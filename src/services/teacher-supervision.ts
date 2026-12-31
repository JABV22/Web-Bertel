import { assessmentTitle } from "@/lib/assessment-title";
import "server-only";
import { requireRole } from "@/services/auth";

export function isTeacherPortal(roles: readonly string[]) {
  return roles.includes("profesor") && !roles.includes("admin");
}

export type TeacherAssessment = { id: string; title: string; duration_minutes: number; students: number };
type TeacherResult = {
  id: string; attempt_id: string; title: string; student_name: string | null;
  score: number; correct: number; incorrect: number; unanswered: number; submitted_at: string | null;
};

export async function getTeacherAssessments() {
  const { supabase } = await requireRole(["profesor"]);
  const { data, error } = await supabase.rpc("bertel_teacher_assessments");
  if (error) throw new Error("No fue posible consultar las pruebas de tus estudiantes.");
  return ((data ?? []) as TeacherAssessment[]).map((row) => ({
    ...row, title: assessmentTitle(row.title),
  }));
}

export async function getTeacherResults(assessmentId?: string) {
  const { supabase } = await requireRole(["profesor"]);
  const { data, error } = await supabase.rpc("bertel_teacher_results", { p_assessment: assessmentId ?? null });
  if (error) throw new Error("No fue posible consultar los resultados de tus estudiantes.");
  return ((data ?? []) as TeacherResult[]).map((row) => ({
    ...row, title: assessmentTitle(row.title), attemptId: row.attempt_id, studentName: row.student_name, submittedAt: row.submitted_at,
  }));
}

