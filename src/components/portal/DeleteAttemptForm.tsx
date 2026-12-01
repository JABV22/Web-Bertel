"use client";

import { useActionState } from "react";
import { deleteAssessmentAttempt } from "@/app/(portal)/administracion/accesos/actions";

export function DeleteAttemptForm({ assessmentId, studentId, attempts }: {
  assessmentId: string; studentId: string; attempts: { id: string; status: string; started_at: string }[];
}) {
  const [state, action, pending] = useActionState(deleteAssessmentAttempt.bind(null, assessmentId, studentId), { ok: false, message: "" });
  const date = new Intl.DateTimeFormat("es-CO", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Bogota" });
  return <form action={action} className="mt-6 border-t border-borde pt-4"
    onSubmit={(event) => { if (!window.confirm("¿Eliminar este intento, sus respuestas y su resultado de forma permanente?")) event.preventDefault(); }}>
    {attempts.length > 0 && <>
      <label className="campo">Intento<select name="attempt" className="entrada" defaultValue="" required>
        <option value="">Selecciona el intento que deseas eliminar</option>
        {attempts.map((attempt) => <option key={attempt.id} value={attempt.id}>{date.format(new Date(attempt.started_at))} · {attempt.status.replaceAll("_", " ")}</option>)}
      </select></label>
      <button className="btn btn--sm btn--linea text-error" disabled={pending}>{pending ? "Eliminando…" : "Eliminar intento"}</button>
    </>}
    {state.message && <p className="mt-2" role={state.ok ? "status" : "alert"}>{state.message}</p>}
  </form>;
}
