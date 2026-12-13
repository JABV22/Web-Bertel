import { publicacion } from "@/config/sitio";
import { porcentajePublicable, type CifraDocumentada } from "@/content/resultados";
import { formatearNumero } from "@/lib/utils";

/** Porcentaje del documento, solo si es publicable. Nunca se recalcula. */
export function porcentajeVisible(c: CifraDocumentada): string | null {
  if (!porcentajePublicable(c, publicacion.mostrarPorcentajesPendientes) || c.porcentajeDocumento === null) return null;
  return `${formatearNumero(c.porcentajeDocumento, c.decimalesDocumento ?? 0)} %`;
}

/** «X de N» con el denominador siempre visible, y el porcentaje documentado cuando procede. */
export function TextoCifra({ cifra }: { cifra: CifraDocumentada }) {
  const pct = porcentajeVisible(cifra);
  return (
    <>
      {formatearNumero(cifra.valor)} de {formatearNumero(cifra.denominador)}
      {pct && <> ({pct})</>}
    </>
  );
}
