import { CalendarCheck, ChartLine, ClipboardCheck, HeartHandshake, MessagesSquare, Presentation } from "lucide-react";
import { BotonEnlace } from "@/components/ui/Boton";
import { Contenedor } from "@/components/ui/Contenedor";
import { EncabezadoSeccion } from "@/components/ui/EncabezadoSeccion";
import { IconoWhatsApp } from "@/components/ui/IconosMarca";
import { MarcoFoto } from "@/components/ui/MarcoFoto";
import { Revelar } from "@/components/ui/Movimiento";
import { fotos } from "@/content/fotos";
import { rutaWhatsApp } from "@/lib/whatsapp";

const puntos = [
  { texto: "Acompañamiento", Icono: HeartHandshake },
  { texto: "Experiencia docente", Icono: Presentation },
  { texto: "Evaluaciones", Icono: ClipboardCheck },
  { texto: "Desarrollo de competencias", Icono: ChartLine },
  { texto: "Seguimiento", Icono: CalendarCheck },
  { texto: "Comunicación institucional", Icono: MessagesSquare },
];

function SustitutoFamilia() {
  return (
    <div className="relative grid size-full place-items-center bg-gradient-to-br from-dorado-100 via-dorado-50 to-white">
      <div aria-hidden className="trama-puntos absolute inset-0" />
      <div className="relative grid place-items-center gap-3 text-center">
        <span className="grid size-24 place-items-center rounded-full bg-white text-marino shadow-tarjeta">
          <HeartHandshake className="size-12" strokeWidth={1.5} aria-hidden />
        </span>
        <span className="font-display text-lg font-semibold text-marino">Familia + estudiante + docentes</span>
      </div>
    </div>
  );
}

export function Padres() {
  return (
    <section id="padres" className="py-12 sm:py-16">
      <Contenedor className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Revelar>
            <EncabezadoSeccion
              alineacion="izquierda"
              antetitulo="Para padres y acudientes"
              titulo="Acompaña sus sueños con una preparación que tenga propósito."
              resaltado="propósito"
              descripcion={
                <p>
                  Buscamos que tu hijo cuente con herramientas académicas, disciplina, seguimiento y orientación para
                  prepararse mejor. Cada semana de preparación es una oportunidad para fortalecer sus competencias.
                </p>
              }
            />
          </Revelar>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {puntos.map(({ texto, Icono }) => (
              <li key={texto} className="flex items-center gap-2.5 rounded-2xl border border-borde bg-white px-3 py-3 shadow-suave">
                <Icono className="size-5 shrink-0 text-marino-600" aria-hidden />
                <span className="text-sm leading-tight font-semibold text-texto-fuerte">{texto}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <BotonEnlace
              href={rutaWhatsApp("padres")}
              externo
              variante="whatsapp"
              tamano="lg"
              icono={<IconoWhatsApp className="size-5" />}
              className="w-full sm:w-auto"
            >
              Quiero información para mi hijo
            </BotonEnlace>
          </div>
        </div>
        <Revelar desde="derecha">
          <MarcoFoto foto={fotos.padres} forma="arco" className="mx-auto aspect-[4/5] w-full max-w-[380px]" sustituto={<SustitutoFamilia />} />
        </Revelar>
      </Contenedor>
    </section>
  );
}
