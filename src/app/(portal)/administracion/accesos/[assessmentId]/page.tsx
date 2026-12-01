import Link from "next/link";
import { notFound } from "next/navigation";
import { DeleteAttemptForm } from "@/components/portal/DeleteAttemptForm";
import { AssessmentAccessForm } from "@/components/portal/AssessmentAccessForm";
import type { PublicationRecipient } from "@/components/portal/AssessmentAdminForms";
import { requireRole } from "@/services/auth";

export const metadata = { title: "Gestionar accesos de la prueba" };
const uuid = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export default async function AssessmentAccessPage({ params, searchParams }: {
  params: Promise<{ assessmentId: string }>;
  searchParams: Promise<{ q?: string; usuario?: string; rol?: string }>;
}) {
  const { supabase } = await requireRole(["admin"]);
  const [{ assessmentId }, query] = await Promise.all([params, searchParams]);
  if (!uuid.test(assessmentId)) notFound();
  const test = await supabase.from("assessments").select("title,status").eq("id", assessmentId).maybeSingle();
  if (test.error) throw new Error("No se pudo consultar la prueba.");
  if (!test.data) notFound();

  const path = "/administracion/accesos/" + assessmentId;
  const search = typeof query.q === "string" ? query.q.trim().slice(0, 120) : "";
  const kind = query.rol === "profesor" ? "profesor" : "estudiante";
  const normalize = (value: string) => value.toLocaleLowerCase("es").normalize("NFD").replace(/\p{Diacritic}/gu, "");
  const people: PublicationRecipient[] = [];
  let directoryError = false;
  if (test.data.status === "published") {
    const limit = 500;
    for (let offset = 0; ; offset += limit) {
      const result = await supabase.rpc("bertel_publication_recipients").range(offset, offset + limit - 1);
      if (result.error) {
        directoryError = true;
        break;
      }
      const rows = (result.data ?? []) as PublicationRecipient[];
      people.push(...rows);
      if (rows.length < limit) break;
    }
  }
  const matching = people.filter((person) => person.roles.includes(kind)
    && normalize([person.name, person.email].filter(Boolean).join(" ")).includes(normalize(search)));
  const selected = matching.find((person) => person.id === query.usuario);
  const [access, completed, active] = selected ? await Promise.all([
    kind === "profesor"
      ? supabase.rpc("bertel_teacher_preview_permissions", { p_teacher: selected.id })
      : supabase.rpc("bertel_admin_user_access", { p_user: selected.id }),
    kind === "estudiante" ? supabase.from("assessment_attempts").select("id")
      .eq("assessment_id", assessmentId).eq("student_id", selected.id).in("status", ["enviado", "clasificado"]).limit(1) : null,
    kind === "estudiante" ? supabase.from("assessment_attempts").select("expires_at")
      .eq("assessment_id", assessmentId).eq("student_id", selected.id).eq("status", "en_progreso")
      .or("expires_at.is.null,expires_at.gt." + new Date().toISOString()).limit(1) : null,
  ]) : [null, null, null];
  const attempts = selected && kind === "estudiante"
    ? await supabase.from("assessment_attempts").select("id,status,started_at")
      .eq("assessment_id",assessmentId).eq("student_id",selected.id).order("started_at",{ascending:false})
    : null;
  const enabled = kind === "profesor"
    ? ((access?.data ?? []) as { id: string }[]).some((item) => item.id === assessmentId)
    : (access?.data as { assessments: { id: string; enabled: boolean }[] } | null)?.assessments
        .some((item) => item.id === assessmentId && item.enabled) ?? false;

  return <main id="principal" className="contenido">
    <Link className="font-semibold text-bertel-azul" href="/administracion">Volver a Administración</Link>
    <header className="my-6">
      <h1 className="text-2xl font-bold">Gestionar accesos</h1>
      <p className="mt-2">{test.data.title}</p>
    </header>
    {test.data.status !== "published" ? <p>Publica la prueba para gestionar sus accesos.</p> :
      directoryError ? <p role="alert">No se pudo cargar el listado de usuarios.</p> : <>
        <form method="get" action={path} className="mb-5 flex flex-wrap items-end gap-3">
          <label className="campo">Rol<select className="entrada" name="rol" defaultValue={kind}>
            <option value="estudiante">Estudiantes</option><option value="profesor">Profesores</option>
          </select></label>
          <label className="campo">Buscar usuario<input className="entrada" type="search" name="q" placeholder="Nombre o correo" defaultValue={search} maxLength={120} /></label>
          <button className="btn btn--sm" type="submit">Buscar</button>
        </form>
        <div className="grid gap-5 lg:grid-cols-2">
          <section aria-label="Usuarios">
            {matching.length === 0 ? <p>No se encontraron usuarios con ese rol.</p> :
              <ul className="max-h-96 divide-y divide-borde overflow-y-auto rounded-lg border border-borde">
                {matching.map((person) => (
                  <li key={person.id}>
                    <Link className="block break-words p-3 hover:bg-superficie-alt" aria-current={person.id === selected?.id ? "page" : undefined}
                      href={path + "?" + new URLSearchParams({ rol: kind, q: search, usuario: person.id })}>
                      <strong>{person.name || person.email || "Usuario sin nombre"}</strong>
                      {person.name && person.email && <span className="block text-sm text-gris-texto">{person.email}</span>}
                    </Link>
                  </li>
                ))}
              </ul>}
          </section>
          <section className="rounded-lg border border-borde p-4">
            {!selected ? <p>Selecciona un usuario para gestionar su acceso.</p> : <>
              <h2 className="break-words font-bold">{selected.name || selected.email || "Usuario seleccionado"}</h2>
              {access?.error || completed?.error || active?.error ? <p role="alert">No se pudo comprobar el acceso o los intentos.</p> : <>
                <p className="mt-2 text-sm">{kind === "profesor" ? "Permiso de revisión" : "Acceso a la prueba"} {enabled ? "habilitado" : "inhabilitado"}.</p>
                {kind === "profesor" && <p className="mt-2 text-sm">El profesor solo puede revisar entregas de estudiantes a su cargo.</p>}
                {kind === "estudiante" && <p className="mt-2 text-sm">{active?.data?.length ? "Tiene un intento en curso." :
                  completed?.data?.length ? "Ya tiene una entrega registrada." : "Aún no registra una entrega."}</p>}
                <AssessmentAccessForm key={kind + selected.id} assessmentId={assessmentId} userId={selected.id} kind={kind}
                  enabled={enabled} completed={Boolean(completed?.data?.length)} inProgress={Boolean(active?.data?.length)} />
                {kind === "estudiante" && (attempts?.error ? <p role="alert">No se pudo consultar el historial de intentos.</p> :
                  <DeleteAttemptForm key={selected.id} assessmentId={assessmentId} studentId={selected.id} attempts={attempts?.data ?? []} />)}
              </>}
            </>}
          </section>
        </div>
      </>}
  </main>;
}
