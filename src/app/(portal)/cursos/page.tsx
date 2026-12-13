import { emptyCourseMessage, isInternalCourse } from "@/lib/course-catalog";
import { requireRole } from "@/services/auth";

export const metadata = { title: "Cursos" };

export default async function CoursesPage() {
  const { supabase, roles, user, courseEnrollments } = await requireRole(["admin", "profesor", "estudiante"]);
  const admin = roles.includes("admin");
  const teacher = roles.includes("profesor");
  const enrolled = (courseEnrollments ?? []).map((item) => item.course_id);
  const assigned = teacher && !admin
    ? await supabase.from("course_teachers").select("course_id").eq("teacher_id", user.id)
    : null;
  const ids = [...new Set([...enrolled, ...(assigned?.data ?? []).map((item) => item.course_id)])];

  const query = supabase.from("courses").select("id,name,course_assessments(assessments(id,status))").order("name");
  const result = admin ? await query : ids.length ? await query.in("id", ids) : null;
  const courses = (result?.data ?? []).filter((course) => !isInternalCourse(course.name));

  return <main id="principal" className="contenido">
    <h1 className="mb-6 text-2xl font-bold">Cursos</h1>
    {result?.error || assigned?.error ? <p role="alert">No se pudieron consultar todos los cursos.</p> : null}
    {!courses.length && !result?.error && !assigned?.error && <p>Aún no tienes cursos disponibles.</p>}
    <ul className="grid gap-4 sm:grid-cols-2">
      {courses.map((course) => {
        const hasContent = course.course_assessments.some((link) => {
          const assessments: { status: string } | { status: string }[] | null = link.assessments as
            { status: string } | { status: string }[] | null;
          return Array.isArray(assessments)
            ? assessments.some((assessment) => assessment.status === "published")
            : assessments?.status === "published";
        });
        return <li key={course.id} className="rounded-xl border border-borde bg-superficie p-5">
          <h2 className="text-lg font-semibold">{course.name}</h2>
          <p className="mt-2 text-sm text-gris-texto">{hasContent ? "Este curso tiene pruebas publicadas." : emptyCourseMessage}</p>
        </li>;
      })}
    </ul>
  </main>;
}
