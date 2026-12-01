"use client";
import { useActionState } from "react";
import { updateStudentProfile } from "@/app/(portal)/mis-datos/actions";

type Profile = { first_name: string | null; last_name: string | null; document_type: string | null;
  id_document_number: string | null; phone: string | null };

export function StudentProfileForm({ profile }: { profile: Profile }) {
  const [state, action, pending] = useActionState(updateStudentProfile, { ok: false, message: "" });
  return <form action={action} className="grid max-w-3xl gap-3 sm:grid-cols-2">
    <label className="campo">Nombres<input className="entrada" name="first_name" required maxLength={120} defaultValue={profile.first_name ?? ""} /></label>
    <label className="campo">Apellidos<input className="entrada" name="last_name" required maxLength={120} defaultValue={profile.last_name ?? ""} /></label>
    <label className="campo">Tipo de documento<input className="entrada" name="document_type" required maxLength={12} placeholder="TI, CC, CE…" defaultValue={profile.document_type ?? ""} /></label>
    <label className="campo">Número de documento<input className="entrada" name="document" required maxLength={30} defaultValue={profile.id_document_number ?? ""} /></label>
    <label className="campo">Teléfono (opcional)<input className="entrada" name="phone" type="tel" maxLength={40} defaultValue={profile.phone ?? ""} /></label>
    <div className="sm:col-span-2"><button className="btn" disabled={pending}>{pending ? "Guardando…" : "Guardar mis datos"}</button>
      {state.message && <p className="mt-3" role={state.ok ? "status" : "alert"}>{state.message}</p>}</div>
  </form>;
}
