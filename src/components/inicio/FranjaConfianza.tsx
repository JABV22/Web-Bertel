import { Award, ClipboardCheck, GraduationCap, HeartHandshake, Target } from "lucide-react";
import { Contenedor } from "@/components/ui/Contenedor";

/** Sustituye la franja de logotipos comerciales de la referencia por indicadores de credibilidad. */
const indicadores = [
  { texto: "Experiencia educativa", Icono: Award },
  { texto: "Formación por competencias", Icono: Target },
  { texto: "Acompañamiento académico", Icono: HeartHandshake },
  { texto: "Evaluación y seguimiento", Icono: ClipboardCheck },
  { texto: "Preparación universitaria", Icono: GraduationCap },
];

export function FranjaConfianza() {
  return (
    <section aria-label="Lo que nos respalda" className="relative bg-gradient-to-r from-marino-950 via-marino to-marino-700">
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-dorado via-dorado-200 to-dorado" />
      <Contenedor>
        <ul className="grid grid-cols-1 gap-x-4 gap-y-4 py-7 min-[430px]:grid-cols-2 sm:grid-cols-3 lg:flex lg:items-center lg:justify-between lg:py-8">
          {indicadores.map(({ texto, Icono }, i) => (
            <li
              key={texto}
              className={
                "flex items-center gap-3 text-white " + (i === indicadores.length - 1 ? "min-[430px]:col-span-2 min-[430px]:justify-center sm:col-span-1 sm:justify-start" : "")
              }
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-dorado ring-1 ring-white/15">
                <Icono className="size-5" aria-hidden />
              </span>
              <span className="font-display text-sm font-semibold sm:text-[0.95rem]">{texto}</span>
            </li>
          ))}
        </ul>
      </Contenedor>
    </section>
  );
}
