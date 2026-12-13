/**
 * Espacios fotográficos del sitio.
 *
 * Las imágenes de estudiantes (public/fotos/estudiantes) las entregó el propietario el
 * 2026-10-10: son retratos recortados con fondo transparente, de uso ilustrativo (no
 * representan a estudiantes reales de la empresa). Para cambiar una foto basta con
 * copiarla a /public/fotos y actualizar `src` aquí.
 *
 * Lista completa de activos pendientes: docs/ACTIVOS_PENDIENTES.md
 */

export interface EspacioFoto {
  src: string | null;
  alt: string;
  /** Qué foto se necesita, para el propietario. */
  necesita: string;
  /** Retrato recortado (PNG transparente): se muestra completo sobre un fondo de marca. */
  recorte?: boolean;
}

export const fotos = {
  heroEstudiante: {
    src: "/fotos/estudiantes/estudiante-celular.png",
    alt: "Estudiante con su celular y cuadernos",
    recorte: true,
    necesita: "Estudiante joven (retrato vertical, fondo limpio o recortable), con autorización de imagen.",
  },
  nosotrosClase: {
    src: null,
    alt: "Clase de preparación de Preicfes Bertel",
    necesita: "Fotografía real de una clase o jornada de preparación.",
  },
  director: {
    // Entregada por el propietario (2026-10-10). Recorte 4:5 (960×1200) centrado, sin cortar la silueta.
    src: "/fotos/director-juan-antonio-bertel.jpg",
    alt: "Juan Antonio Bertel Alba, director general",
    necesita: "Retrato del director general.",
  },
  docente: {
    src: null,
    alt: "Docente en una jornada de capacitación",
    necesita: "Docente en jornada de capacitación (vertical, para marco en arco).",
  },
  padres: {
    src: "/fotos/estudiantes/estudiante-birrete.png",
    alt: "Estudiante con birrete de grado",
    recorte: true,
    necesita: "Estudiante con su familia o acudiente.",
  },
  instituciones: {
    src: null,
    alt: "Jornada de trabajo en una institución educativa",
    necesita: "Jornada en una institución educativa aliada, con autorización.",
  },
} satisfies Record<string, EspacioFoto>;

/** Collage de la sección de beneficios (orden de la referencia: arriba izq., arriba der., abajo izq., abajo der.). */
export const collageEstudiantes = [
  "/fotos/estudiantes/estudiante-libro.png",
  "/fotos/estudiantes/estudiante-brazos-cruzados.png",
  "/fotos/estudiantes/estudiante-carpetas.png",
  "/fotos/estudiantes/estudiante-cuadernos.png",
] as const;
