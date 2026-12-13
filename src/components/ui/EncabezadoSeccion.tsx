import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Antetítulo + título + descripción. Como en la referencia («Benefits From Our
 * Online Learning»), una palabra del título puede resaltarse en color de acento.
 */
export function EncabezadoSeccion({
  antetitulo,
  titulo,
  resaltado,
  descripcion,
  alineacion = "centro",
  tono = "claro",
  nivel = "h2",
  className,
}: {
  antetitulo?: string;
  titulo: string;
  /** Fragmento del título que se pinta en color de acento. Debe aparecer literalmente en `titulo`. */
  resaltado?: string;
  descripcion?: ReactNode;
  alineacion?: "centro" | "izquierda";
  /** «oscuro» cuando la sección tiene fondo azul. */
  tono?: "claro" | "oscuro";
  nivel?: "h1" | "h2";
  className?: string;
}) {
  const Titulo = nivel;
  const partes = resaltado && titulo.includes(resaltado) ? titulo.split(resaltado) : null;
  const oscuro = tono === "oscuro";

  return (
    <div className={cn("max-w-3xl", alineacion === "centro" ? "mx-auto text-center" : "text-left", className)}>
      {antetitulo && (
        <p
          className={cn(
            "mb-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-display text-xs font-semibold tracking-[0.12em] uppercase",
            oscuro ? "bg-white/10 text-dorado" : "bg-dorado-100 text-dorado-700",
          )}
        >
          <span aria-hidden className={cn("size-1.5 rounded-full", oscuro ? "bg-dorado" : "bg-dorado-600")} />
          {antetitulo}
        </p>
      )}
      <Titulo
        className={cn(
          "font-display font-bold leading-[1.15]",
          nivel === "h1" ? "text-4xl sm:text-5xl lg:text-[3.4rem]" : "text-3xl sm:text-4xl",
          oscuro && "text-white",
        )}
      >
        {partes ? (
          <>
            {partes[0]}
            <span className={oscuro ? "text-dorado" : "text-marino-600"}>{resaltado}</span>
            {partes.slice(1).join(resaltado)}
          </>
        ) : (
          titulo
        )}
      </Titulo>
      {descripcion && (
        <div className={cn("mt-4 text-base leading-relaxed sm:text-lg", oscuro ? "text-marino-100" : "text-texto-suave")}>
          {descripcion}
        </div>
      )}
    </div>
  );
}
