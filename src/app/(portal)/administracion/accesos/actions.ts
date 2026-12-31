"use server";

import { revalidatePath } from "next/cache";
import { requireRole } from "@/services/auth";

type Feedback = { ok: boolean; message: string };
const uuid = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export async function changeAssessmentAccess(assessment: string, user: string, _previous: Feedback, form: FormData): Promise<Feedback> {
  const { supabase } = await requireRole(["admin"]);
  if (!uuid.test(assessment) || !uuid.test(user)) return { ok: false, message: "Selecciona un usuario válido." };

  const kind = form.get("kind");
  const operation = form.get("operation");
  if ((kind !== "estudiante" && kind !== "profesor") ||
    (operation !== "enable" && operation !== "disable" && operation !== "retry") ||
    (operation === "retry" && kind !== "estudiante")) {
    return { ok: false, message: "Selecciona una acción válida." };
  }

  const [test, eligible] = await Promise.all([
    supabase.from("assessments").select("status").eq("id", assessment).maybeSingle(),
    supabase.rpc("bertel_publication_recipients").eq("id", user).contains("roles", [kind]).limit(1),
  ]);
  if (test.error || eligible.error) return { ok: false, message: "No se pudo comprobar la prueba o el usuario." };
  if (test.data?.status !== "published") return { ok: false, message: "Gestiona los accesos después de publicar la prueba." };
  if (!eligible.data?.length) return { ok: false, message: "El usuario debe tener una cuenta activa y el rol seleccionado." };

  const { error } = operation === "retry"
    ? await supabase.rpc("bertel_admin_grant_extra_attempt", { p_user: user, p_assessment: assessment })
    : kind === "profesor"
      ? await supabase.rpc("bertel_admin_set_teacher_preview", { p_teacher: user, p_assessment: assessment, p_enabled: operation === "enable" })
      : await supabase.rpc("bertel_admin_set_assessment", { p_user: user, p_assessment: assessment, p_enabled: operation === "enable" });

  if (error) {
    const messages: Record<string, string> = {
      ASSESSMENT_ACCESS_DISABLED: "Primero habilita esta prueba para el estudiante.",
      ASSESSMENT_ATTEMPT_IN_PROGRESS: "El estudiante tiene un intento en curso.",
      ASSESSMENT_NO_COMPLETED_ATTEMPT: "El estudiante aún no tiene una entrega registrada.",
    };
    return { ok: false, message: messages[error.message] ?? "No se pudo guardar el cambio. Inténtalo nuevamente." };
  }

  revalidatePath("/administracion/accesos/" + assessment);
  revalidatePath("/administracion/usuarios");
  revalidatePath("/simulacro");
  revalidatePath("/panel");
  revalidatePath("/resultados");
  return { ok: true, message: operation === "retry" ? "El estudiante tiene un intento adicional disponible."
    : operation === "enable" ? "Acceso habilitado." : "Acceso inhabilitado." };
}

export async function deleteAssessmentAttempt(assessment: string, user: string, _previous: Feedback, form: FormData): Promise<Feedback> {
  const { supabase } = await requireRole(["admin"]);
  const attempt = form.get("attempt");
  if (!uuid.test(assessment) || !uuid.test(user) || typeof attempt !== "string" || !uuid.test(attempt)) {
    return { ok: false, message: "Selecciona un intento válido." };
  }
  const { error } = await supabase.rpc("bertel_admin_delete_attempt", {
    p_assessment: assessment, p_student: user, p_attempt: attempt,
  });
  if (error) return { ok: false, message: error.message === "ATTEMPT_NOT_FOUND"
    ? "El intento ya no está disponible." : "No se pudo eliminar el intento." };
  revalidatePath("/administracion/accesos/" + assessment);
  revalidatePath("/resultados");
  revalidatePath("/simulacro");
  revalidatePath("/panel");
  return { ok: true, message: "Intento eliminado." };
}

export async function reviewAssessmentResult(
  assessment: string, user: string, attempt: string, reviewed: boolean,
): Promise<Feedback> {
  const { supabase } = await requireRole(["admin"]);
  if (![assessment, user, attempt].every((id) => uuid.test(id)) || typeof reviewed !== "boolean") {
    return { ok: false, message: "Selecciona un intento válido." };
  }
  const { error } = await supabase.rpc("bertel_admin_review_result", {
    p_assessment: assessment, p_student: user, p_attempt: attempt, p_reviewed: reviewed,
  });
  if (error) return { ok: false, message: "No se pudo actualizar el estado de revisión." };
  revalidatePath("/resultados");
  return { ok: true, message: reviewed ? "Resultado revisado." : "Resultado pendiente de revisión." };
}
