import { ChartLine, Compass, Laptop, Library, Presentation, Target } from "lucide-react";
import Image from "next/image";
import { Contenedor } from "@/components/ui/Contenedor";
import { EncabezadoSeccion } from "@/components/ui/EncabezadoSeccion";
import { Revelar } from "@/components/ui/Movimiento";
import { collageEstudiantes } from "@/content/fotos";
import { cn } from "@/lib/utils";

const beneficios = [
  { titulo: "Preparación por competencias", texto: "Fortalecimiento de las habilidades necesarias para enfrentar pruebas académicas.", Icono: Target, tono: "marino" },
  { titulo: "Docentes con experiencia", texto: "Orientación especializada y estrategias de aprendizaje.", Icono: Presentation, tono: "dorado" },
  { titulo: "Seguimiento al progreso", texto: "Evaluaciones que ayudan a reconocer avances y dificultades.", Icono: ChartLine, tono: "marino" },
  { titulo: "Material de apoyo", texto: "Recursos pedagógicos diseñados para complementar el entrenamiento.", Icono: Library, tono: "dorado" },
  { titulo: "Modalidades flexibles", texto: "Opciones presenciales y virtuales, según disponibilidad.", Icono: Laptop, tono: "marino" },
  { titulo: "Orientación académica", texto: "Acompañamiento en la construcción de objetivos y estrategias de preparación.", Icono: Compass, tono: "dorado" },
] as const;

/**
 * Collage de cuatro «pétalos» como el de la referencia: cada estudiante sobre un
 * fondo de marca, con la cabeza en la parte superior y el cuerpo recortado abajo.
 */
function CollageEstudiantes() {
  const piezas = [
    { src: collageEstudiantes[0], fondo: "from-marino-500 to-marino-700", forma: "rounded-[2rem_2rem_2rem_5.5rem]" },
    { src: collageEstudiantes[1], fondo: "from-dorado-200 to-dorado", forma: "rounded-[2rem_2rem_5.5rem_2rem]" },
    { src: collageEstudiantes[2], fondo: "from-dorado-200 to-dorado", forma: "rounded-[2rem_5.5rem_2rem_2rem]" },
    { src: collageEstudiantes[3], fondo: "from-marino-500 to-marino-700", forma: "rounded-[5.5rem_2rem_2rem_2rem]" },
  ];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[440px] p-4 sm:p-5">
      <div aria-hidden className="contorno-punteado absolute inset-0 rounded-[2.5rem]" />
      <div className="grid size-full grid-cols-2 gap-3 sm:gap-4">
        {piezas.map(({ src, fondo, forma }) => (
          <div key={src} className={cn("relative overflow-hidden bg-gradient-to-b shadow-suave", fondo, forma)}>
            <div aria-hidden className="trama-puntos absolute inset-0 opacity-25" />
            <div className="absolute inset-x-[4%] top-[9%] bottom-0">
              <Image
                src={src}
                alt=""
                fill
                quality={90}
                sizes="(min-width: 1024px) 200px, 45vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Beneficios() {
  return (
    <section id="beneficios" className="bg-white py-12 sm:py-16">
      <Contenedor className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <Revelar desde="izquierda">
          <CollageEstudiantes />
        </Revelar>
        <div>
          <Revelar>
            <EncabezadoSeccion
              alineacion="izquierda"
              titulo="Beneficios de prepararte con Preicfes Bertel"
              resaltado="Beneficios"
              descripcion="No vendemos horas de clase: acompañamos un proceso para que desarrolles competencias, entiendas tus dificultades y mejores tus estrategias."
            />
          </Revelar>
          <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {beneficios.map(({ titulo, texto, Icono, tono }, i) => (
              <li key={titulo}>
                <Revelar retraso={(i % 2) * 0.08} className="flex gap-4">
                  <span
                    className={cn(
                      "grid size-12 shrink-0 place-items-center rounded-full",
                      tono === "marino" ? "bg-marino text-dorado" : "bg-dorado text-marino",
                    )}
                  >
                    <Icono className="size-5.5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold">{titulo}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-texto-suave">{texto}</p>
                  </div>
                </Revelar>
              </li>
            ))}
          </ul>
        </div>
      </Contenedor>
    </section>
  );
}
