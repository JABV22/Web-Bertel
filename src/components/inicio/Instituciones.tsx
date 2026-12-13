import {
  ArrowRight, BookOpen, ChartColumn, ClipboardList, FileSearch, GraduationCap, ListChecks, Presentation, TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { BotonEnlace } from "@/components/ui/Boton";
import { Contenedor } from "@/components/ui/Contenedor";
import { EncabezadoSeccion } from "@/components/ui/EncabezadoSeccion";
import { IconoWhatsApp } from "@/components/ui/IconosMarca";
import { Revelar } from "@/components/ui/Movimiento";
import { rutaWhatsApp } from "@/lib/whatsapp";

const oferta = [
  { texto: "Diagnóstico académico", Icono: FileSearch },
  { texto: "Programas de preparación", Icono: GraduationCap },
  { texto: "Pruebas por periodo", Icono: ClipboardList },
  { texto: "Simulacros", Icono: ListChecks },
  { texto: "Análisis de resultados", Icono: ChartColumn },
  { texto: "Capacitación docente", Icono: Presentation },
  { texto: "Material pedagógico", Icono: BookOpen },
  { texto: "Planes de mejoramiento", Icono: TrendingUp },
];

export function Instituciones() {
  return (
    <section id="instituciones" className="relative overflow-hidden bg-marino-950 py-12 text-white sm:py-16">
      <div aria-hidden className="absolute -top-40 right-0 size-[30rem] rounded-full bg-marino-700/50 blur-3xl" />
      <div aria-hidden className="absolute bottom-0 -left-20 size-72 rounded-full bg-dorado/10 blur-3xl" />
      <Contenedor className="relative">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-end">
          <Revelar>
            <EncabezadoSeccion
              tono="oscuro"
              alineacion="izquierda"
              antetitulo="Rectores, coordinadores y secretarías de educación"
              titulo="Fortalece los resultados de tu institución con una estrategia de preparación y seguimiento."
              resaltado="preparación y seguimiento"
            />
          </Revelar>
          <Revelar retraso={0.1}>
            <p className="text-base leading-relaxed text-marino-100 sm:text-lg">
              Trabajamos de la mano con el Índice Sintético de Calidad Educativa (ISCE): nuestras herramientas se
              construyen pensando en las necesidades de cada asignatura y en los cuatro componentes que mide el índice.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <BotonEnlace
                href={rutaWhatsApp("instituciones")}
                externo
                variante="primario"
                tamano="lg"
                icono={<IconoWhatsApp className="size-5" />}
              >
                Solicitar propuesta institucional
              </BotonEnlace>
              <BotonEnlace href="/contacto?perfil=institucion" variante="contorno-claro" tamano="lg">
                Escribir un mensaje
              </BotonEnlace>
            </div>
          </Revelar>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {oferta.map(({ texto, Icono }, i) => (
            <li key={texto}>
              <Revelar retraso={(i % 4) * 0.05} className="flex h-full items-center gap-3 rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10">
                <Icono className="size-5 shrink-0 text-dorado" aria-hidden />
                <span className="font-display text-sm font-semibold sm:text-[0.95rem]">{texto}</span>
              </Revelar>
            </li>
          ))}
        </ul>


        <p className="mt-10 text-sm text-marino-200">
          ¿Buscas evaluaciones durante el año?{" "}
          <Link href="/servicios/pruebas-por-periodo" className="inline-flex items-center gap-1 font-semibold text-dorado hover:underline">
            Conoce las pruebas por periodo <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </p>
      </Contenedor>
    </section>
  );
}
