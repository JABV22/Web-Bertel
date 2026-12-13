import { Contenedor } from "@/components/ui/Contenedor";
import { EncabezadoSeccion } from "@/components/ui/EncabezadoSeccion";
import { Icono } from "@/components/ui/Icono";
import { Contador, Revelar } from "@/components/ui/Movimiento";
import { entidad } from "@/config/sitio";
import { ambitosExperiencia, perfilDirector } from "@/content/institucional";

/**
 * Experiencia de la empresa (8 años) y del director (19 años), siempre
 * diferenciadas: nunca se suman ni se presentan como una sola cifra.
 */
export function Trayectoria() {
  return (
    <section id="trayectoria" className="trama-puntos relative bg-marino-50/60 py-12 sm:py-16">
      <Contenedor>
        <EncabezadoSeccion
          antetitulo="Experiencia y trayectoria"
          titulo="Experiencia que respalda cada clase"
          resaltado="respalda"
          descripcion="Dos trayectorias distintas y complementarias: la de la empresa y la de su director general."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.6fr]">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            <Revelar>
              <div className="relative overflow-hidden rounded-3xl bg-marino p-7 text-white shadow-tarjeta">
                <div aria-hidden className="absolute -top-10 -right-10 size-40 rounded-full bg-white/5" />
                <p className="font-display text-6xl font-extrabold text-dorado">
                  <Contador valor={entidad.aniosTrayectoriaEmpresa} />
                </p>
                <p className="mt-1 font-display text-lg font-semibold">años de trayectoria empresarial</p>
                <p className="mt-3 text-sm leading-relaxed text-marino-100">
                  Trabajando en pro del mejoramiento de la calidad educativa de instituciones y municipios de Colombia.
                </p>
              </div>
            </Revelar>
            <Revelar retraso={0.1}>
              <div className="relative overflow-hidden rounded-3xl bg-dorado p-7 text-marino shadow-tarjeta">
                <div aria-hidden className="absolute -right-10 -bottom-12 size-40 rounded-full bg-white/20" />
                <p className="font-display text-6xl font-extrabold">
                  <Contador valor={entidad.director.aniosExperiencia} />
                </p>
                <p className="mt-1 font-display text-lg font-semibold">años de experiencia educativa de nuestro director</p>
                <p className="mt-3 text-sm leading-relaxed text-marino/80">
                  {entidad.director.nombre}, director general.
                </p>
              </div>
            </Revelar>
          </div>

          <Revelar retraso={0.15}>
            <div className="h-full rounded-3xl border border-borde bg-white p-6 shadow-suave sm:p-8">
              <p className="text-[0.95rem] leading-relaxed text-texto">{perfilDirector}</p>
              <ol className="relative mt-8 grid gap-x-6 gap-y-5 sm:grid-cols-2">
                {ambitosExperiencia.map((a) => (
                  <li key={a.titulo} className="flex gap-3.5">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-marino-50 text-marino ring-1 ring-marino-100">
                      <Icono nombre={a.icono} className="size-5" />
                    </span>
                    <span>
                      <span className="block font-display font-semibold text-texto-fuerte">{a.titulo}</span>
                      <span className="block text-sm leading-snug text-texto-suave">{a.texto}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </Revelar>
        </div>
      </Contenedor>
    </section>
  );
}
