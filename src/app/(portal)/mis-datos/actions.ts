"use server";

import { revalidatePath } from "next/cache";
import { requireRole } from "@/services/auth";

export async function updateStudentProfile(_state: { ok: boolean; message: string }, data: FormData) {
  const { supabase } = await requireRole(["estudiante"]);
  const field = (name: string) => String(data.get(name) ?? "").trim();
  const profile = {
    first_name: field("first_name"), last_name: field("last_name"), document_type: field("document_type").toUpperCase(),
    id_document_number: field("document"), phone: field("phone") || null,
  };
  if (!profile.first_name || !profile.last_name || profile.first_name.length > 120 || profile.last_name.length > 120 ||
    !/^[A-Z0-9]{1,12}$/.test(profile.document_type) || !/^[A-Za-z0-9-]{4,30}$/.test(profile.id_document_number) ||
    (profile.phone?.length ?? 0) > 40) return { ok: false, message: "Revisa los datos y vuelve a guardar." };
  const { error } = await supabase.rpc("bertel_student_save_profile", { p_profile: profile });
  if (error) return { ok: false, message: error.code === "23505" ? "Ese documento ya pertenece a otra cuenta."
    : error.code === "22P02" ? "El tipo de documento no es válido." : "No se pudieron actualizar tus datos." };
  revalidatePath("/mis-datos");
  revalidatePath("/panel");
  revalidatePath("/administracion/estudiantes");
  return { ok: true, message: "Datos actualizados." };
}
