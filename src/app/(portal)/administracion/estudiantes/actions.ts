"use server";

import { revalidatePath } from "next/cache";
import { requireRole } from "@/services/auth";
import { inviteRegisteredUser } from "@/services/user-invitation";
import { loadSchoolCatalog, studentsPath, uuid } from "@/services/school-students";

type Feedback = { ok: boolean; message: string; studentId?: string };
const field = (form: FormData, key: string) => String(form.get(key) ?? "").trim();
const fail = (message: string): Feedback => ({ ok: false, message });

export async function saveStudent(_state: Feedback, form: FormData): Promise<Feedback> {
  const { supabase } = await requireRole(["admin"]);
  const mode = field(form, "mode");
  let id = field(form, "id");
  const creating = mode === "register";
  if ((!creating && !uuid.test(id)) || !["register", "profile", "school"].includes(mode)) return fail("El registro solicitado no es válido.");
  const catalog = await loadSchoolCatalog();
  const profile = mode === "school" ? null : {
    first_name: field(form, "first_name"), last_name: field(form, "last_name"),
    document_type: field(form, "document_type"), id_document_number: field(form, "document"),
    phone: field(form, "phone") || null, status: field(form, "status"),
  };
  if (profile && (!profile.first_name || !profile.last_name || profile.first_name.length > 120 || profile.last_name.length > 120 ||
      !catalog.documentTypes.includes(profile.document_type) || !/^[A-Za-z0-9-]{4,30}$/.test(profile.id_document_number) ||
      (profile.phone?.length ?? 0) > 40 || !["active", "inactive", "blocked"].includes(profile.status))) {
    return fail("Revisa los datos personales, el documento y el estado.");
  }
  const school = mode === "profile" ? null : {
    grade: field(form, "grade"), school: field(form, "school"), year: Number(field(form, "year")),
    date: field(form, "date"), mode: field(form, "schoolMode") === "transfer" ? "transfer" : "correct",
  };
  if (school && (!catalog.grades.some((grade) => grade.id === school.grade) ||
      !catalog.schools.some((entry) => entry.id === school.school && entry.active) ||
      !Number.isInteger(school.year) || school.year < 1900 || school.year > 2200 ||
      !/^\d{4}-\d{2}-\d{2}$/.test(school.date) || Number(school.date.slice(0, 4)) !== school.year ||
      !Number.isFinite(Date.parse(school.date)) || new Date(school.date).toISOString().slice(0, 10) !== school.date)) {
    return fail("Selecciona el grado y la institución e indica una fecha del año escolar seleccionado.");
  }
  let invited = false;
  if (creating && profile) {
    const email = field(form, "email").toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return fail("Ingresa un correo válido.");
    const identity = { p_email: email, p_document: profile.id_document_number };
    const existing = await supabase.rpc("bertel_school_resolve_student", identity);
    if (existing.error) return fail(existing.error.code === "23505" ? "El correo o documento pertenece a otra cuenta. Revisa los datos." : "No se pudo comprobar la identidad.");
    if (typeof existing.data === "string") {
      id = existing.data;
    } else {
      if (!process.env.SUPABASE_SERVICE_ROLE_KEY) return fail("El servidor de invitaciones no está configurado.");
      const ticket = await supabase.rpc("bertel_school_prepare_student", identity);
      if (ticket.error || typeof ticket.data !== "string") return fail("No se pudo preparar el registro. Revisa el correo y el documento o reintenta.");
      const registration = await inviteRegisteredUser(ticket.data, email);
      if (!registration.id || registration.error) return fail("No se pudo confirmar la cuenta. Puedes reintentar con el mismo correo y documento.");
      id = registration.id;
      invited = registration.delivered;
    }
  }
  const { error } = await supabase.rpc("bertel_school_save_student", { p_student: id, p_profile: profile, p_school: school });
  if (error) {
    if (creating) return { ok: false, studentId: id, message: "La cuenta existe, pero faltó guardar los datos. Reintenta con el mismo correo y documento." };
    return fail(error.code === "23505" ? "El documento ya está en uso." : error.message === "INVALID_TRANSFER_DATE"
      ? "La fecha de traslado debe ser igual o posterior al inicio de la vinculación vigente." : "No se pudieron guardar los cambios.");
  }
  revalidatePath(studentsPath);
  return { ok: true, studentId: id, message: invited ? "Estudiante guardado e invitación enviada." : "Datos del estudiante guardados." };
}

export async function addSchoolCatalog(_state: Feedback, form: FormData): Promise<Feedback> {
  const { supabase } = await requireRole(["admin"]);
  const kind = field(form, "kind");
  const entry = Object.fromEntries(["name", "code", "order", "department", "municipality", "campus", "dane"].map((key) => [key, field(form, key)]));
  const valid = entry.name && Object.values(entry).every((value) => value.length <= 180) &&
    (kind === "grade" ? entry.code && /^\d{1,4}$/.test(entry.order)
      : kind === "school" && entry.department && entry.municipality && (!entry.dane || /^\d+$/.test(entry.dane)));
  if (!valid) return fail("Completa los campos del catálogo.");
  const { error } = await supabase.rpc("bertel_school_add_catalog", { p_kind: kind, p_entry: entry });
  if (error) return fail(error.code === "23505" ? "Ya existe un registro equivalente en el catálogo." : "No se pudo actualizar el catálogo.");
  revalidatePath(studentsPath, "layout");
  return { ok: true, message: "Registro agregado al catálogo." };
}
