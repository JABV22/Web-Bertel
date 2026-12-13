import "server-only";
import { contacto, redes as redesCodigo } from "@/config/sitio";

/**
 * Contenido del sitio público.
 *
 * En el diseño original este contenido se leía de tablas administrables
 * (site_content_blocks, institutional_metrics, testimonials). Esas tablas NO
 * existen en el Supabase de producción, que solo contiene el esquema de la
 * plataforma de simulacros. Para no tocar esa base de datos, el sitio público
 * usa los valores definidos en el código (src/config/sitio.ts y src/content/*).
 *
 * Ventaja adicional: las páginas públicas son estáticas y no hacen ninguna
 * consulta a la base de datos al cargarse.
 *
 * Para cambiar números de WhatsApp, redes o una campaña, edita este archivo o
 * src/config/sitio.ts y publica de nuevo.
 */

export interface Campana {
  activa: boolean;
  titulo: string;
  texto: string;
  enlace: string | null;
  desde: string | null;
  hasta: string | null;
}

export interface DatosPrograma {
  visible: boolean;
  fechas: string | null;
  horarios: string | null;
  modalidades: string | null;
}

export interface ContenidoSitio {
  redes: { facebook: string | null; instagram: string | null };
  whatsapp: { principal: string; alterno: string };
  campana: Campana | null;
  programas: Record<string, DatosPrograma>;
  cifras: { id: string; anio: number; etiqueta: string; valor: string; descripcion: string | null; fuente: string | null }[];
  testimonios: { id: string; nombre: string; texto: string; anio: number | null }[];
}

const contenido: ContenidoSitio = {
  redes: redesCodigo,
  whatsapp: { principal: contacto.telefonos[0].e164, alterno: contacto.telefonos[1].e164 },
  /** Para activar una franja de anuncio, reemplaza `null` por un objeto Campana. */
  campana: null,
  programas: {},
  cifras: [],
  /** Solo testimonios con autorización expresa de la persona. */
  testimonios: [],
};

export async function obtenerContenidoSitio(): Promise<ContenidoSitio> {
  return contenido;
}

/** Campaña visible hoy: solo si está activa y dentro de sus fechas. */
export function campanaVigente(c: Campana | null, ahora = new Date()): Campana | null {
  if (!c?.activa || !c.titulo) return null;
  const hoy = ahora.toISOString().slice(0, 10);
  if (c.desde && hoy < c.desde) return null;
  if (c.hasta && hoy > c.hasta) return null;
  return c;
}
