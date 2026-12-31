"use client";

import { useActionState } from "react";
import { deleteAssessmentAttempt, reviewAssessmentResult } from "@/app/(portal)/administracion/accesos/actions";

export function ResultActions({ assessment, person, attempt, reviewed, label }: {
  assessment: string;
  person: string;
  attempt: string;
  reviewed: boolean;
  label: string;
}) {
  const [feedback, action, pending] = useActionState(async (previous: { ok: boolean; message: string }, form: FormData) => {
    if (form.get("operation") === "delete") {
      form.set("attempt", attempt);
      return deleteAssessmentAttempt(assessment, person, previous, form);
    }
    return reviewAssessmentResult(assessment, person, attempt, !reviewed);
  }, { ok: false, message: "" });

  return <form action={action} className="flex flex-wrap items-center gap-2" onSubmit={(event) => {
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    if (submitter?.getAttribute("value") === "delete" &&
      !window.confirm("¿Eliminar permanentemente " + label + ", sus respuestas y su resultado?")) {
      event.preventDefault();
    }
  }}>
    <button name="operation" value="review" disabled={pending} className="btn btn--sm btn--linea">
      {reviewed ? "Marcar como pendiente" : "Marcar como revisado"}
    </button>
    <button name="operation" value="delete" disabled={pending} className="btn btn--sm btn--linea text-error">
      Eliminar resultado
    </button>
    {pending ? <span role="status">Guardando…</span> : feedback.message &&
      <span role={feedback.ok ? "status" : "alert"}>{feedback.message}</span>}
  </form>;
}
