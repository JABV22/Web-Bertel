import Link from "next/link";
import { requireRole } from "@/services/auth";
import { getAdminAssessments } from "@/services/assessments";

type Delivery = { attempt_id: string; student_id: string; student_name: string; document: string | null;
  score: number | null; submitted_at: string | null; status: string };

export async function AdminAssessmentResults({ selected, page }: { selected?: string; page: number }) {
  const { supabase } = await requireRole(["admin"]);
  const tests = await getAdminAssessments();
  const chosen = tests.find(({ id }) => id === selected);
  const results = chosen ? await supabase.rpc("bertel_admin_student_results", {
    p_assessment: chosen.id, p_offset: (page - 1) * 30,
  }) : null;
  const data = results?.data as { total: number; rows: Delivery[] } | undefined;
  const students = new Map<string, Delivery[]>();
  for (const row of data?.rows ?? []) {
    const group = students.get(row.student_id) ?? [];
    group.push(row);
    students.set(row.student_id, group);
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
      {[...students.entries()].map(([id, attempts]) => <details key={id} className="mb-3 rounded-lg border border-borde bg-superficie p-4">
        <summary className="cursor-pointer font-semibold">{attempts[0].student_name}{attempts[0].document ? " · " + attempts[0].document : ""}</summary>
        <ul className="mt-3 divide-y divide-borde">
          {attempts.map((item) => <li key={item.attempt_id} className="flex flex-wrap justify-between gap-3 py-2">
            <span>{item.submitted_at ? date.format(new Date(item.submitted_at)) : "Fecha sin registrar"} · {item.score == null ? "Calificación pendiente" : Number(item.score).toLocaleString("es-CO") + " / 500"}</span>
            <Link className="font-semibold text-bertel-azul" href={`/resultados/${item.attempt_id}`}>Revisar resultado</Link>
          </li>)}
        </ul>
      </details>)}
      <nav className="mt-5 flex gap-3" aria-label="Páginas de resultados">
        {page > 1 && <Link href={`?prueba=${chosen.id}&pagina=${page - 1}`}>Anterior</Link>}
        {(data?.total ?? 0) > page * 30 && <Link href={`?prueba=${chosen.id}&pagina=${page + 1}`}>Siguiente</Link>}
      </nav>
    </>}
  </main>;
}
