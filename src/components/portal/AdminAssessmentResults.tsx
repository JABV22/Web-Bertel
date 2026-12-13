import Link from "next/link";
import { requireRole } from "@/services/auth";
import { getAdminAssessments } from "@/services/assessments";

type Delivery = { attempt_id: string; student_id: string; student_name: string; document: string | null;
  score: number | null; submitted_at: string | null; status: string };

export async function AdminAssessmentResults({ selected, studentId, page }: {
  selected?: string;
  studentId?: string;
  page: number;
}) {
  const { supabase } = await requireRole(["admin"]);
  const tests = await getAdminAssessments();
  const chosen = tests.find(({ id }) => id === selected);
  const results = chosen ? await supabase.rpc("bertel_admin_student_results", {
    p_assessment: chosen.id, p_offset: (page - 1) * 30,
  }) : null;
  const data = results?.data as { total: number; rows: Delivery[] } | undefined;
  const students = new Map((data?.rows ?? []).map((row) => [row.student_id, row]));
  const student = studentId ? students.get(studentId) : undefined;
  type Score = { total_score: number | null };
  type Attempt = { id: string; submitted_at: string | null; assessment_results: Score | Score[] | null };
  const attempts: Attempt[] = [];
  let attemptsError = false;
  if (chosen && student) {
    const batchSize = 500;
    for (let offset = 0; ; offset += batchSize) {
      const result = await supabase.from("assessment_attempts")
        .select("id,submitted_at,assessment_results(total_score)")
        .eq("assessment_id", chosen.id)
        .eq("student_id", student.student_id)
        .in("status", ["enviado", "clasificado"])
        .order("started_at")
        .order("id")
        .range(offset, offset + batchSize - 1);
      if (result.error) {
        attemptsError = true;
        break;
      }
      attempts.push(...result.data);
      if (result.data.length < batchSize) break;
    }
  }

  const date = new Intl.DateTimeFormat("es-CO", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Bogota" });
  return <main id="principal" className="contenido">
    <h1 className="mb-5 text-2xl font-bold">Resultados de estudiantes</h1>
    <form className="mb-6 flex flex-wrap items-end gap-3">
      <label className="campo">Prueba<select name="prueba" required defaultValue={chosen?.id ?? ""} className="entrada">
        <option value="">Selecciona una prueba</option>
        {tests.map((test) => <option key={test.id} value={test.id}>{test.title}</option>)}
      </select></label>
      <button className="btn">Ver estudiantes</button>
    </form>
    {results?.error ? <p role="alert">No se pudieron consultar las entregas.</p> : chosen && <>
      <h2 className="mb-3 text-lg font-bold">{chosen.title}</h2>
      {!students.size && <p>Aún no hay entregas en esta página.</p>}
      {[...students.values()].map((item) => {
        const active = student?.student_id === item.student_id;
        const href = "?" + new URLSearchParams({
          prueba: chosen.id,
          pagina: String(page),
          ...(active ? {} : { estudiante: item.student_id }),
        });
        return <section key={item.student_id} className="mb-3 rounded-lg border border-borde bg-superficie p-4">
          <Link href={href} className="block font-semibold text-bertel-azul hover:underline" aria-expanded={active}>
            {item.student_name}{item.document ? " · " + item.document : ""}
          </Link>
          {active && (attemptsError ? <p className="mt-3" role="alert">No se pudieron consultar los intentos.</p> : <>
            <ul className="mt-3 divide-y divide-borde">
              {attempts.map((attempt, index) => {
                const score = Array.isArray(attempt.assessment_results)
                  ? attempt.assessment_results[0]?.total_score
                  : attempt.assessment_results?.total_score;
                return <li key={attempt.id} className="flex flex-wrap items-center justify-between gap-3 py-2">
                <Link className="font-semibold text-bertel-azul hover:underline" href={`/resultados/${attempt.id}`}>Intento {index + 1}</Link>
                  <span className="text-sm text-gris-texto">
                    {attempt.submitted_at && date.format(new Date(attempt.submitted_at)) + " · "}
                    {score == null ? "Calificación pendiente" : Number(score).toLocaleString("es-CO") + " / 500"}
                  </span>
                </li>;
              })}
            </ul>
            {attempts.length === 0 && <p className="mt-2 text-sm text-gris-texto">El estudiante aún no ha entregado ningún intento.</p>}
            {attempts.length === 1 && <p className="mt-2 text-sm text-gris-texto">El estudiante no ha hecho más intentos.</p>}
          </>)}
        </section>;
      })}
      <nav className="mt-5 flex gap-3" aria-label="Páginas de resultados">
        {page > 1 && <Link href={`?prueba=${chosen.id}&pagina=${page - 1}`}>Anterior</Link>}
        {(data?.total ?? 0) > page * 30 && <Link href={`?prueba=${chosen.id}&pagina=${page + 1}`}>Siguiente</Link>}
      </nav>
    </>}
  </main>;
}
