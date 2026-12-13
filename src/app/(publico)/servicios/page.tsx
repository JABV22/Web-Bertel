import type { Metadata } from "next";
import { CabeceraPagina } from "@/components/publico/CabeceraPagina";
import { TarjetaServicio } from "@/components/publico/TarjetaServicio";
import { LlamadoFinal } from "@/components/inicio/LlamadoFinal";
import { BotonEnlace } from "@/components/ui/Boton";
import { Contenedor } from "@/components/ui/Contenedor";
import { EncabezadoSeccion } from "@/components/ui/EncabezadoSeccion";
import { Icono } from "@/components/ui/Icono";
import { IconoWhatsApp } from "@/components/ui/IconosMarca";
import { Revelar } from "@/components/ui/Movimiento";
import { elementosMetodologia, introModeloIntegral, modeloIntegral } from "@/content/institucional";
import { servicios } from "@/content/servicios";
import { obtenerContenidoSitio } from "@/services/contenidoPublico";
import { rutaWhatsApp } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Servicios educativos: cursos Preicfes, preuniversitarios y capacitación docente",
  description:
    "Cursos Presaber/Preicfes para grados 9°, 10° y 11°, preuniversitarios para la Universidad Nacional, de Antioquia, de Cartagena y del Valle, capacitación docente, pruebas por periodo, material didáctico y semilleros.",
  alternates: { canonical: "/servicios" },
};

export default async function PaginaServicios() {
  const { programas } = await obtenerContenidoSitio();
  const visibles = servicios.filter((s) => programas[s.slug]?.visible !== false);
  return (
    <>
      <CabeceraPagina
        migas={[{ etiqueta: "Servicios" }]}
        antetitulo="Servicios educativos"
        titulo="Programas para estudiantes, docentes e instituciones"
        descripcion="Seis líneas de trabajo con un mismo propósito: desarrollar competencias con método, seguimiento y acompañamiento. Ningún programa promete un puntaje: todos buscan que llegues mejor preparado."
      >
        <BotonEnlace href={rutaWhatsApp("asesor")} externo variante="whatsapp" icono={<IconoWhatsApp className="size-5" />}>
          ¿No sabes cuál elegir? Pregúntanos
        </BotonEnlace>
      </CabeceraPagina>

      <section className="pb-14">
        <Contenedor>
          <ul className="-mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibles.map((s, i) => (
              <li key={s.slug}>
                <Revelar retraso={(i % 3) * 0.07} className="h-full">
                  <TarjetaServicio servicio={s} className="border border-borde" />
                </Revelar>
              </li>
            ))}
          </ul>
        </Contenedor>
      </section>

      <section id="metodologia" className="bg-white py-12 sm:py-16">
        <Contenedor>
          <EncabezadoSeccion
            antetitulo="Metodología formativa"
            titulo="Cómo trabajamos en cada programa"
            resaltado="Cómo trabajamos"
            descripcion="Los elementos de la capacitación descritos en nuestro portafolio."
          />
          <ol className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {elementosMetodologia.map((e, i) => (
              <li key={e.titulo}>
                <Revelar retraso={(i % 3) * 0.07} className="h-full rounded-3xl border border-borde bg-fondo p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid size-12 place-items-center rounded-2xl bg-marino text-dorado">
                      <Icono nombre={e.icono} className="size-6" />
                    </span>
                    <span className="font-display text-sm font-bold text-dorado-700">Paso {i + 1}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold">{e.titulo}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-texto-suave">{e.texto}</p>
                </Revelar>
              </li>
            ))}
          </ol>

          <div className="mt-10 rounded-[2rem] bg-marino p-6 text-white sm:p-10">
            <h3 className="font-display text-2xl font-bold text-white">Modelo integral de formación</h3>
            <p className="mt-3 max-w-3xl text-marino-100">{introModeloIntegral}</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {modeloIntegral.map((m, i) => (
                <li key={m.titulo} className="flex items-center gap-3 rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/10">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-dorado text-marino">
                    <Icono nombre={m.icono} className="size-5" />
                  </span>
                  <span className="font-display font-semibold">
                    <span className="mr-1 text-dorado">{i + 1}.</span>
                    {m.titulo}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Contenedor>
      </section>

      <LlamadoFinal />
    </>
  );
}
