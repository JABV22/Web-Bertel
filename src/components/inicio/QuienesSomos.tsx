import { ArrowRight, Eye, Lightbulb, Target } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Contenedor } from "@/components/ui/Contenedor";
import { EncabezadoSeccion } from "@/components/ui/EncabezadoSeccion";
import { Revelar } from "@/components/ui/Movimiento";
import { filosofiaEducativa, mision, presentacionEmpresa, vision } from "@/content/institucional";

/**
 * Las cuatro áreas con su imagen. Cada imagen se muestra completa (object-contain,
 * sin recortes) y sin recomprimir; el panel usa el color de fondo de la propia
 * imagen para que el espacio sobrante no se note. El nombre va debajo, sin
 * superponerse a la imagen.
 */
const areas = [
  { texto: "Lectura", src: "/fotos/areas/lectura.jpg", ancho: 626, alto: 626, fondo: "#FFFFFF", marco: "bg-marino text-dorado" },
  { texto: "Matemáticas", src: "/fotos/areas/matematicas.jpg", ancho: 1200, alto: 1200, fondo: "#FFFFFF", marco: "bg-dorado text-marino" },
  { texto: "Razonamiento", src: "/fotos/areas/razonamiento.jpg", ancho: 736, alto: 1104, fondo: "#F8F7F5", marco: "bg-marino-100 text-marino" },
  { texto: "Orientación", src: "/fotos/areas/orientacion.jpg", ancho: 1200, alto: 675, fondo: "#3ED3B6", marco: "bg-marino-600 text-white" },
] as const;

function CollageAreas() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px]">
      <div aria-hidden className="absolute -inset-3 rounded-[2rem] border-[3px] border-dashed border-dorado/70 sm:-inset-4" />
      <ul className="relative grid size-full grid-cols-2 grid-rows-2 gap-3 rounded-[2rem] bg-white p-3 shadow-suave">
        {areas.map((a) => (
          <li key={a.texto} className={`flex min-h-0 flex-col gap-1.5 rounded-[1.5rem] p-2 ${a.marco}`}>
            <div className="relative min-h-0 flex-1 overflow-hidden rounded-[1.1rem]" style={{ backgroundColor: a.fondo }}>
              <Image
                src={a.src}
                alt={`Imagen del área de ${a.texto.toLowerCase()}`}
                width={a.ancho}
                height={a.alto}
                unoptimized
                className="absolute inset-0 size-full object-contain"
              />
            </div>
            <span className="text-center font-display text-sm font-semibold">{a.texto}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TarjetasIdentidad({ completa = false }: { completa?: boolean }) {
  const tarjetas = [
    { titulo: "Misión", Icono: Target, parrafos: [mision], tono: "bg-white" },
    { titulo: "Visión", Icono: Eye, parrafos: completa ? [...vision] : [vision[0]], tono: "bg-white", resumida: !completa },
    { titulo: "Nuestra filosofía educativa", Icono: Lightbulb, parrafos: [filosofiaEducativa], tono: "bg-dorado-50" },
  ];
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {tarjetas.map(({ titulo, Icono, parrafos, tono, resumida }, i) => (
        <Revelar key={titulo} retraso={i * 0.08} className="h-full">
          <article className={`flex h-full flex-col rounded-3xl border border-borde p-6 shadow-suave sm:p-7 ${tono}`}>
            <span className="grid size-12 place-items-center rounded-2xl bg-marino text-dorado">
              <Icono className="size-6" aria-hidden />
            </span>
            <h3 className="mt-5 font-display text-xl font-bold">{titulo}</h3>
            <div className="mt-3 space-y-3 text-[0.95rem] leading-relaxed text-texto">
              {parrafos.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            {resumida && (
              <Link
                href="/nosotros#identidad"
                className="mt-auto inline-flex items-center gap-1.5 pt-4 font-display text-sm font-semibold text-marino-600 hover:text-marino"
              >
                Leer la visión completa <ArrowRight className="size-4" aria-hidden />
              </Link>
            )}
          </article>
        </Revelar>
      ))}
    </div>
  );
}

export function QuienesSomos() {
  return (
    <section id="nosotros" className="py-12 sm:py-16">
      <Contenedor>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Revelar desde="izquierda" className="order-2 lg:order-1">
            <CollageAreas />
          </Revelar>
          <Revelar className="order-1 lg:order-2">
            <EncabezadoSeccion
              alineacion="izquierda"
              antetitulo="Quiénes somos"
              titulo="Una preparación con propósito, no solo horas de clase"
              resaltado="con propósito"
              descripcion={
                <>
                  <p>{presentacionEmpresa}</p>
                  <p className="mt-4">
                    Trabajamos con estudiantes, familias, docentes, instituciones educativas y municipios. Nuestro
                    compromiso es el mejoramiento continuo: evaluar, analizar y ajustar la estrategia para que cada
                    estudiante comprenda sus dificultades y llegue mejor preparado a sus metas.
                  </p>
                </>
              }
            />
            <Link
              href="/nosotros"
              className="mt-7 inline-flex items-center gap-2 font-display font-semibold text-marino-600 hover:text-marino"
            >
              Conoce nuestra historia y metodología <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Revelar>
        </div>
      </Contenedor>
    </section>
  );
}
