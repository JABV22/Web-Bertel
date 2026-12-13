"use client";

import { useId, useState } from "react";
import {
  Bar, BarChart, CartesianGrid, Cell, LabelList, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import type { ProcesoInstitucional, SerieInstitucional } from "@/content/resultados";
import { cn, formatearNumero } from "@/lib/utils";

const C = {
  marino: "#1C2E4E",
  marino600: "#295089",
  marino200: "#C7D6EC",
  dorado: "#E8B130",
  dorado600: "#D59D1D",
  rejilla: "#E2E8F0",
  texto: "#5B6A80",
};

const ejeComun = { tick: { fill: C.texto, fontSize: 12 }, axisLine: false, tickLine: false } as const;

function EstiloTooltip() {
  return {
    contentStyle: { borderRadius: 14, border: `1px solid ${C.rejilla}`, boxShadow: "0 8px 24px rgb(28 46 78 / .12)", fontSize: 13 },
    labelStyle: { color: C.marino, fontWeight: 700 },
  };
}

/* ---------------------------------------------------------------- */
/* Franjas de puntaje 2025                                          */
/* ---------------------------------------------------------------- */

export function GraficoFranjas({ datos }: { datos: { etiqueta: string; valor: number }[] }) {
  return (
    <figure className="h-72 w-full" role="img" aria-label={`Estudiantes por franja de puntaje: ${datos.map((d) => `${d.etiqueta}, ${d.valor}`).join("; ")}.`}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={datos} margin={{ top: 28, right: 8, left: -12, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke={C.rejilla} />
          <XAxis dataKey="etiqueta" {...ejeComun} interval={0} tickFormatter={(v: string) => v.replace("Más de ", "+").replace(" a ", "–")} />
          <YAxis {...ejeComun} allowDecimals={false} />
          <Tooltip cursor={{ fill: "rgb(28 46 78 / .04)" }} {...EstiloTooltip()} formatter={(v) => [`${v} estudiantes`, "Cantidad"]} />
          <Bar dataKey="valor" radius={[10, 10, 4, 4]} maxBarSize={72}>
            {datos.map((d, i) => (
              <Cell key={d.etiqueta} fill={i === 0 ? C.dorado : i === 1 ? C.dorado600 : i === 2 ? C.marino : C.marino600} />
            ))}
            <LabelList dataKey="valor" position="top" fill={C.marino} fontWeight={700} fontSize={13} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </figure>
  );
}

/* ---------------------------------------------------------------- */
/* Comparación simple de barras horizontales                        */
/* ---------------------------------------------------------------- */

export function GraficoComparacion({ datos, dominio }: { datos: { etiqueta: string; valor: number; destacado?: boolean }[]; dominio: [number, number] }) {
  return (
    <figure className="h-56 w-full" role="img" aria-label={datos.map((d) => `${d.etiqueta}: ${d.valor}`).join("; ")}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={datos} layout="vertical" margin={{ top: 0, right: 40, left: 0, bottom: 0 }}>
          <CartesianGrid horizontal={false} stroke={C.rejilla} />
          <XAxis type="number" domain={dominio} {...ejeComun} />
          <YAxis type="category" dataKey="etiqueta" width={130} {...ejeComun} />
          <Tooltip cursor={{ fill: "rgb(28 46 78 / .04)" }} {...EstiloTooltip()} formatter={(v) => [v, "Puntaje"]} />
          <Bar dataKey="valor" radius={[4, 10, 10, 4]} maxBarSize={34}>
            {datos.map((d) => (
              <Cell key={d.etiqueta} fill={d.destacado ? C.dorado : C.marino200} />
            ))}
            <LabelList dataKey="valor" position="right" fill={C.marino} fontWeight={700} fontSize={13} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </figure>
  );
}

/* ---------------------------------------------------------------- */
/* Procesos 2025 con simulacros internos                            */
/* ---------------------------------------------------------------- */

const areas = [
  { clave: "matematicas", etiqueta: "Matemáticas" },
  { clave: "lectura", etiqueta: "Lectura crítica" },
  { clave: "naturales", etiqueta: "C. Naturales" },
  { clave: "sociales", etiqueta: "Sociales" },
  { clave: "ingles", etiqueta: "Inglés" },
] as const;

export function ExploradorSimulacros({ procesos }: { procesos: ProcesoInstitucional[] }) {
  const [activo, setActivo] = useState(procesos[0].id);
  const base = useId();
  const proceso = procesos.find((p) => p.id === activo)!;
  const datos = proceso.simulacros.map((s) => ({ nombre: `Simulacro ${s.numero}`, global: s.global }));

  return (
    <div>
      <div role="tablist" aria-label="Institución" className="flex flex-wrap gap-2 pb-2">
        {procesos.map((p) => (
          <button
            key={p.id}
            id={`${base}-tab-${p.id}`}
            role="tab"
            type="button"
            aria-selected={p.id === activo}
            aria-controls={`${base}-panel`}
            onClick={() => setActivo(p.id)}
            className={cn(
              "shrink-0 rounded-full px-4 py-2.5 font-display text-sm font-semibold transition-colors",
              p.id === activo ? "bg-marino text-white" : "bg-white text-marino ring-1 ring-borde hover:bg-marino-50",
            )}
          >
            {p.institucion}
          </button>
        ))}
      </div>

      <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${activo}`} className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="rounded-3xl border border-borde bg-white p-5 shadow-suave sm:p-6">
          <h4 className="font-display text-lg font-bold">Promedio global en simulacros internos</h4>
          <p className="mt-1 text-xs text-texto-suave">
            Escala propia de los simulacros de Preicfes Bertel. No es el puntaje oficial del ICFES ni se convierte a él.
          </p>
          <figure
            className="mt-4 h-64 w-full"
            role="img"
            aria-label={`Promedio global por simulacro en ${proceso.institucion}: ${datos.map((d) => `${d.nombre}, ${formatearNumero(d.global, 2)}`).join("; ")}.`}
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={datos} margin={{ top: 24, right: 16, left: -8, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke={C.rejilla} />
                <XAxis dataKey="nombre" {...ejeComun} />
                <YAxis {...ejeComun} domain={["dataMin - 20", "dataMax + 20"]} tickFormatter={(v) => String(Math.round(v))} />
                <Tooltip {...EstiloTooltip()} formatter={(v) => [formatearNumero(Number(v), 2), "Promedio global (simulacro)"]} />
                <Line type="monotone" dataKey="global" stroke={C.marino} strokeWidth={3} dot={{ r: 5, fill: C.dorado, stroke: C.marino, strokeWidth: 2 }}>
                  <LabelList dataKey="global" position="top" formatter={(v) => formatearNumero(Number(v), 1)} fill={C.marino} fontSize={12} fontWeight={700} />
                </Line>
              </LineChart>
            </ResponsiveContainer>
          </figure>
        </div>

        <div className="rounded-3xl border border-borde bg-white p-5 shadow-suave sm:p-6">
          <h4 className="font-display text-lg font-bold">Promedio por área (simulacros internos)</h4>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[360px] text-sm">
              <caption className="sr-only">Promedio por área en cada simulacro interno de {proceso.institucion}</caption>
              <thead>
                <tr className="text-left text-xs text-texto-suave">
                  <th scope="col" className="py-2 pr-2 font-semibold">Área</th>
                  {proceso.simulacros.map((s) => (
                    <th key={s.numero} scope="col" className="px-2 py-2 text-right font-semibold">
                      S{s.numero}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {areas.map((a) => (
                  <tr key={a.clave} className="border-t border-borde">
                    <th scope="row" className="py-2.5 pr-2 text-left font-medium text-texto-fuerte">
                      {a.etiqueta}
                    </th>
                    {proceso.simulacros.map((s) => (
                      <td key={s.numero} className="px-2 py-2.5 text-right tabular-nums">
                        {formatearNumero(s[a.clave], 2)}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="border-t-2 border-marino/20 font-bold text-marino">
                  <th scope="row" className="py-2.5 pr-2 text-left">Global</th>
                  {proceso.simulacros.map((s) => (
                    <td key={s.numero} className="px-2 py-2.5 text-right tabular-nums">
                      {formatearNumero(s.global, 2)}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-texto-suave">S1–S4: primer a cuarto simulacro. Fuente: {proceso.fuente.toLowerCase()}.</p>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Histórico 2020–2024: filtros por año e institución               */
/* ---------------------------------------------------------------- */

const anios = [2020, 2021, 2022, 2023, 2024];

export function ExploradorHistorico({ series }: { series: SerieInstitucional[] }) {
  const [anio, setAnio] = useState(2024);
  const [institucion, setInstitucion] = useState(series[0].id);
  const idAnio = useId();
  const idInst = useId();

  const ranking = series
    .map((s) => ({ etiqueta: s.institucion, valor: s.valores.find((v) => v.anio === anio)?.promedio ?? 0 }))
    .sort((a, b) => b.valor - a.valor);
  const serie = series.find((s) => s.id === institucion)!;
  const datosSerie = serie.valores.map((v) => ({ anio: String(v.anio), promedio: v.promedio }));

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-3xl border border-borde bg-white p-5 shadow-suave sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className="font-display text-lg font-bold">Promedios institucionales por año</h4>
          <label htmlFor={idAnio} className="flex items-center gap-2 text-sm font-semibold text-texto">
            Año
            <select
              id={idAnio}
              value={anio}
              onChange={(e) => setAnio(Number(e.target.value))}
              className="h-10 rounded-full border border-borde bg-fondo px-3 font-display font-semibold text-marino"
            >
              {anios.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </label>
        </div>
        <figure
          className="mt-4 w-full"
          style={{ height: ranking.length * 30 + 30 }}
          role="img"
          aria-label={`Promedio institucional en Saber 11, ${anio}: ${ranking.map((r) => `${r.etiqueta} ${r.valor}`).join("; ")}.`}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={ranking} layout="vertical" margin={{ top: 0, right: 36, left: 0, bottom: 0 }}>
              <CartesianGrid horizontal={false} stroke={C.rejilla} />
              <XAxis type="number" domain={[150, 350]} {...ejeComun} />
              <YAxis type="category" dataKey="etiqueta" width={118} {...ejeComun} tick={{ fill: C.texto, fontSize: 11 }} />
              <Tooltip cursor={{ fill: "rgb(28 46 78 / .04)" }} {...EstiloTooltip()} formatter={(v) => [v, `Promedio ${anio}`]} />
              <Bar dataKey="valor" radius={[4, 8, 8, 4]} maxBarSize={20}>
                {ranking.map((r) => (
                  <Cell key={r.etiqueta} fill={r.etiqueta === serie.institucion ? C.dorado : C.marino600} />
                ))}
                <LabelList dataKey="valor" position="right" fill={C.marino} fontSize={11} fontWeight={700} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </figure>
      </div>

      <div className="rounded-3xl border border-borde bg-white p-5 shadow-suave sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className="font-display text-lg font-bold">Evolución 2020–2024</h4>
          <label htmlFor={idInst} className="flex items-center gap-2 text-sm font-semibold text-texto">
            Institución
            <select
              id={idInst}
              value={institucion}
              onChange={(e) => setInstitucion(e.target.value)}
              className="h-10 max-w-[12rem] rounded-full border border-borde bg-fondo px-3 font-display font-semibold text-marino"
            >
              {series.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.institucion}
                </option>
              ))}
            </select>
          </label>
        </div>
        <figure
          className="mt-4 h-72 w-full"
          role="img"
          aria-label={`Evolución del promedio de ${serie.institucion}: ${datosSerie.map((d) => `${d.anio}, ${d.promedio}`).join("; ")}.`}
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={datosSerie} margin={{ top: 24, right: 16, left: -8, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke={C.rejilla} />
              <XAxis dataKey="anio" {...ejeComun} />
              <YAxis {...ejeComun} domain={["dataMin - 25", "dataMax + 25"]} tickFormatter={(v) => String(Math.round(v))} />
              <Tooltip {...EstiloTooltip()} formatter={(v) => [v, "Promedio institucional"]} />
              <Legend formatter={() => "Promedio de la institución (Saber 11)"} wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="promedio" stroke={C.marino} strokeWidth={3} dot={{ r: 5, fill: C.dorado, stroke: C.marino, strokeWidth: 2 }}>
                <LabelList dataKey="promedio" position="top" fill={C.marino} fontSize={12} fontWeight={700} />
              </Line>
            </LineChart>
          </ResponsiveContainer>
        </figure>
        {serie.municipio && <p className="mt-2 text-xs text-texto-suave">{serie.municipio}</p>}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Grupo particular Sincelejo                                       */
/* ---------------------------------------------------------------- */

export function GraficoGrupoParticular({ valores }: { valores: { anio: number; promedio: number; estudiantes: number; maximo: number }[] }) {
  const datos = valores.map((v) => ({ ...v, anio: String(v.anio) }));
  return (
    <figure
      className="h-72 w-full"
      role="img"
      aria-label={`Grupo particular Sincelejo: ${valores.map((v) => `${v.anio}, promedio ${v.promedio}, máximo ${v.maximo}, ${v.estudiantes} estudiantes`).join("; ")}.`}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={datos} margin={{ top: 24, right: 8, left: -12, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke={C.rejilla} />
          <XAxis dataKey="anio" {...ejeComun} />
          <YAxis {...ejeComun} domain={[0, 500]} />
          <Tooltip cursor={{ fill: "rgb(28 46 78 / .04)" }} {...EstiloTooltip()} />
          <Legend wrapperStyle={{ fontSize: 12 }} formatter={(v: string) => <span style={{ color: "#3B4A63" }}>{v}</span>} />
          <Bar dataKey="promedio" name="Promedio del grupo" fill={C.marino} radius={[8, 8, 3, 3]} maxBarSize={40}>
            <LabelList dataKey="promedio" position="top" fill={C.marino} fontSize={12} fontWeight={700} />
          </Bar>
          <Bar dataKey="maximo" name="Puntaje máximo" fill={C.dorado} radius={[8, 8, 3, 3]} maxBarSize={40}>
            <LabelList dataKey="maximo" position="top" fill={C.dorado600} fontSize={12} fontWeight={700} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </figure>
  );
}
