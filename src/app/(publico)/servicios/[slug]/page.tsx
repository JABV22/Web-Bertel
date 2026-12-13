import { ArrowRight, Check, ChevronDown, CircleAlert, Laptop, School, Users } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CabeceraPagina } from "@/components/publico/CabeceraPagina";
import { DatosPreguntas } from "@/components/publico/DatosEstructurados";
import { TextoCifra } from "@/components/resultados/Cifra";
import { BotonEnlace } from "@/components/ui/Boton";
import { Contenedor } from "@/components/ui/Contenedor";
import { EncabezadoSeccion } from "@/components/ui/EncabezadoSeccion";
import { Icono } from "@/components/ui/Icono";
import { IconoWhatsApp } from "@/components/ui/IconosMarca";
import { MarcoFoto } from "@/components/ui/MarcoFoto";
import { Revelar } from "@/components/ui/Movimiento";
import { antonioLenis2025, consolidado2025 } from "@/content/resultados";
import { obtenerServicio, servicios, type Servicio } from "@/content/servicios";
import { rutaWhatsApp } from "@/lib/whatsapp";
import { obtenerContenidoSitio } from "@/services/contenidoPublico";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return servicios.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/servicios/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = obtenerServicio(slug);
  if (!s) return {};
  return {
    title: s.nombre,
    description: s.resumen,
    alternates: { canonical: `/servicios/${s.slug}` },
    openGraph: { title: s.nombre, description: s.resumen, url: `/servicios/${s.slug}` },
  };
}

const tonosVisual = {
  marino: "from-marino-700 to-marino-950 text-dorado",
  dorado: "from-dorado-200 to-dorado text-marino",
  azul: "from-marino-500 to-marino-700 text-white",
} as const;

function VisualServicio({ servicio }: { servicio: Servicio }) {
  const foto = servicio.foto;
  if (foto) {
    // Foto completa (sin recortar ni recomprimir) dentro del marco con contorno punteado.
    return (
      <figure className="relative mx-auto aspect-[4/3] w-full max-w-[480px]">
        <div aria-hidden className="absolute -inset-3 rounded-[2rem] border-[3px] border-dashed border-dorado/70 sm:-inset-4" />
        <div className="relative size-full overflow-hidden rounded-[2rem] bg-marino-50 shadow-flotante">
          <Image
            src={foto.src}
            alt={foto.alt}
            width={foto.ancho}
            height={foto.alto}
            unoptimized
            priority
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      </figure>
    );
  }
  return (
    <MarcoFoto
      foto={{ src: null, alt: `Fotografía del programa ${servicio.nombre}`, necesita: "Foto real del programa" }}
      className="mx-auto aspect-[5/4] w-full max-w-[460px]"
      sustituto={
        <div className={cn("relative grid size-full place-items-center bg-gradient-to-br", tonosVisual[servicio.tono])}>
          <div aria-hidden className="trama-puntos absolute inset-0 opacity-30" />
          <Icono nombre={servicio.icono} className="relative size-28" strokeWidth={1.3} />
        </div>
      }
    />
  );
}

function Bloque({ id, children, className }: { id?: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={cn("py-12 sm:py-14", className)}>
      <Contenedor>{children}</Contenedor>
    </section>
  );
}

function ResultadoRelacionado({ id }: { id: string }) {
  if (id === "consolidado-2025") {
    const ind = consolidado2025.indicadores;
    return (
      <article className="h-full rounded-3xl border border-borde bg-white p-6 shadow-suave">
        <p className="font-display text-xs font-semibold tracking-[0.12em] text-dorado-700 uppercase">Saber 11 · 2025</p>
        <h3 className="mt-1 font-display text-lg font-bold">Consolidado de estudiantes preparados</h3>
        <ul className="mt-4 space-y-2 text-sm text-texto">
          <li>
            <strong className="text-marino"><TextoCifra cifra={ind.sobre300} /></strong> por encima de 300 puntos
          </li>
          <li>
            <strong className="text-marino"><TextoCifra cifra={ind.sobre280} /></strong> por encima de 280 puntos
          </li>
          <li>
            <strong className="text-marino"><TextoCifra cifra={ind.sobreMediaNacional} /></strong> por encima de la media nacional indicada
          </li>
        </ul>
        <p className="mt-4 text-xs text-texto-suave">Fuente: {consolidado2025.fuente.toLowerCase()}.</p>
      </article>
    );
  }
  if (id === "antonio-lenis-2025") {
    const al = antonioLenis2025;
    return (
      <article className="h-full rounded-3xl border border-borde bg-white p-6 shadow-suave">
        <p className="font-display text-xs font-semibold tracking-[0.12em] text-dorado-700 uppercase">Caso · {al.anio}</p>
        <h3 className="mt-1 font-display text-lg font-bold">
          {al.institucion}, {al.municipio}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-texto">
          Grupo de {al.grupo.estudiantes} estudiantes con promedio de <strong className="text-marino">{al.grupo.promedio}</strong>{" "}
          en Saber 11, frente a {al.promedioInstitucion} de la institución y {al.mediaNacional} de la media nacional indicada.
        </p>
        <p className="mt-4 text-xs text-texto-suave">Fuente: {al.fuente.toLowerCase()}.</p>
      </article>
    );
  }
  return null;
}

export default async function PaginaServicio({ params }: PageProps<"/servicios/[slug]">) {
  const { slug } = await params;
  const servicio = obtenerServicio(slug);
  if (!servicio) notFound();
  const p = servicio.pagina;
  const whatsapp = rutaWhatsApp(servicio.interesWhatsApp);
  const { programas } = await obtenerContenidoSitio();
  const comercial = programas[servicio.slug];
  const otros = servicios.filter((s) => s.slug !== servicio.slug && programas[s.slug]?.visible !== false);

  return (
    <>
      <DatosPreguntas preguntas={p.preguntas} />

      {/* 1. Hero individual */}
      <CabeceraPagina
        migas={[{ etiqueta: "Servicios", href: "/servicios" }, { etiqueta: servicio.nombre }]}
        antetitulo={servicio.etiqueta}
        titulo={p.titular}
        descripcion={
          <>
            <p>{p.subtitulo}</p>
            <ul className="mt-5 flex flex-wrap gap-2 text-sm">
              {servicio.modalidadesDisponibles.map((m) => (
                <li key={m} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-semibold text-marino shadow-suave">
                  {m === "Virtual" ? <Laptop className="size-4" aria-hidden /> : <School className="size-4" aria-hidden />}
                  {m}
                </li>
              ))}
              <li className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-semibold text-marino shadow-suave">
                <Users className="size-4" aria-hidden />
                {servicio.publico[0]}
              </li>
            </ul>
            {servicio.disponibilidad && <p className="mt-4 text-sm font-semibold text-dorado-700">{servicio.disponibilidad}</p>}
            {comercial?.visible === false && (
              <p className="mt-4 rounded-2xl bg-aviso-50 p-3 text-sm font-semibold text-aviso">En este momento no hay grupos abiertos de este programa. Escríbenos para avisarte cuando abramos.</p>
            )}
            {comercial && (comercial.fechas || comercial.horarios || comercial.modalidades) && (
              <dl className="mt-5 grid gap-2 rounded-2xl border border-dorado-200 bg-white p-4 text-sm sm:grid-cols-3">
                {comercial.fechas && (<div><dt className="text-xs font-semibold text-texto-suave">Inscripciones</dt><dd className="font-semibold text-texto-fuerte">{comercial.fechas}</dd></div>)}
                {comercial.horarios && (<div><dt className="text-xs font-semibold text-texto-suave">Horarios</dt><dd className="font-semibold text-texto-fuerte">{comercial.horarios}</dd></div>)}
                {comercial.modalidades && (<div><dt className="text-xs font-semibold text-texto-suave">Modalidades</dt><dd className="font-semibold text-texto-fuerte">{comercial.modalidades}</dd></div>)}
              </dl>
            )}
          </>
        }
        visual={<VisualServicio servicio={servicio} />}
      >
        <BotonEnlace href={whatsapp} externo variante="whatsapp" tamano="lg" icono={<IconoWhatsApp className="size-5" />}>
          Pedir información por WhatsApp
        </BotonEnlace>
        <BotonEnlace href="#preguntas" variante="contorno" tamano="lg">
          Preguntas frecuentes
        </BotonEnlace>
      </CabeceraPagina>

      {/* 2. Problema · 3. Objetivo */}
      <Bloque className="bg-white">
        <div className="grid gap-10 lg:grid-cols-2">
          <Revelar>
            <EncabezadoSeccion alineacion="izquierda" antetitulo="La necesidad" titulo={p.problema.titulo} descripcion={p.problema.texto} />
            <h3 className="mt-8 font-display text-base font-semibold">¿Te identificas con alguna de estas situaciones?</h3>
            <ul className="mt-4 space-y-3">
              {p.problema.situaciones.map((s) => (
                <li key={s} className="flex gap-3 rounded-2xl bg-fondo p-4 text-[0.95rem] text-texto">
                  <Check className="mt-0.5 size-5 shrink-0 text-marino-600" aria-hidden />
                  {s}
                </li>
              ))}
            </ul>
          </Revelar>
          <Revelar retraso={0.1}>
            <div className="h-full rounded-[2rem] bg-marino p-7 text-white sm:p-10">
              <p className="font-display text-xs font-semibold tracking-[0.14em] text-dorado uppercase">Objetivo del programa</p>
              <p className="mt-4 font-display text-xl leading-relaxed font-semibold text-white sm:text-2xl">{p.objetivo}</p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {servicio.publico.map((x) => (
                  <li key={x} className="rounded-full bg-white/10 px-3 py-1 text-sm text-marino-100 ring-1 ring-white/15">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </Revelar>
        </div>
      </Bloque>

      {/* 4. Competencias */}
      <Bloque>
        <EncabezadoSeccion antetitulo="Contenido" titulo="Competencias que se desarrollan" resaltado="Competencias" />
        <div className={cn("mt-8 grid gap-6", p.competencias.length > 1 && "lg:grid-cols-2")}>
          {p.competencias.map((c, i) => (
            <Revelar key={c.titulo} retraso={i * 0.08} className="rounded-3xl border border-borde bg-white p-6 shadow-suave sm:p-8">
              <h3 className="font-display text-xl font-bold">{c.titulo}</h3>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {c.items.map((it) => (
                  <li key={it} className="flex items-center gap-2.5 rounded-xl bg-marino-50 px-3 py-2.5 text-sm font-semibold text-marino">
                    <span aria-hidden className="size-2 shrink-0 rounded-full bg-dorado" />
                    {it}
                  </li>
                ))}
              </ul>
            </Revelar>
          ))}
        </div>
      </Bloque>

      {/* Líneas diferenciadas (capacitación docente) */}
      {p.lineas && (
        <Bloque className="bg-white">
          <EncabezadoSeccion antetitulo="Dos líneas" titulo="Elige la línea que corresponde a tu caso" />
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {p.lineas.map((l, i) => (
              <Revelar key={l.titulo} retraso={i * 0.08} className={cn("rounded-[2rem] p-7 sm:p-9", i === 0 ? "bg-marino text-white" : "bg-dorado-50 ring-1 ring-dorado-200")}>
                <p className={cn("font-display text-xs font-semibold tracking-[0.14em] uppercase", i === 0 ? "text-dorado" : "text-dorado-700")}>{l.para}</p>
                <h3 className={cn("mt-2 font-display text-2xl font-bold", i === 0 && "text-white")}>{l.titulo}</h3>
                <p className={cn("mt-3 leading-relaxed", i === 0 ? "text-marino-100" : "text-texto")}>{l.descripcion}</p>
                <ul className="mt-6 space-y-2.5">
                  {l.items.map((it) => (
                    <li key={it} className="flex gap-2.5 text-[0.95rem]">
                      <Check className={cn("mt-0.5 size-5 shrink-0", i === 0 ? "text-dorado" : "text-marino-600")} aria-hidden />
                      {it}
                    </li>
                  ))}
                </ul>
              </Revelar>
            ))}
          </div>
        </Bloque>
      )}

      {/* 5. Metodología */}
      <Bloque className={p.lineas ? undefined : "bg-white"}>
        <EncabezadoSeccion antetitulo="Metodología" titulo="Cómo lo trabajamos" descripcion={p.metodologia.intro} />
        <ol className={cn("mt-8 grid gap-5 sm:grid-cols-2", p.metodologia.pasos.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
          {p.metodologia.pasos.map((paso, i) => (
            <li key={paso.titulo}>
              <Revelar retraso={i * 0.07} className="relative h-full rounded-3xl border border-borde bg-fondo p-6 pt-8">
                <span className="absolute -top-4 left-6 grid size-9 place-items-center rounded-full bg-dorado font-display text-sm font-bold text-marino shadow-suave">
                  {i + 1}
                </span>
                <h3 className="font-display text-lg font-bold">{paso.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-texto-suave">{paso.texto}</p>
              </Revelar>
            </li>
          ))}
        </ol>
      </Bloque>

      {/* 6. Beneficios · 7. Modalidades */}
      <Bloque className={p.lineas ? "bg-white" : undefined}>
        <div className={cn("grid gap-10", p.modalidades && "lg:grid-cols-[0.9fr_1.1fr]")}>
          <Revelar>
            <EncabezadoSeccion alineacion="izquierda" antetitulo="Beneficios" titulo="Lo que obtienes" />
            <ul className="mt-8 space-y-4">
              {p.beneficios.map((b) => (
                <li key={b} className="flex gap-3 text-[0.95rem] leading-relaxed text-texto">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-exito-50 text-exito">
                    <Check className="size-4" aria-hidden />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </Revelar>
          {p.modalidades && (
            <div className="grid gap-5 sm:grid-cols-2">
              {p.modalidades.map((m, i) => (
                <Revelar key={m.nombre} retraso={i * 0.08} className="rounded-3xl border border-borde bg-white p-6 shadow-suave">
                  <span className={cn("grid size-12 place-items-center rounded-2xl", i === 0 ? "bg-marino text-dorado" : "bg-dorado text-marino")}>
                    {m.nombre === "Virtual" ? <Laptop className="size-6" aria-hidden /> : <School className="size-6" aria-hidden />}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold">Modalidad {m.nombre.toLowerCase()}</h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-texto">
                    {m.puntos.map((pt) => (
                      <li key={pt} className="flex gap-2">
                        <Check className="mt-0.5 size-4 shrink-0 text-marino-600" aria-hidden />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </Revelar>
              ))}
            </div>
          )}
        </div>
      </Bloque>

      {/* 8. Materiales · 9. Resultados relacionados */}
      {(p.materiales || p.resultadosRelacionados.length > 0) && (
        <Bloque className="bg-white">
          <div className="grid gap-10 lg:grid-cols-2">
            {p.materiales && (
              <Revelar>
                <EncabezadoSeccion alineacion="izquierda" antetitulo="Incluido" titulo="Materiales y evaluaciones" />
                <ul className="mt-8 grid gap-3">
                  {p.materiales.map((m) => (
                    <li key={m} className="flex items-center gap-3 rounded-2xl border border-borde bg-fondo px-4 py-3 text-[0.95rem] font-medium text-texto-fuerte">
                      <Icono nombre="BookOpen" className="size-5 shrink-0 text-dorado-600" />
                      {m}
                    </li>
                  ))}
                </ul>
              </Revelar>
            )}
            {p.resultadosRelacionados.length > 0 && (
              <Revelar retraso={0.1}>
                <EncabezadoSeccion alineacion="izquierda" antetitulo="Respaldo" titulo="Resultados relacionados" />
                <div className="mt-8 grid gap-4">
                  {p.resultadosRelacionados.map((id) => (
                    <ResultadoRelacionado key={id} id={id} />
                  ))}
                </div>
                <Link href="/nuestros-resultados" className="mt-5 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-marino-600 hover:text-marino">
                  Ver todos los resultados documentados <ArrowRight className="size-4" aria-hidden />
                </Link>
              </Revelar>
            )}
          </div>
        </Bloque>
      )}

      {/* 10. Preguntas frecuentes */}
      <Bloque id="preguntas">
        <EncabezadoSeccion antetitulo="Preguntas frecuentes" titulo="Resolvemos tus dudas" />
        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {p.preguntas.map((q) => (
            <details key={q.pregunta} className="group rounded-2xl border border-borde bg-white shadow-suave open:shadow-tarjeta">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display font-semibold text-texto-fuerte [&::-webkit-details-marker]:hidden">
                {q.pregunta}
                <ChevronDown className="size-5 shrink-0 text-marino-600 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="px-5 pb-5 text-[0.95rem] leading-relaxed text-texto">{q.respuesta}</p>
            </details>
          ))}
        </div>
        <p className="mx-auto mt-6 flex max-w-3xl gap-2 text-xs text-texto-suave">
          <CircleAlert className="size-4 shrink-0" aria-hidden />
          Contenido basado en el portafolio institucional ({p.fuente.replace("Portafolio, ", "")}).
        </p>
      </Bloque>

      {/* 11. Llamado a la acción */}
      <section className="pb-14">
        <Contenedor>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-marino via-marino-700 to-marino-600 px-6 py-12 text-center sm:px-12 sm:py-16">
            <div aria-hidden className="absolute -top-20 -right-16 size-72 rounded-full bg-dorado/15 blur-2xl" />
            <h2 className="relative font-display text-3xl font-extrabold text-white sm:text-4xl">¿Quieres empezar con {servicio.nombre.toLowerCase()}?</h2>
            <p className="relative mx-auto mt-4 max-w-xl text-marino-100">
              Escríbenos por WhatsApp y un asesor te cuenta modalidades, horarios y próximos grupos disponibles.
            </p>
            <div className="relative mt-8 flex justify-center">
              <BotonEnlace href={whatsapp} externo variante="primario" tamano="lg" icono={<IconoWhatsApp className="size-5" />}>
                Hablar con un asesor
              </BotonEnlace>
            </div>
          </div>

          <nav aria-label="Otros programas" className="mt-10">
            <h2 className="font-display text-xl font-bold">Otros programas</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {otros.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/servicios/${o.slug}`}
                    className="flex h-full items-center gap-3 rounded-2xl border border-borde bg-white p-4 font-display text-sm font-semibold text-texto-fuerte transition-colors hover:border-marino-200 hover:bg-marino-50"
                  >
                    <Icono nombre={o.icono} className="size-5 shrink-0 text-marino-600" />
                    {o.nombre}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Contenedor>
      </section>
    </>
  );
}
