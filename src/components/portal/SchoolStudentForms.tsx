"use client";

import { useActionState, useState } from "react";
import { addSchoolCatalog, saveStudent } from "@/app/(portal)/administracion/estudiantes/actions";
import type { Catalog, School, SchoolFilters, Student } from "@/services/school-students";

const initial = { ok: false, message: "" };
const statuses = [["active", "Activo"], ["inactive", "Inactivo"], ["blocked", "Bloqueado"]];
const options = (values: string[]) => [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b, "es"));

function Select({ name, label, value, entries, change, required = false }: {
  name: string; label: string; value: string; entries: [string, string][]; change?: (value: string) => void; required?: boolean;
}) {
  return <label className="campo"><span>{label}</span>
    <select className="entrada" name={name} required={required}
      {...(change ? { value, onChange: (event) => change(event.target.value) } : { defaultValue: value })}>
      {!required && <option value="">Todos</option>}
      {required && <option value="">Selecciona una opción</option>}
      {entries.map(([key, text]) => <option key={key} value={key}>{text}</option>)}
    </select>
  </label>;
}

function LocationFields({ schools, initialValues, forStudent = false }: {
  schools: School[]; initialValues: SchoolFilters; forStudent?: boolean;
}) {
  const [dept, setDept] = useState(initialValues.department ?? "");
  const [town, setTown] = useState(initialValues.municipality ?? "");
  const [school, setSchool] = useState(initialValues.school ?? "");
  const [campus, setCampus] = useState(initialValues.campus ?? "");
  const regional = schools.filter((entry) => !dept || entry.department === dept);
  const local = regional.filter((entry) => !town || entry.municipality === town);
  const campuses = local.filter((entry) => !school || entry.name === school);
  const entries = (values: string[]): [string, string][] => options(values).map((value) => [value, value]);
  return <>
    <Select name="department" label="Departamento" value={dept} required={forStudent} entries={entries(schools.map((e) => e.department))}
      change={(value) => { setDept(value); setTown(""); setSchool(""); setCampus(""); }} />
    <Select name="municipality" label="Municipio" value={town} required={forStudent} entries={entries(regional.map((e) => e.municipality))}
      change={(value) => { setTown(value); setSchool(""); setCampus(""); }} />
    <Select name="school" label={forStudent ? "Institución y sede" : "Institución"} value={school} required={forStudent}
      entries={forStudent ? (dept && town ? local.map((e) => [e.id, e.name + (e.campus ? " · " + e.campus : "")]) : []) : entries(local.map((e) => e.name))}
      change={(value) => { setSchool(value); setCampus(""); }} />
    {!forStudent && <Select name="campus" label="Sede" value={campus} entries={entries(campuses.map((e) => e.campus))} change={setCampus} />}
  </>;
}

export function StudentFilters({ catalog, year, filters }: { catalog: Catalog; year: number; filters: SchoolFilters }) {
  return <form method="get" className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
    <label className="campo">Buscar<input className="entrada" name="q" defaultValue={filters.q} placeholder="Nombre, documento o correo" /></label>
    <label className="campo">Año escolar<input className="entrada" name="year" type="number" defaultValue={year} min={1900} max={2200} required /></label>
    <Select name="grade" label="Grado" value={filters.grade ?? ""} entries={catalog.grades.map((g) => [g.id, g.name])} />
    <LocationFields schools={catalog.schools} initialValues={filters} />
    <Select name="status" label="Estado" value={filters.status ?? ""} entries={statuses.map(([a, b]) => [a, b])} />
    <button className="btn self-end" type="submit">Aplicar filtros</button>
  </form>;
}

export function StudentEditor({ catalog, student, year, date, mode }: {
  catalog: Catalog; student?: Student; year: number; date: string; mode: "register" | "profile" | "school";
}) {
  const [state, action, pending] = useActionState(saveStudent, initial);
  return <form action={action} className="grid max-w-4xl gap-4 sm:grid-cols-2">
    <input type="hidden" name="mode" value={mode} />
    <input type="hidden" name="id" value={student?.id ?? ""} />
    {mode !== "school" && <>
      <label className="campo">Nombres<input className="entrada" name="first_name" required maxLength={120} defaultValue={student?.first_name ?? ""} /></label>
      <label className="campo">Apellidos<input className="entrada" name="last_name" required maxLength={120} defaultValue={student?.last_name ?? ""} /></label>
      <Select name="document_type" label="Tipo de documento" value={student?.document_type ?? ""} required entries={catalog.documentTypes.map((type) => [type, type])} />
      <label className="campo">Número de documento<input className="entrada" name="document" required maxLength={30} defaultValue={student?.id_document_number ?? ""} /></label>
      <label className="campo">Correo de acceso<input className="entrada" name="email" type="email" required={mode === "register"} readOnly={mode !== "register"} defaultValue={student?.email ?? ""} /></label>
      <label className="campo">Teléfono<input className="entrada" name="phone" type="tel" maxLength={40} defaultValue={student?.phone ?? ""} /></label>
      <Select name="status" label="Estado" value={student?.status ?? "active"} required entries={statuses.map(([a, b]) => [a, b])} />
    </>}
    {mode !== "profile" && <>
      <label className="campo">Año escolar<input className="entrada" name="year" type="number" min={1900} max={2200} required defaultValue={year} /></label>
      <label className="campo">Fecha de inicio<input className="entrada" name="date" type="date" required defaultValue={student?.start_date ?? date} /></label>
      <Select name="grade" label="Grado" value={student?.grade_id ?? ""} required entries={catalog.grades.map((g) => [g.id, g.name])} />
      <LocationFields forStudent schools={catalog.schools.filter((s) => s.active)} initialValues={{
        department: student?.department ?? "", municipality: student?.municipality ?? "", school: student?.school_id ?? "",
      }} />
      {mode === "school" && <Select name="schoolMode" label="Tipo de actualización" value="correct" required entries={[
        ["correct", "Registrar o corregir"], ["transfer", "Registrar traslado"],
      ]} />}
    </>}
    <div className="sm:col-span-2">
      <button className="btn" disabled={pending || (mode === "register" && state.ok)}>{pending ? "Guardando…" : "Guardar estudiante"}</button>
      {state.message && <p className="mt-3" role={state.ok ? "status" : "alert"}>{state.message}</p>}
    </div>
  </form>;
}

export function SchoolCatalogForms() {
  const [gradeState, gradeAction, gradePending] = useActionState(addSchoolCatalog, initial);
  const [schoolState, schoolAction, schoolPending] = useActionState(addSchoolCatalog, initial);
  return <details className="my-5 rounded-xl border border-borde p-4">
    <summary className="cursor-pointer font-semibold">Administrar catálogos escolares</summary>
    <div className="mt-4 grid gap-6 md:grid-cols-2">
      <form action={schoolAction}>
        <input type="hidden" name="kind" value="school" />
        <h3 className="mb-3 font-semibold">Nueva institución o sede</h3>
        {([["department", "Departamento"], ["municipality", "Municipio"], ["name", "Nombre oficial"], ["campus", "Sede (opcional)"], ["dane", "Código DANE (opcional)"]] as const).map(([key, label]) =>
          <label className="campo" key={key}>{label}<input className="entrada" name={key} required={key !== "campus" && key !== "dane"} maxLength={180} /></label>)}
        <button className="btn btn--sm" disabled={schoolPending}>{schoolPending ? "Guardando…" : "Agregar institución"}</button>
        {schoolState.message && <p role={schoolState.ok ? "status" : "alert"}>{schoolState.message}</p>}
      </form>
      <form action={gradeAction}>
        <input type="hidden" name="kind" value="grade" />
        <h3 className="mb-3 font-semibold">Nuevo grado</h3>
        <label className="campo">Código<input className="entrada" name="code" required /></label>
        <label className="campo">Nombre<input className="entrada" name="name" required /></label>
        <label className="campo">Orden<input className="entrada" name="order" type="number" min={0} max={9999} required /></label>
        <button className="btn btn--sm" disabled={gradePending}>{gradePending ? "Guardando…" : "Agregar grado"}</button>
        {gradeState.message && <p role={gradeState.ok ? "status" : "alert"}>{gradeState.message}</p>}
      </form>
    </div>
  </details>;
}
