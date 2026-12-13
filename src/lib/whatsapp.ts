import { contacto } from "@/config/sitio";

/**
 * Mensajes predefinidos por interés. Los cuatro primeros son textuales del
 * encargo del propietario; el resto sigue el mismo tono.
 */
export const mensajesWhatsApp = {
  general: "Hola, quiero recibir información sobre los programas de Preicfes Bertel.",
  inscripcion: "Hola, quiero inscribirme en Preicfes Bertel. ¿Me pueden indicar los programas disponibles y el proceso?",
  presaber:
    "Hola, me interesa conocer los programas Presaber de Preicfes Bertel. ¿Podrían brindarme información?",
  preuniversitario: "Hola, quiero recibir información sobre los cursos preuniversitarios.",
  instituciones:
    "Hola, represento una institución educativa y quisiera conocer sus servicios y propuestas institucionales.",
  docentes: "Hola, deseo conocer los programas de capacitación para docentes.",
  pruebasPeriodo:
    "Hola, represento una institución educativa y quisiera información sobre las pruebas por periodo.",
  material: "Hola, quisiera conocer el material didáctico de Preicfes Bertel.",
  semilleros: "Hola, quisiera saber si hay semilleros de formación disponibles y cómo funcionan.",
  padres: "Hola, soy padre/madre de familia y quiero información para mi hijo sobre la preparación Saber 11.",
  asesor: "Hola, quiero hablar con un asesor de Preicfes Bertel.",
} as const;

export type InteresWhatsApp = keyof typeof mensajesWhatsApp;

/** «573146655576» → «+57 314 665 5576» (formato de celular colombiano). */
export function numeroVisible(e164: string): string {
  const d = e164.replace(/\D/g, "");
  return d.length === 12 && d.startsWith("57") ? `+57 ${d.slice(2, 5)} ${d.slice(5, 8)} ${d.slice(8)}` : `+${d}`;
}

/** Solo dígitos, con indicativo de país, como exige la API de clic para chat. */
function normalizarNumero(numero: string): string {
  const digitos = numero.replace(/\D/g, "");
  if (digitos.length < 10) throw new Error(`Número de WhatsApp inválido: ${numero}`);
  return digitos;
}

/**
 * Enlace interno que redirige a WhatsApp con el número vigente configurado por
 * administración (src/app/whatsapp/[interes]/route.ts). Es el que usan los botones.
 */
export function rutaWhatsApp(interes: InteresWhatsApp = "general", linea: "principal" | "alterno" = "principal"): string {
  return linea === "alterno" ? `/whatsapp/${interes}?linea=alterno` : `/whatsapp/${interes}`;
}

export function esInteresWhatsApp(valor: string): valor is InteresWhatsApp {
  return Object.prototype.hasOwnProperty.call(mensajesWhatsApp, valor);
}

/**
 * Construye el enlace https://wa.me/<número>?text=<mensaje codificado>.
 * Por defecto usa la línea principal.
 */
export function enlaceWhatsApp(
  interes: InteresWhatsApp | { mensaje: string } = "general",
  numero: string = contacto.telefonos[0].e164,
): string {
  const mensaje = typeof interes === "string" ? mensajesWhatsApp[interes] : interes.mensaje;
  return `https://wa.me/${normalizarNumero(numero)}?text=${encodeURIComponent(mensaje)}`;
}
