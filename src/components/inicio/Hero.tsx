import { ArrowRight, Award, Building2, ChartColumn, Check, ClipboardCheck } from "lucide-react";
import Image from "next/image";
import { BotonEnlace } from "@/components/ui/Boton";
import { Contenedor } from "@/components/ui/Contenedor";
import { IconoWhatsApp } from "@/components/ui/IconosMarca";
import { Revelar } from "@/components/ui/Movimiento";
import { entidad } from "@/config/sitio";
import { fotos } from "@/content/fotos";
import { rutaWhatsApp } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

/**
 * Composición del hero de la referencia: círculo de marca con contorno punteado y
 * la estudiante recortada encima. La mitad inferior se recorta al círculo; por
 * arriba la figura sobresale, como en el diseño original.
 */
function RetratoHero() {
  const foto = fotos.heroEstudiante;
  return (
    <div className="absolute inset-[11%]">
      <div aria-hidden className="absolute -inset-3 rounded-full border-[3px] border-dashed border-dorado/80 sm:-inset-4" />
      <div aria-hidden className="absolute inset-0 overflow-hidden rounded-full bg-gradient-to-br from-marino-500 via-marino-700 to-marino-950">
        <div className="trama-puntos absolute inset-0 opacity-30 invert" />
        <div className="absolute -right-[12%] -bottom-[12%] size-[62%] rounded-full bg-dorado/30 blur-2xl" />
      </div>
      {foto.src && (
        <div className="absolute inset-x-0 -top-[18%] bottom-0 overflow-hidden rounded-b-full">
          <Image
            src={foto.src}
            alt={foto.alt}
            fill
            priority
            quality={90}
            sizes="(min-width: 1024px) 420px, 78vw"
            className="object-contain object-bottom drop-shadow-[0_12px_24px_rgb(13_26_46/.35)]"
          />
        </div>
      )}
    </div>
  );
}

function TarjetaFlotante({
  icono,
  titulo,
  texto,
  className,
  tono = "blanco",
}: {
  icono: React.ReactNode;
  titulo: string;
  texto: string;
  className?: string;
  tono?: "blanco" | "dorado";
}) {
  return (
    <div
      className={cn(
        "absolute z-10 flex max-w-[48%] items-center gap-2 rounded-2xl p-2 shadow-flotante sm:max-w-[44%] sm:gap-3 sm:p-3",
        tono === "dorado" ? "bg-dorado text-marino" : "bg-white/95 backdrop-blur",
        className,
      )}
    >
      <span
        className={cn(
          "grid size-8 shrink-0 place-items-center rounded-xl sm:size-11",
          tono === "dorado" ? "bg-marino text-dorado" : "bg-marino-50 text-marino",
        )}
      >
        {icono}
      </span>
      <span className="min-w-0">
        <span className="block font-display text-[0.8rem] leading-tight font-bold text-marino sm:text-lg">{titulo}</span>
        <span className="block text-xs leading-tight font-medium text-texto sm:text-xs">{texto}</span>
      </span>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-fondo to-marino-50/70 pt-6 pb-12 sm:pt-10 lg:pb-16">
      <div aria-hidden className="absolute -top-24 -left-24 size-80 rounded-full bg-dorado-100/70 blur-3xl" />
      <div aria-hidden className="absolute top-1/3 -right-40 size-[28rem] rounded-full bg-marino-100 blur-3xl" />

      <Contenedor className="relative grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
        <Revelar>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-dorado/40 bg-white px-3.5 py-1.5 font-display text-xs font-semibold text-marino shadow-suave sm:text-sm">
            <span className="size-2 rounded-full bg-dorado" aria-hidden />
            Preparación Saber 11 · Preuniversitarios · Docentes
          </p>
          <h1 className="font-display text-[2.1rem] leading-[1.12] font-extrabold sm:text-5xl lg:text-[3.35rem]">
            <span className="text-marino-600">Preicfes Bertel:</span> prepárate hoy para las oportunidades de{" "}
            <span className="relative whitespace-nowrap">
              mañana.
              <svg aria-hidden viewBox="0 0 220 14" className="absolute -bottom-1.5 left-0 w-full text-dorado" preserveAspectRatio="none">
                <path d="M3 10c50-7 160-9 214-3" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-texto-suave sm:text-lg">
            Potenciamos tus habilidades, fortalecemos tus competencias y te acompañamos en el camino hacia tus objetivos
            académicos con una metodología respaldada por experiencia y resultados.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <BotonEnlace href="/servicios" tamano="lg" iconoFinal={<ArrowRight className="size-5" aria-hidden />}>
              Conoce nuestros programas
            </BotonEnlace>
            <a
              href={rutaWhatsApp("asesor")}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-14 items-center justify-center gap-3 rounded-full px-2 font-display font-semibold text-marino"
            >
              <span className="grid size-11 place-items-center rounded-full bg-whatsapp text-white shadow-[0_6px_16px_rgb(31_175_84/.3)] transition-transform group-hover:scale-105">
                <IconoWhatsApp className="size-6" />
              </span>
              <span className="underline decoration-dorado decoration-2 underline-offset-4">Habla con un asesor</span>
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-texto">
            {["Presencial y virtual", "Simulacros con seguimiento", "Sincelejo y la región"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check className="size-4 text-exito" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </Revelar>

        <Revelar desde="derecha" retraso={0.1}>
          <div className="relative mx-auto aspect-square w-full max-w-[540px]">
            <RetratoHero />
            <TarjetaFlotante
              className="top-[3%] left-0 animate-flotar"
              icono={<Award className="size-4 sm:size-6" aria-hidden />}
              titulo={`${entidad.director.aniosExperiencia} años`}
              texto="de experiencia educativa de nuestro director"
            />
            <TarjetaFlotante
              className="top-[26%] right-0 animate-flotar-lento [animation-delay:1.2s]"
              tono="dorado"
              icono={<Building2 className="size-4 sm:size-6" aria-hidden />}
              titulo={`${entidad.aniosTrayectoriaEmpresa} años`}
              texto="de trayectoria empresarial"
            />
            <TarjetaFlotante
              className="bottom-[16%] left-0 animate-flotar-lento [animation-delay:.6s]"
              icono={<ClipboardCheck className="size-4 sm:size-6" aria-hidden />}
              titulo="Saber 11"
              texto="Preparación por competencias"
            />
            <TarjetaFlotante
              className="right-[2%] bottom-0 animate-flotar [animation-delay:2s]"
              icono={<ChartColumn className="size-4 sm:size-6" aria-hidden />}
              titulo="Resultados"
              texto="históricos documentados"
            />
          </div>
        </Revelar>
      </Contenedor>
    </section>
  );
}
