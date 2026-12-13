import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Combina clases condicionales y resuelve conflictos de Tailwind. */
export function cn(...entradas: ClassValue[]) {
  return twMerge(clsx(entradas));
}

const formatoEntero = new Intl.NumberFormat("es-CO");

export function formatearNumero(valor: number, decimales = 0): string {
  if (decimales === 0) return formatoEntero.format(valor);
  return new Intl.NumberFormat("es-CO", {
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  }).format(valor);
}
