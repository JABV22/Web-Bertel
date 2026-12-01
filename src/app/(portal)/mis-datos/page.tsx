import { notFound } from "next/navigation";
import { requireRole } from "@/services/auth";
import { StudentProfileForm } from "@/components/portal/StudentProfileForm";

export const metadata = { title: "Mis datos" };

export default async function StudentProfilePage() {
  const { supabase, user, roles } = await requireRole(["estudiante"]);
  if (!roles.includes("estudiante")) notFound();
  const { data, error } = await supabase.from("profiles")
    .select("first_name,last_name,document_type,id_document_number,phone").eq("id",user.id).single();
  return <main id="principal" className="contenido">
    <h1 className="mb-3 text-2xl font-bold">Mis datos</h1>
    <p className="mb-5 text-sm text-gris-texto">Escribe tu nombre y tu número de documento tal como aparecen en tu identificación.</p>
    {error || !data ? <p role="alert">No se pudieron consultar tus datos.</p> : <StudentProfileForm profile={data} />}
  </main>;
}
