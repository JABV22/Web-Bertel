import Link from "next/link";
import { SummaryCards } from "@/components/panel/SummaryCards";
import { getAdminAssessments } from "@/services/assessments";
import { requireRole } from "@/services/auth";

export async function AdminDashboard() {
  const { supabase, profile } = await requireRole(["admin"]);
  const [totals, assessments] = await Promise.all([
    supabase.rpc("bertel_admin_portal_totals"), getAdminAssessments(),
  ]);
  const values = totals.data as Record<string, number> | null;
  return <main id="principal" className="contenido">
    <h1 className="mb-6 text-2xl font-bold">{profile.first_name ? "Hola, " + profile.first_name : "Inicio de Administración"}</h1>
    <SummaryCards items={["Pruebas", "Estudiantes", "Profesores", "Administradores"].map((label) => ({
      label, value: label === "Pruebas" ? String(values?.pruebas ?? assessments.length) : String(values?.[label.toLowerCase()] ?? "—"),
    }))} />
    {totals.error && <p className="mt-3 text-sm" role="status">No se pudieron consultar los totales de usuarios.</p>}
    <details open className="mt-6 rounded-xl border border-borde bg-superficie p-5">
      <summary className="cursor-pointer font-semibold">Pruebas disponibles ({assessments.length})</summary>
      <ul className="mt-4 divide-y divide-borde">
        {assessments.map((item) => <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
          <div><strong>{item.title}</strong><p className="text-sm text-gris-texto">{item.questionCount} preguntas · {item.durationMinutes} min</p></div>
          {item.questionCount > 0 && <div className="flex flex-wrap gap-3">
            <Link className="btn btn--sm btn--linea" prefetch={false} href={`/simulacro/revision/${item.id}`}>Revisar</Link>
            <Link className="btn btn--sm" href={`/simulacro#prueba-${item.id}`}>Ir a la prueba</Link>
          </div>}
        </li>)}
      </ul>
      {assessments.length === 0 && <p className="mt-3">Aún no hay pruebas registradas.</p>}
    </details>
  </main>;
}
