import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

const variantes = {
  primario:
    "bg-dorado text-marino shadow-[0_6px_16px_rgb(232_177_48/.35)] hover:bg-dorado-600 hover:shadow-[0_8px_22px_rgb(232_177_48/.45)]",
  secundario: "bg-marino text-white shadow-suave hover:bg-marino-700",
  contorno: "border-2 border-marino/15 bg-white text-marino hover:border-marino/40 hover:bg-marino-50",
  claro: "bg-white text-marino shadow-suave hover:bg-dorado-50",
  "contorno-claro": "border-2 border-white/40 text-white hover:border-white hover:bg-white/10",
  fantasma: "text-marino hover:bg-marino-50",
  whatsapp: "bg-whatsapp text-white shadow-[0_6px_16px_rgb(31_175_84/.3)] hover:bg-whatsapp-700",
} as const;

const tamanos = {
  sm: "min-h-10 px-4 py-1.5 text-sm gap-1.5",
  md: "min-h-12 px-5 py-2 sm:px-6 text-[0.95rem] gap-2",
  lg: "min-h-14 px-5 py-2.5 sm:px-7 text-base gap-2.5",
} as const;

export type VarianteBoton = keyof typeof variantes;

interface Comunes {
  variante?: VarianteBoton;
  tamano?: keyof typeof tamanos;
  icono?: ReactNode;
  iconoFinal?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function clasesBoton({ variante = "primario", tamano = "md", className }: Omit<Comunes, "children">) {
  return cn(
    "inline-flex max-w-full items-center justify-center rounded-full text-center font-display leading-tight font-semibold sm:shrink-0 sm:whitespace-nowrap",
    "transition-[background-color,box-shadow,border-color,transform] duration-200 active:scale-[0.98]",
    "disabled:pointer-events-none disabled:opacity-60",
    variantes[variante],
    tamanos[tamano],
    className,
  );
}

type BotonEnlaceProps = Comunes & Omit<ComponentProps<typeof Link>, "className" | "children"> & { externo?: boolean };

/** Enlace con apariencia de botón. Los externos se abren en otra pestaña de forma segura. */
export function BotonEnlace({ variante, tamano, icono, iconoFinal, className, children, externo, ...props }: BotonEnlaceProps) {
  const clases = clasesBoton({ variante, tamano, className });
  if (externo) {
    return (
      <a href={String(props.href)} target="_blank" rel="noopener noreferrer" className={clases} aria-label={props["aria-label"]}>
        {icono}
        {children}
        {iconoFinal}
      </a>
    );
  }
  return (
    <Link {...props} className={clases}>
      {icono}
      {children}
      {iconoFinal}
    </Link>
  );
}

type BotonProps = Comunes & Omit<ComponentProps<"button">, "className" | "children">;

export function Boton({ variante, tamano, icono, iconoFinal, className, children, type = "button", ...props }: BotonProps) {
  return (
    <button type={type} {...props} className={clasesBoton({ variante, tamano, className })}>
      {icono}
      {children}
      {iconoFinal}
    </button>
  );
}
