"use client";

import { useActionState } from "react";
import { changeAssessmentAccess } from "@/app/(portal)/administracion/accesos/actions";

export function AssessmentAccessForm({ assessmentId, userId, kind, enabled, completed, inProgress }: {
  assessmentId: string; userId: string; kind: "estudiante" | "profesor"; enabled: boolean;
  completed: boolean; inProgress: boolean;
}) {
  const [feedback, action, pending] = useActionState(changeAssessmentAccess.bind(null, assessmentId, userId), { ok: false, message: "" });
  return <form action={action} className="mt-4">
    <input type="hidden" name="kind" value={kind} />
    <div className="flex flex-wrap gap-2">
      <button className="btn btn--sm" name="operation" value="enable" disabled={pending || enabled}>
        {kind === "profesor" ? "Habilitar revisión" : "Habilitar prueba"}
      </button>
      <button className="btn btn--sm btn--linea" name="operation" value="disable" disabled={pending || !enabled}>
        {kind === "profesor" ? "Inhabilitar revisión" : "Inhabilitar prueba"}
      </button>
      {kind === "estudiante" && completed && (
        <button className="btn btn--sm btn--linea" name="operation" value="retry" disabled={pending || !enabled || inProgress}>
          Habilitar un nuevo intento
        </button>
      )}
    </div>
    {kind === "estudiante" && completed && !enabled && <p className="mt-2 text-sm">Habilita la prueba antes de conceder otro intento.</p>}
    {pending && <p role="status" className="mt-2 text-sm">Guardando…</p>}
    {feedback.message && <p className="mt-2 text-sm" role={feedback.ok ? "status" : "alert"}>{feedback.message}</p>}
  </form>;
}
