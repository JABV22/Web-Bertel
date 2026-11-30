import { requireRole } from "@/services/auth";
import { getTeacherAssessments, isTeacherPortal } from "@/services/teacher-supervision";
import { TeacherAssessments } from "@/components/portal/TeacherAssessments";
import { AssessmentList } from "@/components/portal/AssessmentList";
import { getAvailableAssessments } from "@/services/assessments";

export const metadata = {
  title: "Simulacro Saber 11",
};

export default async function SimulacroPage() {
  const { roles } = await requireRole(["estudiante", "profesor", "admin"]);
  if (isTeacherPortal(roles)) {
    const assessments = await getTeacherAssessments();
    return (
      <main id="principal" className="contenido">
        <h1 className="mb-6 text-2xl font-bold">Pruebas de estudiantes</h1>
        <TeacherAssessments assessments={assessments} />
      </main>
    );
  }
  const assessments = await getAvailableAssessments();
  return <AssessmentList assessments={assessments} />;
}
