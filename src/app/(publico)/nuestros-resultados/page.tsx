import { CalendarDays, ClipboardList, Info, Landmark, School, Users } from "lucide-react";
import type { Metadata } from "next";
import { LlamadoFinal } from "@/components/inicio/LlamadoFinal";
import { CabeceraPagina } from "@/components/publico/CabeceraPagina";
import { TextoCifra, porcentajeVisible } from "@/components/resultados/Cifra";
import {
  ExploradorHistorico, ExploradorSimulacros, GraficoComparacion, GraficoFranjas, GraficoGrupoParticular,
} from "@/components/resultados/Graficos";
import { TablaConsolidado } from "@/components/resultados/TablaConsolidado";
import { Contenedor } from "@/components/ui/Contenedor";
import { EncabezadoSeccion } from "@/components/ui/EncabezadoSeccion";
import { Contador, Revelar } from "@/components/ui/Movimiento";
import { publicacion } from "@/config/sitio";
import {
  antonioLenis2025, cifraPublicable, consolidado2025, grupoParticularSincelejo, historico2020a2024, hitos, procesos2025,
  type CifraDocumentada,
} from "@/content/resultados";
import { cn, formatearNumero } from "@/lib/utils";
import { obtenerContenidoSitio } from "@/services/contenidoPublico";

export const metadata: Metadata = {
  title: "Resultados históricos Saber 11 documentados",
  description:
    "Resultados de estudiantes preparados por Preicfes Bertel en Saber 11 2025, caso I.E. Antonio Lenis, procesos institucionales y promedios 2020–2024, con su fuente y su base.",
  alternates: { canonical: "/nuestros-resultados" },
};

const tipos = [
  { Icono: Users, titulo: "Saber 11 · cohorte Preicfes Bertel", texto: "Resultados oficiales del ICFES de los estudiantes que preparamos.", clase: "bg-dorado text-marino" },
  { Icono: Landmark, titulo: "Saber 11 · promedio institucional", texto: "Promedio de toda la institución, no solo de nuestros estudiantes.", clase: "bg-marino text-dorado" },
  { Icono: ClipboardList, titulo: "Simulacros internos", texto: "Pruebas de entrenamiento con escala propia. No son puntajes oficiales.", clase: "bg-marino-100 text-marino" },
];

function Etiqueta({ tipo }: { tipo: 0 | 1 | 2 }) {
  const t = tipos[tipo];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-display text-xs font-semibold", t.clase)}>
      <t.Icono className="size-3.5" aria-hidden />
      {t.titulo}
    </span>
  );
}

function KPI({ cifra, texto }: { cifra: CifraDocumentada; texto: string }) {
  const pct = porcentajeVisible(cifra);
  return (
    <div className="rounded-3xl border border-borde bg-white p-6 shadow-suave">
      <p className="font-display text-4xl font-extrabold text-marino">
        <Contador valor={cifra.valor} />
        <span className="ml-1.5 text-lg font-semibold text-texto-suave">de {formatearNumero(cifra.denominador)}</span>
      </p>
      <p className="mt-2 text-sm font-medium text-texto">{texto}</p>
      {pct && <p className="mt-2 inline-block rounded-full bg-exito-50 px-2.5 py-0.5 text-xs font-bold text-exito">{pct}</p>}
    </div>
  );
}

function Seccion({ id, children, className }: { id: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={cn("scroll-mt-24 py-12 sm:py-14", className)}>
      <Contenedor>{children}</Contenedor>
    </section>
  );
}

export default async function PaginaResultados() {
  const { cifras } = await obtenerContenidoSitio();
  const ind = consolidado2025.indicadores;
  const franjas = consolidado2025.franjas.filter((f) => cifraPublicable(f.cifra, publicacion.mostrarPorcentajesPendientes));
  const al = antonioLenis2025;
  const hitosPublicables = hitos.filter((h) => h.publicable);

  return (
    <>
      <CabeceraPagina
        migas={[{ etiqueta: "Resultados" }]}
        antetitulo="Resultados históricos"
        titulo={
          <>
            Resultados documentados, con su <span className="text-marino-600">fuente</span> y su base
          </>
        }
        descripcion="Publicamos las cifras tal como constan en nuestro portafolio institucional, indicando año, institución y población. No mezclamos resultados oficiales con simulacros, ni promedios de toda una institución con los de nuestros grupos."
      />

      {/* Cómo leer */}
      <section aria-label="Tipos de resultado" className="relative z-10 pt-6 pb-2">
        <Contenedor>
          <ul className="grid gap-3 md:grid-cols-3">
            {tipos.map(({ Icono, titulo, texto, clase }) => (
              <li key={titulo} className="flex gap-3 rounded-2xl border border-borde bg-white p-4 shadow-suave">
                <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl", clase)}>
                  <Icono className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block font-display text-sm font-bold text-texto-fuerte">{titulo}</span>
                  <span className="block text-xs leading-snug text-texto-suave">{texto}</span>
                </span>
              </li>
            ))}
          </ul>
          <nav aria-label="Secciones de resultados" className="mt-6 flex flex-wrap gap-2 text-sm">
            {[
              ["#consolidado-2025", "2025 · Consolidado"],
              ["#antonio-lenis", "Caso Antonio Lenis"],
              ["#procesos-2025", "Procesos y simulacros 2025"],
              ["#historico", "2020–2024"],
              ["#hitos", "Hitos"],
              ["#metodologia", "Cómo leer las cifras"],
            ].map(([href, et]) => (
              <a key={href} href={href} className="shrink-0 rounded-full bg-marino-50 px-3.5 py-2 font-semibold text-marino hover:bg-marino-100">
                {et}
              </a>
            ))}
          </nav>
        </Contenedor>
      </section>

      {/* 2025 consolidado */}
      <Seccion id="consolidado-2025" className="pt-8 sm:pt-10">
        <div className="flex flex-wrap items-center gap-2">
          <Etiqueta tipo={0} />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-texto ring-1 ring-borde">
            <CalendarDays className="size-3.5" aria-hidden /> 2025
          </span>
        </div>
        <EncabezadoSeccion
          className="mt-4"
          alineacion="izquierda"
          titulo="Consolidado 2025: estudiantes preparados por Preicfes Bertel"
          descripcion={`${formatearNumero(ind.total)} estudiantes de ${consolidado2025.filas.length - 1} instituciones y otras poblaciones. Fuente: ${consolidado2025.fuente.toLowerCase()}.`}
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl bg-marino p-6 text-white shadow-tarjeta">
            <p className="font-display text-5xl font-extrabold text-dorado">
              <Contador valor={ind.total} />
            </p>
            <p className="mt-2 text-sm font-medium text-marino-100">estudiantes en el consolidado</p>
          </div>
          <KPI cifra={ind.sobre300} texto="por encima de 300 puntos" />
          <KPI cifra={ind.sobre280} texto="por encima de 280 puntos" />
          <KPI cifra={ind.sobreMediaNacional} texto="por encima de la media nacional indicada en el documento" />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <div className="self-start rounded-3xl border border-borde bg-white p-5 shadow-suave sm:p-6">
            <h3 className="font-display text-lg font-bold">Estudiantes por franja de puntaje</h3>
            <p className="mt-1 text-xs text-texto-suave">Puntaje global Saber 11 · base: {ind.total} estudiantes</p>
            <div className="mt-4">
              <GraficoFranjas datos={franjas.map((f) => ({ etiqueta: f.etiqueta, valor: f.cifra.valor }))} />
            </div>
            <ul className="mt-2 grid grid-cols-2 gap-2 text-xs text-texto">
              {franjas.map((f) => (
                <li key={f.clave}>
                  <strong className="text-marino">{f.etiqueta}:</strong> <TextoCifra cifra={f.cifra} />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <TablaConsolidado filas={consolidado2025.filas} nota={consolidado2025.notaParentesis} />
          </div>
        </div>
      </Seccion>

      {/* Caso Antonio Lenis */}
      <Seccion id="antonio-lenis" className="bg-white">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <Revelar>
            <Etiqueta tipo={0} />
            <EncabezadoSeccion
              className="mt-4"
              alineacion="izquierda"
              antetitulo={`Caso destacado · ${al.anio}`}
              titulo={`${al.institucion}, ${al.municipio}`}
              descripcion={`Grupo de ${al.grupo.estudiantes} estudiantes preparado por Preicfes Bertel. Fuente: ${al.fuente.toLowerCase()}.`}
            />
            <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                ["Promedio del grupo", String(al.grupo.promedio)],
                ["Más de 400 puntos", String(al.grupo.mas400)],
                ["Más de 300 puntos", String(al.grupo.sobre300)],
                ["Más de 280 puntos", String(al.grupo.sobre280)],
                ["Sobre la media nacional", `${al.grupo.sobreMediaNacional.valor} de ${al.grupo.sobreMediaNacional.denominador}`],
                ["Estudiantes del grupo", String(al.grupo.estudiantes)],
              ].map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-fondo p-4">
                  <dt className="text-xs font-semibold text-texto-suave">{k}</dt>
                  <dd className="mt-1 font-display text-2xl font-extrabold text-marino">{v}</dd>
                </div>
              ))}
            </dl>
          </Revelar>
          <Revelar retraso={0.1} className="rounded-3xl border border-borde bg-fondo p-5 sm:p-6">
            <h3 className="font-display text-lg font-bold">Promedios comparados (Saber 11, 2025)</h3>
            <div className="mt-4">
              <GraficoComparacion
                dominio={[0, 350]}
                datos={[
                  { etiqueta: "Grupo Preicfes Bertel", valor: al.grupo.promedio, destacado: true },
                  { etiqueta: "Institución (general)", valor: al.promedioInstitucion },
                  { etiqueta: "Media nacional", valor: al.mediaNacional },
                ]}
              />
            </div>
            <p className="mt-3 flex gap-2 text-xs leading-relaxed text-texto-suave">
              <Info className="size-4 shrink-0" aria-hidden />
              El promedio general de la institución incluye a todos sus estudiantes. La media nacional (258) es la indicada
              en el documento.
            </p>
          </Revelar>
        </div>
      </Seccion>

      {/* Procesos 2025 */}
      <Seccion id="procesos-2025">
        <div className="flex flex-wrap gap-2">
          <Etiqueta tipo={2} />
          <Etiqueta tipo={0} />
        </div>
        <EncabezadoSeccion
          className="mt-4"
          alineacion="izquierda"
          titulo="Procesos institucionales 2025: del simulacro a la prueba"
          descripcion="En cada institución aplicamos cuatro simulacros internos durante el entrenamiento. Su escala es propia y sirve para seguir el progreso; los resultados de Saber 11 del grupo se muestran aparte."
        />
        <div className="mt-10">
          <ExploradorSimulacros procesos={procesos2025} />
        </div>
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {procesos2025.map((p) => {
            const visibles = p.resultados.filter((r) => cifraPublicable(r.cifra, publicacion.mostrarPorcentajesPendientes));
            return (
              <li key={p.id} className="rounded-3xl border border-borde bg-white p-6 shadow-suave">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-bold">{p.institucion}</h3>
                    <p className="text-xs text-texto-suave">
                      {p.municipio} · {p.anio}
                    </p>
                  </div>
                  <School className="size-6 shrink-0 text-marino-200" aria-hidden />
                </div>
                <p className="mt-4 font-display text-xs font-semibold tracking-wide text-dorado-700 uppercase">Resultados Saber 11 del grupo</p>
                <ul className="mt-2 space-y-1.5 text-sm text-texto">
                  {visibles.map((r) => (
                    <li key={r.etiqueta}>
                      <strong className="text-marino">
                        <TextoCifra cifra={r.cifra} />
                      </strong>{" "}
                      {r.etiqueta.toLowerCase()}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 font-display text-xs font-semibold tracking-wide text-dorado-700 uppercase">Proceso</p>
                <p className="mt-1.5 text-sm leading-relaxed text-texto-suave">{p.asistencia}</p>
                <p className="mt-1 text-sm text-texto-suave">{p.sesiones}</p>
                {p.observaciones.map((o) => (
                  <p key={o} className="mt-1 text-sm text-texto-suave">
                    {o}
                  </p>
                ))}
                <p className="mt-4 text-xs text-texto-suave">Fuente: {p.fuente.toLowerCase()}.</p>
              </li>
            );
          })}
        </ul>
      </Seccion>

      {/* Histórico 2020–2024 */}
      <Seccion id="historico" className="bg-white">
        <Etiqueta tipo={1} />
        <EncabezadoSeccion
          className="mt-4"
          alineacion="izquierda"
          titulo="Promedios institucionales 2020–2024"
          descripcion={`${historico2020a2024.nota} Fuente: ${historico2020a2024.fuente.toLowerCase()}.`}
        />
        <div className="mt-10">
          <ExploradorHistorico series={historico2020a2024.series} />
        </div>

        <div className="mt-8 overflow-x-auto rounded-3xl border border-borde bg-white shadow-suave">
          <table className="w-full min-w-[560px] text-sm">
            <caption className="sr-only">Promedio institucional en Saber 11 por año, 2020 a 2024</caption>
            <thead className="bg-marino text-white">
              <tr>
                <th scope="col" className="sticky left-0 bg-marino px-4 py-3 text-left font-display font-semibold">Institución</th>
                {[2020, 2021, 2022, 2023, 2024].map((a) => (
                  <th key={a} scope="col" className="px-3 py-3 text-right font-display font-semibold">
                    {a}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {historico2020a2024.series.map((s, i) => (
                <tr key={s.id} className={i % 2 ? "bg-fondo" : "bg-white"}>
                  <th scope="row" className={cn("sticky left-0 px-4 py-3 text-left font-semibold text-texto-fuerte", i % 2 ? "bg-fondo" : "bg-white")}>
                    {s.institucion}
                    {s.municipio && <span className="block text-xs font-normal text-texto-suave">{s.municipio}</span>}
                  </th>
                  {s.valores.map((v) => (
                    <td key={v.anio} className="px-3 py-3 text-right tabular-nums">
                      {v.promedio}
                      {publicacion.mostrarPosicionesHistoricas && v.posicion !== null && (
                        <span className="block text-xs text-texto-suave">pos. {v.posicion}</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-texto-suave">
          Desliza horizontalmente en pantallas pequeñas para ver todos los años. Las posiciones y anotaciones entre paréntesis
          del documento se publicarán cuando se confirme su ámbito.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <Etiqueta tipo={0} />
            <h3 className="mt-4 font-display text-2xl font-bold">{grupoParticularSincelejo.titulo}</h3>
            <p className="mt-2 text-texto-suave">
              Resultados en Saber 11 de nuestro grupo particular en Sincelejo, año a año. Fuente:{" "}
              {grupoParticularSincelejo.fuente.toLowerCase()}.
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-2 text-center sm:grid-cols-5">
              {grupoParticularSincelejo.valores.map((v) => (
                <li key={v.anio} className="rounded-xl bg-fondo px-1 py-2">
                  <span className="block font-display text-xs font-bold text-texto-suave">{v.anio}</span>
                  <span className="block font-display text-lg font-extrabold text-marino">{v.estudiantes}</span>
                  <span className="block text-xs text-texto-suave">estudiantes</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-borde bg-fondo p-5 sm:p-6">
            <GraficoGrupoParticular valores={grupoParticularSincelejo.valores} />
          </div>
        </div>
      </Seccion>

      {cifras.length > 0 && (
        <Seccion id="cifras">
          <EncabezadoSeccion alineacion="izquierda" antetitulo="Cifras verificadas" titulo="Indicadores publicados por la institución" />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cifras.map((c) => (
              <li key={c.id} className="rounded-3xl border border-borde bg-white p-6 shadow-suave">
                <p className="font-display text-xs font-bold text-dorado-700">{c.anio}</p>
                <p className="mt-1 font-display text-3xl font-extrabold text-marino">{c.valor}</p>
                <p className="mt-1 font-semibold text-texto-fuerte">{c.etiqueta}</p>
                {c.descripcion && <p className="mt-1 text-sm text-texto-suave">{c.descripcion}</p>}
                {c.fuente && <p className="mt-3 text-xs text-texto-suave">Fuente: {c.fuente}</p>}
              </li>
            ))}
          </ul>
        </Seccion>
      )}

      {/* Hitos */}
      <Seccion id="hitos">
        <EncabezadoSeccion alineacion="izquierda" antetitulo="Hitos documentados" titulo="Otros resultados registrados en el portafolio" />
        <ol className="relative mt-10 space-y-5 border-l-2 border-dorado/50 pl-6">
          {hitosPublicables.map((h) => (
            <li key={h.id} className="relative">
              <span aria-hidden className="absolute top-1.5 -left-[33px] size-4 rounded-full border-4 border-fondo bg-dorado" />
              <p className="font-display text-sm font-bold text-dorado-700">{h.anio}</p>
              <p className="mt-1 text-texto">{h.texto}</p>
              <p className="mt-1 text-xs text-texto-suave">Fuente: {h.fuente.toLowerCase()}.</p>
            </li>
          ))}
        </ol>
      </Seccion>

      {/* Metodología de lectura */}
      <Seccion id="metodologia" className="bg-white">
        <div className="rounded-[2rem] bg-marino-50 p-6 sm:p-10">
          <h2 className="font-display text-2xl font-bold">Cómo leer estas cifras</h2>
          <ul className="mt-5 grid gap-4 text-sm leading-relaxed text-texto md:grid-cols-2">
            <li>• Todas las cifras proceden del portafolio institucional de Preicfes Bertel; no se recalculan ni se completan.</li>
            <li>• Cada cifra indica su base («X de N»). Los porcentajes solo aparecen cuando coinciden con su propio cálculo.</li>
            <li>• Los simulacros internos usan una escala propia y no equivalen al puntaje oficial del ICFES.</li>
            <li>• Los promedios institucionales incluyen a todos los estudiantes de la institución.</li>
            <li>• Algunos datos del documento están en revisión y se publicarán cuando se confirmen.</li>
            <li>• Los resultados pasados no garantizan resultados futuros: cada estudiante y cada prueba son distintos.</li>
          </ul>
        </div>
      </Seccion>

      <LlamadoFinal />
    </>
  );
}
