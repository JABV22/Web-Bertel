import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Ancho máximo y márgenes laterales comunes (16 px en móvil). */
export function Contenedor({
  children,
  className,
  como: Componente = "div",
}: {
  children: ReactNode;
  className?: string;
  como?: ElementType;
}) {
  return <Componente className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>{children}</Componente>;
}
