import { ResultActions } from "./ResultActions";
import Link from "next/link";
import { requireRole } from "@/services/auth";
import { getAdminAssessments } from "@/services/assessments";

type Delivery = { attempt_id: string; student_id: string; student_name: string; document: string | null;
  score: number | null; submitted_at: string | null; status: string; role: "admin" | "estudiante"; reviewed: boolean };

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
  const legacy = data?.rows.some(row => typeof row.reviewed !== "boolean");
  const people = new Map<string, Delivery[]>();
  for (const row of data?.rows ?? []) {
    const attempts = people.get(row.student_id) ?? [];
    attempts.push(row);
    people.set(row.student_id, attempts);
  }

  const date = new Intl.DateTimeFormat("es-CO", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Bogota" });
  return <main id="principal" className="contenido">
    <h1 className="mb-5 text-2xl font-bold">Resultados de estudiantes y administradores</h1>
    <form className="mb-6 flex flex-wrap items-end gap-3">
      <label className="campo">Prueba<select name="prueba" required defaultValue={chosen?.id ?? ""} className="entrada">
        <option value="">Selecciona una prueba</option>
        {tests.map((test) => <option key={test.id} value={test.id}>{test.title}</option>)}
      </select></label>
      <button className="btn">Ver resultados</button>
    </form>
    {results?.error ? <p role="alert">No se pudieron consultar las entregas.</p> : chosen && <>
      <h2 className="mb-3 text-lg font-bold">{chosen.title}</h2>
      {legacy && <p role="alert">Aplica la migración 018 para consultar administradores y gestionar resultados.</p>}
      {!people.size && <p>Aún no hay entregas en esta página.</p>}
      {[...people.values()].map((attempts) => {
        const item = attempts[0];
        const active = studentId === item.student_id;
        const href = "?" + new URLSearchParams({
          prueba: chosen.id,
          pagina: String(page),
          ...(active ? {} : { estudiante: item.student_id }),
        });
        return <section key={item.student_id} className="mb-3 rounded-lg border border-borde bg-superficie p-4">
          <Link href={href} className="block font-semibold text-bertel-azul hover:underline" aria-expanded={active}>
            {item.student_name}{item.document ? " · " + item.document : ""}
            <span className="ml-3 text-sm text-gris-texto">
              {item.role === "admin" ? "Administrador" : "Estudiante"} · {attempts.length} {attempts.length === 1 ? "intento" : "intentos"}
            </span>
          </Link>
          {active && <ul className="mt-3 divide-y divide-borde">
            {attempts.map((attempt, index) => (
              <li key={attempt.attempt_id} className="grid gap-3 py-4">
                <div className="flex flex-wrap items-center gap-3">
                  <Link className="font-semibold text-bertel-azul hover:underline" href={`/resultados/${attempt.attempt_id}`}>
                    Intento {index + 1} · Ver detalle
                  </Link>
                  <span className="text-sm text-gris-texto">
                    {attempt.submitted_at && date.format(new Date(attempt.submitted_at)) + " · "}
                    {attempt.score == null ? "Calificación pendiente" : Number(attempt.score).toLocaleString("es-CO") + " / 500"}
                  </span>
                  {!legacy && <strong className="text-sm">{attempt.reviewed ? "Revisado" : "Pendiente de revisión"}</strong>}
                </div>
                {!legacy && <ResultActions assessment={chosen.id} person={item.student_id} attempt={attempt.attempt_id}
                  reviewed={attempt.reviewed} label={`el intento ${index + 1} de ${item.student_name}`} />}
              </li>
            ))}
          </ul>}
          {!legacy && active && attempts.length === 1 && <p className="mt-2 text-sm text-gris-texto">No hay más intentos de esta persona.</p>}
        </section>;
      })}
      <nav className="mt-5 flex gap-3" aria-label="Páginas de resultados">
        {page > 1 && <Link href={`?prueba=${chosen.id}&pagina=${page - 1}`}>Anterior</Link>}
        {(data?.total ?? 0) > page * 30 && <Link href={`?prueba=${chosen.id}&pagina=${page + 1}`}>Siguiente</Link>}
      </nav>
    </>}
  </main>;
}
