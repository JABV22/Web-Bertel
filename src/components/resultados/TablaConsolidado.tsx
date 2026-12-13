"use client";

import { useId, useState } from "react";
import type { FilaConsolidado2025 } from "@/content/resultados";

const columnas: { clave: keyof FilaConsolidado2025; etiqueta: string }[] = [
  { clave: "mas400", etiqueta: "Más de 400" },
  { clave: "entre350y399", etiqueta: "350–399" },
  { clave: "entre300y349", etiqueta: "300–349" },
  { clave: "entre280y299", etiqueta: "280–299" },
  { clave: "entre250y279", etiqueta: "250–279" },
];

const valor = (v: unknown) => (v === null || v === undefined ? "—" : String(v));

/**
 * Tabla del consolidado 2025 con filtro por municipio. En pantallas pequeñas
 * cada institución se muestra como tarjeta con los mismos datos, sin ocultar ninguno.
 */
export function TablaConsolidado({ filas, nota }: { filas: FilaConsolidado2025[]; nota: string }) {
  const municipios = [...new Set(filas.map((f) => f.municipio))];
  const [municipio, setMunicipio] = useState("todos");
  const id = useId();
  const visibles = municipio === "todos" ? filas : filas.filter((f) => f.municipio === municipio);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label htmlFor={id} className="flex items-center gap-2 text-sm font-semibold text-texto">
          Municipio
          <select
            id={id}
            value={municipio}
            onChange={(e) => setMunicipio(e.target.value)}
            className="h-10 rounded-full border border-borde bg-white px-3 font-display font-semibold text-marino"
          >
            <option value="todos">Todos</option>
            {municipios.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </label>
        <p className="text-xs text-texto-suave" aria-live="polite">
          {visibles.length} de {filas.length} filas
        </p>
      </div>

      {/* Escritorio */}
      <div className="mt-4 hidden overflow-x-auto rounded-3xl border border-borde bg-white shadow-suave xl:block">
        <table className="w-full text-sm">
          <caption className="sr-only">Estudiantes por franja de puntaje Saber 11, 2025, por institución</caption>
          <thead className="bg-marino text-white">
            <tr>
              <th scope="col" className="px-4 py-3 text-left font-display font-semibold">Institución</th>
              <th scope="col" className="px-3 py-3 text-left font-display font-semibold">Municipio</th>
              <th scope="col" className="px-3 py-3 text-right font-display font-semibold">Estudiantes*</th>
              {columnas.map((c) => (
                <th key={c.clave} scope="col" className="px-3 py-3 text-right font-display font-semibold">
                  {c.etiqueta}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibles.map((f, i) => (
              <tr key={f.institucion} className={i % 2 ? "bg-fondo" : "bg-white"}>
                <th scope="row" className="px-4 py-3 text-left font-semibold text-texto-fuerte">{f.institucion}</th>
                <td className="px-3 py-3 text-texto-suave">{f.municipio}</td>
                <td className="px-3 py-3 text-right tabular-nums">
                  {f.estudiantes}
                  {f.terminaronProceso !== null && <span className="text-texto-suave"> ({f.terminaronProceso})</span>}
                </td>
                {columnas.map((c) => (
                  <td key={c.clave} className="px-3 py-3 text-right tabular-nums">{valor(f[c.clave])}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Móvil */}
      <ul className="mt-4 grid gap-3 md:grid-cols-2 xl:hidden">
        {visibles.map((f) => (
          <li key={f.institucion} className="rounded-2xl border border-borde bg-white p-4 shadow-suave">
            <p className="font-display font-bold text-texto-fuerte">{f.institucion}</p>
            <p className="text-xs text-texto-suave">
              {f.municipio} · {f.estudiantes} estudiantes
              {f.terminaronProceso !== null && <> ({f.terminaronProceso} terminaron el proceso)</>}
            </p>
            <dl className="mt-3 grid grid-cols-3 gap-1.5 text-center sm:grid-cols-5">
              {columnas.map((c) => (
                <div key={c.clave} className="rounded-lg bg-marino-50 px-1 py-2">
                  <dt className="text-xs leading-tight font-semibold text-texto-suave">{c.etiqueta}</dt>
                  <dd className="mt-0.5 font-display text-sm font-bold text-marino">{valor(f[c.clave])}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-texto-suave">* {nota} «—»: el documento no registra estudiantes en esa franja.</p>
    </div>
  );
}
