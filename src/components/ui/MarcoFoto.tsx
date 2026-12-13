import Image from "next/image";
import { Camera } from "lucide-react";
import type { ReactNode } from "react";
import { publicacion } from "@/config/sitio";
import type { EspacioFoto } from "@/content/fotos";
import { cn } from "@/lib/utils";

const formas = {
  circulo: "rounded-full",
  arco: "rounded-t-[999px] rounded-b-[2rem]",
  redondeado: "rounded-[2rem]",
} as const;

/**
 * Marco fotográfico con el lenguaje de la referencia (contorno punteado,
 * formas redondeadas). Si no hay foto autorizada muestra una composición de
 * marca —nunca una persona ficticia— y, fuera de producción, un rótulo que
 * indica qué fotografía falta.
 */
export function MarcoFoto({
  foto,
  forma = "redondeado",
  className,
  contorno = true,
  sustituto,
  prioridad,
  tamanos = "(min-width: 1024px) 40vw, 90vw",
  posicion = "center",
}: {
  foto: EspacioFoto;
  forma?: keyof typeof formas;
  className?: string;
  contorno?: boolean;
  /** Composición a mostrar mientras no hay foto. */
  sustituto: ReactNode;
  prioridad?: boolean;
  tamanos?: string;
  /** object-position de la foto (encuadre). */
  posicion?: string;
}) {
  return (
    <figure className={cn("relative", className)}>
      {contorno && (
        <div
          aria-hidden
          className={cn("absolute -inset-3 border-[3px] border-dashed border-dorado/70 sm:-inset-4", formas[forma])}
        />
      )}
      <div className={cn("relative size-full overflow-hidden", formas[forma])}>
        {foto.src && foto.recorte ? (
          // Retrato con fondo transparente: persona completa, anclada abajo, sobre fondo de marca.
          <div className="relative size-full bg-gradient-to-b from-marino-100 via-marino-200 to-marino-500">
            <div aria-hidden className="trama-puntos absolute inset-0 opacity-60" />
            <Image
              src={foto.src}
              alt={foto.alt}
              fill
              priority={prioridad}
              sizes={tamanos}
              quality={90}
              className="object-contain object-bottom pt-[8%] drop-shadow-[0_10px_20px_rgb(13_26_46/.25)]"
            />
          </div>
        ) : foto.src ? (
          <Image src={foto.src} alt={foto.alt} fill priority={prioridad} sizes={tamanos} quality={90} className="object-cover" style={{ objectPosition: posicion }} />
        ) : (
          sustituto
        )}
      </div>
      {!foto.src && publicacion.rotularFotosPendientes && (
        <figcaption className="absolute -bottom-3 left-1/2 z-10 flex max-w-[90%] -translate-x-1/2 items-center gap-1.5 rounded-full border border-dashed border-marino/30 bg-white/95 px-3 py-1 text-[11px] font-semibold text-texto-suave shadow-suave">
          <Camera className="size-3.5 shrink-0" aria-hidden />
          <span className="truncate">Foto pendiente: {foto.alt.toLowerCase()}</span>
        </figcaption>
      )}
    </figure>
  );
}
