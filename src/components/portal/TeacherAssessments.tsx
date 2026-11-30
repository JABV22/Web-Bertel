import Link from "next/link";
import type { TeacherAssessment } from "@/services/teacher-supervision";

export function TeacherAssessments({ assessments }: { assessments: TeacherAssessment[] }) {
  if (!assessments.length) {
    return <p className="border-y border-borde py-6 text-sm text-gris-texto">Tus estudiantes aún no tienen pruebas habilitadas.</p>;
  }
  return (
    <ul className="divide-y divide-borde border-y border-borde">
      {assessments.map((assessment) => (
        <li className="flex flex-wrap items-center justify-between gap-4 py-5" key={assessment.id}>
          <div>
            <h2 className="font-semibold">{assessment.title}</h2>
            <p className="mt-1 text-sm text-gris-texto">
              {assessment.students} {Number(assessment.students) === 1 ? "estudiante habilitado" : "estudiantes habilitados"} · {assessment.duration_minutes} min
            </p>
          </div>
          <Link className="btn btn--sm btn--linea" href={`/resultados?prueba=${assessment.id}`}>Ver resultados de estudiantes</Link>
        </li>
      ))}
    </ul>
  );
}

