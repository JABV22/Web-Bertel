"use client";

import { useActionState } from "react";
import { removeDemoAssessment } from "@/app/(portal)/administracion/actions";

export function RemoveDemoAssessmentForm({ assessmentId }: { assessmentId: string }) {
  const [state, action, pending] = useActionState(removeDemoAssessment.bind(null, assessmentId), { ok: false, message: "" });

  return <form action={action} onSubmit={(event) => {
    if (!window.confirm("¿Eliminar permanentemente la prueba técnica, sus intentos y resultados?")) {
      event.preventDefault();
    }
  }}>
    <button type="submit" className="btn btn--sm btn--linea text-error" disabled={pending}>
      {pending ? "Eliminando…" : "Eliminar prueba técnica"}
    </button>
    {state.message && <p className="mt-2 text-sm" role={state.ok ? "status" : "alert"}>{state.message}</p>}
  </form>;
}
