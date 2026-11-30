import Link from "next/link";
import { notFound } from "next/navigation";
import { SchoolCatalogForms, StudentEditor, StudentFilters } from "@/components/portal/SchoolStudentForms";
import { requireRole } from "@/services/auth";
import { bogotaDate, loadSchoolCatalog, loadStudents, parseStudentFilters, studentsPath, uuid,
  type Catalog, type History, type Student } from "@/services/school-students";

export const metadata = { title: "Estudiantes" };
const pageSize = 25;

export default async function StudentsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { supabase } = await requireRole(["admin"]);
  const raw = await searchParams;
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(raw)) if (typeof value === "string") params.set(key, value);
  const { year, filters } = parseStudentFilters(params);
  const rowId = params.get("id");
  const registering = params.get("modo") === "registrar";
  const editing = registering || rowId !== null;
  if (rowId !== null && !uuid.test(rowId)) notFound();
  const requestedPage = Number(params.get("pagina") ?? 1);
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 && requestedPage < 1_000_000 ? requestedPage : 1;
  let catalog: Catalog;
  let listing: { total: number; rows: Student[] };
  let history: History[] = [];
  try {
    [catalog, listing] = await Promise.all([
      loadSchoolCatalog(),
      registering ? Promise.resolve({ total: 0, rows: [] }) : rowId
        ? loadStudents(year, { id: rowId }, 0, 1)
        : loadStudents(year, filters, (page - 1) * pageSize, pageSize),
    ]);
    if (rowId) {
      const result = await supabase.rpc("bertel_school_student_history", { p_student: rowId });
      if (result.error) throw new Error("No se pudo consultar el historial escolar.");
      history = (result.data ?? []) as History[];
    }
  } catch {
    return <main id="principal" className="contenido"><h1>Estudiantes</h1>
      <p role="alert">No se pudo cargar el módulo. Comprueba que la migración escolar esté aplicada e inténtalo de nuevo.</p>
      <Link href="/administracion">Volver a Administración</Link></main>;
  }
  if (rowId && !listing.rows[0]) notFound();
  const query = new URLSearchParams({ year: String(year), ...filters });
  const totalPages = Math.max(1, Math.ceil(listing.total / pageSize));
  const mode = registering ? "register" : params.get("modo") === "escolar" ? "school" : "profile";
  const chosen = listing.rows[0];
  const today = bogotaDate();
  const effective = Number(today.slice(0, 4)) === year ? today : year + "-01-01";
  return (
    <main id="principal" className="contenido">
      <Link className="font-semibold text-bertel-azul" href={editing ? studentsPath + "?year=" + year : "/administracion"}>
        {editing ? "Volver a Estudiantes" : "Volver a Administración"}
      </Link>
      <header className="my-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">{registering ? "Registrar estudiante" : editing ? mode === "school" ? "Actualizar información escolar" : "Editar estudiante" : "Estudiantes"}</h1>
        {!editing && <Link className="btn" href={studentsPath + "?modo=registrar&year=" + year}>Registrar estudiante</Link>}
      </header>
      {editing ? <>
        {chosen && <p className="mb-4 font-semibold">{chosen.first_name} {chosen.last_name}</p>}
        {mode !== "profile" && <SchoolCatalogForms />}
        <StudentEditor key={mode + year + (rowId ?? "")} catalog={catalog} student={chosen} mode={mode} year={year} date={effective} />
        {mode === "school" && <section className="mt-7">
          <h2 className="mb-2 font-semibold">Historial escolar</h2>
          {history.length ? <ul className="divide-y divide-borde">{history.map((entry, index) =>
            <li className="py-2" key={index}>{entry.year} · {entry.grade} · {entry.school}{entry.campus && " · " + entry.campus} · {entry.start} a {entry.end ?? "vigente"}</li>)}</ul>
            : <p>Sin información escolar registrada.</p>}
        </section>}
      </> : <>
        <StudentFilters key={query.toString()} catalog={catalog} year={year} filters={filters} />
        <SchoolCatalogForms />
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <strong>{listing.total} estudiantes</strong>
          <a className="btn btn--sm" href={studentsPath + "/excel?" + query}>Exportar Excel ({listing.total})</a>
          <a className="btn btn--sm btn--linea" href={studentsPath + "/excel?all=1&year=" + year}>Exportar todos sin filtros</a>
          <Link href={studentsPath + "?year=" + year}>Limpiar filtros</Link>
        </div>
        {listing.rows.length === 0 ? <p>No hay estudiantes en esta página.</p> :
          <div className="tabla-envoltura"><table className="tabla">
            <caption className="sr">Estudiantes del año {year}</caption>
            <thead><tr><th>Estudiante</th><th>Grado</th><th>Institución y sede</th><th>Ubicación</th><th>Estado</th><th>Acciones</th></tr></thead>
            <tbody>{listing.rows.map((student) => (
              <tr key={student.id}>
                <td><strong>{[student.first_name, student.last_name].filter(Boolean).join(" ") || "Sin nombre"}</strong><br />{student.id_document_number ?? "Sin documento"}<br />{student.email}</td>
                <td>{student.grade ?? "Sin información escolar"}</td>
                <td>{student.school ?? "Sin registrar"}{student.campus && <><br />{student.campus}</>}</td>
                <td>{[student.municipality, student.department].filter(Boolean).join(", ") || "Sin registrar"}</td>
                <td>{{ active: "Activo", inactive: "Inactivo", blocked: "Bloqueado" }[student.status] ?? student.status}</td>
                <td><Link href={studentsPath + "?modo=editar&year=" + year + "&id=" + student.id}>Editar</Link><br />
                  <Link href={studentsPath + "?modo=escolar&year=" + year + "&id=" + student.id}>Actualizar información escolar</Link></td>
              </tr>
            ))}</tbody>
          </table></div>}
        <nav className="mt-5 flex gap-3" aria-label="Paginación de estudiantes">
          {page > 1 && <Link href={"?" + query + "&pagina=" + Math.min(page - 1, totalPages)}>Anterior</Link>}
          <span>Página {page} de {totalPages}</span>
          {page < totalPages && <Link href={"?" + query + "&pagina=" + (page + 1)}>Siguiente</Link>}
        </nav>
      </>}
    </main>
  );
}
