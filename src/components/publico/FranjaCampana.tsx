import { ArrowRight, Megaphone } from "lucide-react";
import { campanaVigente, obtenerContenidoSitio } from "@/services/contenidoPublico";

/**
 * Campaña temporal administrable (encargo §19). Solo aparece si administración
 * la activó y está dentro de sus fechas: nunca se inventan cupos ni plazos.
 */
export async function FranjaCampana() {
  const campana = campanaVigente((await obtenerContenidoSitio()).campana);
  if (!campana) return null;
  const contenido = (
    <>
      <Megaphone className="size-4 shrink-0" aria-hidden />
      <span>
        <strong className="font-display">{campana.titulo}</strong>
        {campana.texto && <span className="hidden sm:inline"> · {campana.texto}</span>}
      </span>
      {campana.enlace && <ArrowRight className="size-4 shrink-0" aria-hidden />}
    </>
  );
  const clase = "flex items-center justify-center gap-2 px-4 py-2.5 text-center text-sm text-marino";
  return (
    <aside aria-label="Anuncio" className="bg-dorado">
      {campana.enlace ? (
        <a href={campana.enlace} className={`${clase} hover:underline`}>
          {contenido}
        </a>
      ) : (
        <p className={clase}>{contenido}</p>
      )}
    </aside>
  );
}
