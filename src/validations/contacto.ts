import { z } from "zod";
import { servicios } from "@/content/servicios";

export const tiposInteresado = [
  { valor: "estudiante", etiqueta: "Estudiante" },
  { valor: "padre", etiqueta: "Padre, madre o acudiente" },
  { valor: "docente", etiqueta: "Docente" },
  { valor: "institucion", etiqueta: "Institución educativa o secretaría" },
  { valor: "otro", etiqueta: "Otro" },
] as const;

export const programasInteres = [
  ...servicios.map((s) => ({ valor: s.slug, etiqueta: s.nombre })),
  { valor: "orientacion", etiqueta: "Aún no lo sé, quiero orientación" },
] as const;

/** Versión del texto de autorización de datos que acepta el usuario (se guarda con la solicitud). */
export const VERSION_AUTORIZACION_DATOS = "2026-10-borrador-1";

/** Celular colombiano: 10 dígitos que empiezan por 3, con o sin +57. Devuelve formato E.164 sin «+». */
export function normalizarCelular(valor: string): string | null {
  const digitos = valor.replace(/\D/g, "");
  const local = digitos.length === 12 && digitos.startsWith("57") ? digitos.slice(2) : digitos;
  return /^3\d{9}$/.test(local) ? `57${local}` : null;
}

const texto = (min: number, max: number, mensajeMin: string) =>
  z
    .string()
    .trim()
    .min(min, mensajeMin)
    .max(max, `Máximo ${max} caracteres.`)
    .refine((v) => !/[<>]/.test(v), "No uses los caracteres < o >.");

/** Esquema compartido: se valida en el navegador (experiencia) y otra vez en el servidor (integridad). */
export const esquemaContacto = z.object({
  nombre: texto(2, 100, "Escribe tu nombre."),
  whatsapp: z
    .string()
    .trim()
    .refine((v) => normalizarCelular(v) !== null, "Escribe un celular colombiano válido (10 dígitos, empieza por 3)."),
  correo: z.union([z.literal(""), z.string().trim().email("Escribe un correo válido.").max(160)]),
  tipoInteresado: z.enum(tiposInteresado.map((t) => t.valor) as [string, ...string[]], {
    errorMap: () => ({ message: "Elige una opción." }),
  }),
  programa: z.enum(programasInteres.map((p) => p.valor) as [string, ...string[]], {
    errorMap: () => ({ message: "Elige un programa." }),
  }),
  mensaje: z.string().trim().max(1000, "Máximo 1000 caracteres.").refine((v) => !/[<>]/.test(v), "No uses los caracteres < o >."),
  aceptaDatos: z.literal(true, { errorMap: () => ({ message: "Debes autorizar el tratamiento de tus datos para continuar." }) }),
  // Antispam: campo trampa invisible y marca de tiempo de carga del formulario.
  sitioWeb: z.string().max(0),
  cargadoEn: z.number().int().positive(),
});

export type DatosContacto = z.infer<typeof esquemaContacto>;
