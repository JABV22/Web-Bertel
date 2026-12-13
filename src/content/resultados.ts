/**
 * Resultados históricos documentados.
 *
 * Fuente única: portafolio fusionado (págs. 10–14 y 21–30). Cada valor está
 * transcrito tal como aparece; nada se recalcula ni se completa. Las
 * discrepancias se conservan y se marcan (ver docs/VALIDACION_DATOS.md).
 *
 * Tipos de dato — nunca deben mezclarse en un mismo gráfico:
 *  - "saber11-institucional": promedio de la institución completa en Saber 11.
 *  - "saber11-cohorte": resultados Saber 11 de los estudiantes preparados por Preicfes Bertel.
 *  - "simulacro-interno": simulacros propios; su escala NO es el puntaje oficial ICFES.
 */

export type TipoDato = "saber11-institucional" | "saber11-cohorte" | "simulacro-interno";

/** Cifra «X de N» con el porcentaje tal como lo consigna el documento. */
export interface CifraDocumentada {
  valor: number;
  denominador: number;
  /** Porcentaje escrito en el documento, o null si no lo indica. */
  porcentajeDocumento: number | null;
  /** Decimales con que el documento escribe el porcentaje. */
  decimalesDocumento?: number;
  /** Discrepancias distintas del porcentaje (p. ej. denominadores incoherentes). */
  observacion?: string;
  pendienteValidacion?: boolean;
}

/**
 * Un porcentaje documentado es coherente si coincide con el cálculo X/N
 * redondeado o truncado a la precisión con que el documento lo escribe.
 * Si no coincide, la interfaz muestra solo «X de N».
 */
export function porcentajeCoherente(c: CifraDocumentada): boolean {
  if (c.porcentajeDocumento === null) return false;
  const dec = c.decimalesDocumento ?? 0;
  const factor = 10 ** dec;
  const calculado = (c.valor / c.denominador) * 100 * factor;
  const doc = Math.round(c.porcentajeDocumento * factor);
  return doc === Math.round(calculado) || doc === Math.floor(calculado);
}

/** Una cifra marcada como pendiente no se publica en absoluto (ni su conteo) salvo que se active la bandera. */
export function cifraPublicable(c: CifraDocumentada, mostrarPendientes = false): boolean {
  return mostrarPendientes || !c.pendienteValidacion;
}

/** Decide si una cifra puede mostrarse con su porcentaje. */
export function porcentajePublicable(c: CifraDocumentada, mostrarPendientes = false): boolean {
  if (c.porcentajeDocumento === null) return false;
  if (mostrarPendientes) return true;
  return !c.pendienteValidacion && porcentajeCoherente(c);
}

/* ------------------------------------------------------------------ */
/* 2025 — consolidado institucional (pág. 21)                          */
/* ------------------------------------------------------------------ */

export interface FilaConsolidado2025 {
  institucion: string;
  municipio: string;
  estudiantes: number;
  /** Valor entre paréntesis: «estudiantes que sí terminaron el proceso completo». */
  terminaronProceso: number | null;
  mas400: number | null;
  entre350y399: number | null;
  entre300y349: number | null;
  entre280y299: number | null;
  entre250y279: number | null;
}

export const consolidado2025 = {
  id: "consolidado-2025",
  anio: 2025,
  tipo: "saber11-cohorte" as TipoDato,
  titulo: "Consolidado 2025 de estudiantes preparados por Preicfes Bertel",
  fuente: "Portafolio, pág. 21",
  notaParentesis: "Entre paréntesis: estudiantes que sí terminaron el proceso completo.",
  filas: [
    { institucion: "I.E. Ana María Arrieta", municipio: "San Andrés", estudiantes: 22, terminaronProceso: null, mas400: null, entre350y399: 8, entre300y349: 9, entre280y299: 4, entre250y279: 1 },
    { institucion: "I.E. Antonio Lenis", municipio: "Sincelejo", estudiantes: 89, terminaronProceso: null, mas400: 1, entre350y399: 12, entre300y349: 38, entre280y299: 16, entre250y279: 14 },
    { institucion: "I.E. San Juan del Chorrillo", municipio: "Chinú", estudiantes: 12, terminaronProceso: null, mas400: null, entre350y399: null, entre300y349: 2, entre280y299: 4, entre250y279: 4 },
    { institucion: "I.E. San Martín de Carbonero", municipio: "Chinú", estudiantes: 15, terminaronProceso: null, mas400: null, entre350y399: null, entre300y349: 1, entre280y299: 6, entre250y279: 7 },
    { institucion: "Liceo Sahagún", municipio: "Sahagún", estudiantes: 40, terminaronProceso: null, mas400: 1, entre350y399: 8, entre300y349: 27, entre280y299: 3, entre250y279: 1 },
    { institucion: "I.E. El Nacional", municipio: "Sahagún", estudiantes: 105, terminaronProceso: 75, mas400: null, entre350y399: 16, entre300y349: 43, entre280y299: 27, entre250y279: 14 },
    { institucion: "INSESAM", municipio: "San Marcos", estudiantes: 151, terminaronProceso: 81, mas400: null, entre350y399: 5, entre300y349: 24, entre280y299: 30, entre250y279: 44 },
    { institucion: "I.E. San Marquitos", municipio: "San Marcos", estudiantes: 35, terminaronProceso: 25, mas400: null, entre350y399: 1, entre300y349: 8, entre280y299: 6, entre250y279: 12 },
    { institucion: "I.E. Bajo Grande", municipio: "Bajo Grande", estudiantes: 25, terminaronProceso: null, mas400: null, entre350y399: null, entre300y349: 1, entre280y299: 7, entre250y279: 11 },
    { institucion: "I.E. 20 de Enero", municipio: "Sincelejo", estudiantes: 62, terminaronProceso: 45, mas400: null, entre350y399: 2, entre300y349: 16, entre280y299: 12, entre250y279: 12 },
    { institucion: "I.E. Simón Bolívar", municipio: "Sahagún", estudiantes: 30, terminaronProceso: 28, mas400: null, entre350y399: 2, entre300y349: 18, entre280y299: 6, entre250y279: 4 },
    { institucion: "I.E. Jean Piaget", municipio: "Chinú", estudiantes: 17, terminaronProceso: null, mas400: null, entre350y399: 5, entre300y349: 9, entre280y299: 2, entre250y279: 1 },
    { institucion: "Otros (poblaciones varias)", municipio: "Varios", estudiantes: 20, terminaronProceso: null, mas400: 2, entre350y399: 8, entre300y349: 8, entre280y299: 2, entre250y279: null },
  ] satisfies FilaConsolidado2025[],
  /** Totales por franja tal como los escribe el documento. */
  franjas: [
    { etiqueta: "Más de 400", clave: "mas400", cifra: { valor: 4, denominador: 623, porcentajeDocumento: 0.7, decimalesDocumento: 1 } },
    { etiqueta: "350 a 399", clave: "entre350y399", cifra: { valor: 67, denominador: 623, porcentajeDocumento: 11 } },
    { etiqueta: "300 a 349", clave: "entre300y349", cifra: { valor: 204, denominador: 623, porcentajeDocumento: 33 } },
    { etiqueta: "280 a 299", clave: "entre280y299", cifra: { valor: 125, denominador: 623, porcentajeDocumento: 20 } },
    {
      etiqueta: "250 a 279",
      clave: "entre250y279",
      cifra: {
        valor: 134,
        denominador: 623,
        porcentajeDocumento: 22,
        pendienteValidacion: true,
        observacion: "El documento indica 134, pero la suma de su propia columna da 125.",
      },
    },
  ] satisfies { etiqueta: string; clave: keyof FilaConsolidado2025; cifra: CifraDocumentada }[],
  indicadores: {
    total: 623,
    sobre300: { valor: 275, denominador: 623, porcentajeDocumento: 44.3, decimalesDocumento: 1 } as CifraDocumentada,
    sobre280: { valor: 400, denominador: 623, porcentajeDocumento: 64.42, decimalesDocumento: 2 } as CifraDocumentada,
    sobreMediaNacional: { valor: 534, denominador: 623, porcentajeDocumento: 85 } as CifraDocumentada,
  },
  /** El consolidado no indica el valor de la media nacional usada; el caso Antonio Lenis sí (258). */
  referenciaNacional: "media nacional indicada en el documento",
};

/* ------------------------------------------------------------------ */
/* 2025 — caso destacado I.E. Antonio Lenis (pág. 30)                  */
/* ------------------------------------------------------------------ */

export const antonioLenis2025 = {
  id: "antonio-lenis-2025",
  anio: 2025,
  tipo: "saber11-cohorte" as TipoDato,
  institucion: "I.E. Antonio Lenis",
  municipio: "Sincelejo",
  fuente: "Portafolio, pág. 30",
  promedioInstitucion: 285,
  grupo: {
    estudiantes: 89,
    promedio: 307,
    mas400: 1,
    sobre300: 51,
    sobre280: 67,
    sobreMediaNacional: { valor: 88, denominador: 89, porcentajeDocumento: 98 } as CifraDocumentada,
  },
  mediaNacional: 258,
  /**
   * El documento compara además con otros dos grupos de la misma institución,
   * identificados por el nombre de otras empresas. Esa comparación no se
   * publica: ver docs/VALIDACION_DATOS.md §4 (decisión pendiente del propietario).
   */
};

/* ------------------------------------------------------------------ */
/* 2025 — procesos institucionales con simulacros internos (págs. 22–29) */
/* ------------------------------------------------------------------ */

export interface Simulacro {
  numero: 1 | 2 | 3 | 4;
  matematicas: number;
  lectura: number;
  naturales: number;
  sociales: number;
  ingles: number;
  global: number;
}

export interface ProcesoInstitucional {
  id: string;
  institucion: string;
  municipio: string;
  anio: 2025;
  fuente: string;
  totalGrado11: number | null;
  inicioEntrenamiento: number;
  /** Evolución de la asistencia descrita en el documento. */
  asistencia: string;
  sesiones: string;
  simulacros: Simulacro[];
  /** Resultados Saber 11 del grupo, según el documento. */
  resultados: { etiqueta: string; cifra: CifraDocumentada }[];
  /** Aclaraciones publicables. */
  observaciones: string[];
  /** Discrepancias del documento: solo para docs/VALIDACION_DATOS.md, nunca en la interfaz. */
  notasInternas?: string[];
}

export const procesos2025: ProcesoInstitucional[] = [
  {
    id: "insesam-2025",
    institucion: "INSESAM",
    municipio: "San Marcos",
    anio: 2025,
    fuente: "Portafolio, págs. 22–23",
    totalGrado11: 282,
    inicioEntrenamiento: 151,
    asistencia:
      "Iniciaron 151 estudiantes (a partir de la tercera sesión); después de Semana Santa eran 126, en la semana intensiva 92 y, después de vacaciones y hasta finalizar, 81.",
    sesiones: "33 sesiones de clase, incluidas 4 jornadas de repaso entre semana.",
    simulacros: [
      { numero: 1, matematicas: 31.32, lectura: 50.47, naturales: 44.7, sociales: 36.23, ingles: 39.17, global: 222 },
      { numero: 2, matematicas: 30.57, lectura: 44.65, naturales: 35.67, sociales: 32.8, ingles: 36.47, global: 206.6 },
      { numero: 3, matematicas: 37.55, lectura: 50.15, naturales: 42.12, sociales: 39.42, ingles: 44.95, global: 246.95 },
      { numero: 4, matematicas: 39.85, lectura: 52.15, naturales: 44.16, sociales: 41.57, ingles: 48.21, global: 257.94 },
    ],
    resultados: [
      { etiqueta: "Por encima de 300 puntos", cifra: { valor: 29, denominador: 81, porcentajeDocumento: 36 } },
      { etiqueta: "Por encima de 280 puntos", cifra: { valor: 59, denominador: 81, porcentajeDocumento: 73 } },
      { etiqueta: "Por encima de la media nacional", cifra: { valor: 103, denominador: 126, porcentajeDocumento: 81 } },
    ],
    observaciones: [
      "Las dos primeras cifras usan como base los 81 estudiantes que cumplieron el 66,6 % del proceso; la tercera, 126 estudiantes.",
    ],
  },
  {
    id: "20-de-enero-2025",
    institucion: "I.E. 20 de Enero",
    municipio: "Sincelejo",
    anio: 2025,
    fuente: "Portafolio, págs. 24–25",
    totalGrado11: 66,
    inicioEntrenamiento: 62,
    asistencia:
      "Iniciaron 62 estudiantes desde la primera sesión; después de Semana Santa eran 52 y, después de vacaciones y hasta finalizar, 45.",
    sesiones: "26 sesiones, incluidas 4 jornadas de repaso entre semana.",
    simulacros: [
      { numero: 1, matematicas: 32.63, lectura: 41.58, naturales: 36.76, sociales: 49.41, ingles: 45.93, global: 226.96 },
      { numero: 2, matematicas: 43.63, lectura: 54.4, naturales: 48.59, sociales: 50.78, ingles: 56.44, global: 279.305 },
      { numero: 3, matematicas: 45.3, lectura: 56.3, naturales: 51.66, sociales: 51.5, ingles: 58.28, global: 286.104 },
      { numero: 4, matematicas: 46.1, lectura: 56.8, naturales: 52.3, sociales: 51.9, ingles: 59.4, global: 288.93 },
    ],
    resultados: [
      { etiqueta: "Por encima de 300 puntos", cifra: { valor: 18, denominador: 45, porcentajeDocumento: 40 } },
      {
        etiqueta: "Por encima de 280 puntos",
        cifra: { valor: 30, denominador: 52, porcentajeDocumento: 67, pendienteValidacion: true, observacion: "30 de 52 equivale a 57,7 %, no a 67 %." },
      },
      { etiqueta: "Por encima de la media nacional", cifra: { valor: 42, denominador: 52, porcentajeDocumento: 81 } },
    ],
    observaciones: ["6 de los 66 estudiantes de grado 11 no realizaron el curso."],
  },
  {
    id: "el-nacional-2025",
    institucion: "I.E. El Nacional",
    municipio: "Sahagún",
    anio: 2025,
    fuente: "Portafolio, págs. 26–27",
    totalGrado11: 191,
    inicioEntrenamiento: 105,
    asistencia:
      "Iniciaron 105 estudiantes (a partir de la tercera sesión); después de Semana Santa eran 96 y, después de vacaciones y hasta finalizar, entre 85 y 75.",
    sesiones: "Unas 32 sesiones, incluidas 4 jornadas de repaso entre semana.",
    simulacros: [
      { numero: 1, matematicas: 33.82, lectura: 59.05, naturales: 48.77, sociales: 49.94, ingles: 48.51, global: 264.125 },
      { numero: 2, matematicas: 45.44, lectura: 56.21, naturales: 52.14, sociales: 50.54, ingles: 62.18, global: 289.165 },
      { numero: 3, matematicas: 49.56, lectura: 57.89, naturales: 65.23, sociales: 54.55, ingles: 65.27, global: 309.485 },
      { numero: 4, matematicas: 51.82, lectura: 60.6, naturales: 54.89, sociales: 56.74, ingles: 66.2, global: 317.931 },
    ],
    resultados: [
      {
        etiqueta: "Por encima de 300 puntos",
        cifra: { valor: 57, denominador: 89, porcentajeDocumento: 65, pendienteValidacion: true, observacion: "57 de 89 equivale a 64,0 %. El consolidado de la pág. 21 registra 59 estudiantes de El Nacional por encima de 300." },
      },
      {
        etiqueta: "Por encima de 280 puntos",
        cifra: { valor: 78, denominador: 81, porcentajeDocumento: 88, pendienteValidacion: true, observacion: "78 de 81 equivale a 96,3 %; 88 % correspondería a una base de 89. Denominador por confirmar." },
      },
      { etiqueta: "Por encima de la media nacional", cifra: { valor: 96, denominador: 105, porcentajeDocumento: 91 } },
    ],
    observaciones: ["De 191 estudiantes de grado 11, 130 iniciaron algún curso Preicfes y 105 lo hicieron con Preicfes Bertel."],
    notasInternas: ["El consolidado (pág. 21) indica 75 estudiantes que terminaron el proceso; esta página indica 74."],
  },
  {
    id: "san-marquitos-2025",
    institucion: "I.E. San Marquitos",
    municipio: "San Marcos",
    anio: 2025,
    fuente: "Portafolio, págs. 28–29",
    totalGrado11: null,
    inicioEntrenamiento: 49,
    asistencia:
      "Iniciaron 49 estudiantes desde la primera sesión; después de Semana Santa eran 45 y, después de vacaciones y hasta finalizar, entre 35 y 30.",
    sesiones: "Un grupo durante todo el proceso.",
    simulacros: [
      { numero: 1, matematicas: 36.67, lectura: 50.2, naturales: 45.1, sociales: 33.65, ingles: 36.32, global: 219.95 },
      { numero: 2, matematicas: 37.89, lectura: 51.22, naturales: 47.1, sociales: 35.17, ingles: 38.16, global: 228.145 },
      { numero: 3, matematicas: 43.81, lectura: 53.62, naturales: 49.11, sociales: 41.46, ingles: 41.28, global: 245.121 },
      { numero: 4, matematicas: 47.85, lectura: 55.14, naturales: 49.96, sociales: 44.19, ingles: 44.33, global: 256.487 },
    ],
    resultados: [
      { etiqueta: "Por encima de 300 puntos", cifra: { valor: 9, denominador: 35, porcentajeDocumento: 26 } },
      { etiqueta: "Por encima de 280 puntos", cifra: { valor: 15, denominador: 35, porcentajeDocumento: 43 } },
      { etiqueta: "Por encima de la media nacional", cifra: { valor: 27, denominador: 45, porcentajeDocumento: 60 } },
    ],
    observaciones: [],
    notasInternas: [
      "El encabezado de la pág. 28 rotula «I.E. El Nacional = 83 estudiantes» y registra «89 estudiantes, 48 %» en las dos terceras partes del curso: datos por confirmar, no se publican.",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* 2020–2024 — promedios institucionales en Saber 11 (págs. 12–14)     */
/* ------------------------------------------------------------------ */

export interface SerieInstitucional {
  id: string;
  institucion: string;
  municipio: string | null;
  tipo: TipoDato;
  /** Encabezado de la columna de posición tal como aparece. */
  encabezadoPosicion: string;
  valores: {
    anio: number;
    promedio: number;
    posicion: number | null;
    /** Anotaciones entre paréntesis sin explicación en el documento, p. ej. «(249-N)». */
    anotacionPromedio?: string;
    anotacionPosicion?: string;
    posicionNacional?: number;
    anotacionPosicionNacional?: string;
  }[];
}

const serie = (
  id: string,
  institucion: string,
  municipio: string | null,
  encabezadoPosicion: string,
  promedios: number[],
  posiciones: (number | null)[],
): SerieInstitucional => ({
  id,
  institucion,
  municipio,
  tipo: "saber11-institucional",
  encabezadoPosicion,
  valores: promedios.map((promedio, i) => ({ anio: 2020 + i, promedio, posicion: posiciones[i] ?? null })),
});

export const historico2020a2024 = {
  fuente: "Portafolio, págs. 12–14",
  nota:
    "Promedio de la institución en Saber 11 por año, tal como lo registra el portafolio. Corresponde a toda la institución, no solo a los estudiantes preparados por Preicfes Bertel.",
  series: [
    {
      ...serie("el-nacional", "I.E. El Nacional", "Sahagún", "posic-local", [263, 268, 271, 274, 269], [57, 46, 49, 48, 83]),
      valores: [
        { anio: 2020, promedio: 263, anotacionPromedio: "(249-N)", posicion: 57, anotacionPosicion: "(89-N)" },
        { anio: 2021, promedio: 268, anotacionPromedio: "(243-N)", posicion: 46, anotacionPosicion: "(92-N)" },
        { anio: 2022, promedio: 271, anotacionPromedio: "(261-N)", posicion: 49, anotacionPosicion: "(61-N)" },
        { anio: 2023, promedio: 274, anotacionPromedio: "(273-N)", posicion: 48, anotacionPosicion: "(49-N)" },
        { anio: 2024, promedio: 269, anotacionPromedio: "(267-N)", posicion: 83, anotacionPosicion: "(96-N)" },
      ],
    },
    serie("las-llanadas", "Las Llanadas", null, "posic", [228, 237, 243, 258, 261], [191, 116, 127, 83, 114]),
    serie("chorrillos", "Chorrillos", null, "posic-local", [258, 227, 253, 252, 275], [67, 183, 92, 109, 61]),
    serie("flecha", "Flecha", null, "posic", [231, 244, 236, 242, 245], [170, 135, 167, 154, 172]),
    serie("san-francisco", "San Francisco", null, "posic", [243, 234, 257, 247, 269], [112, 127, 69, 129, 80]),
    serie("altahir", "Altahir", null, "posic", [313, 330, 331, 328, 333], [3, 2, 2, 3, 2]),
    serie("bosques-de-leon", "Bosques de León", null, "posic", [285, 306, 299, 297, 301], [11, 5, 11, 11, 12]),
    serie("antonio-lenis", "I.E. Antonio Lenis", "Sincelejo", "posic", [282, 273, 290, 294, 281], [14, 17, 12, 15, 25]),
    serie("liceo-sahagun", "Liceo Sahagún", "Sahagún", "posic", [323, 303, 315, 323, 325], [3, 14, 14, 10, 14]),
    serie("la-ye", "La Yé", "Sahagún (zona rural)", "posic", [263, 240, 235, 237, 240], [56, 103, 172, 184, 199]),
    {
      ...serie("insesam", "INSESAM", "San Marcos", "posic-dpto", [229, 239, 234, 245, 246], [95, 55, 78, 61, 69]),
      valores: [
        { anio: 2020, promedio: 229, anotacionPromedio: "(238-I)", posicion: 95, anotacionPosicion: "(61-I)", posicionNacional: 3813, anotacionPosicionNacional: "(3680-I)" },
        { anio: 2021, promedio: 239, anotacionPromedio: "(223-I)", posicion: 55, anotacionPosicion: "(93-I)", posicionNacional: 3351, anotacionPosicionNacional: "(5245-I)" },
        { anio: 2022, promedio: 234, anotacionPromedio: "(225-I)", posicion: 78, anotacionPosicion: "(109-I)", posicionNacional: 4588, anotacionPosicionNacional: "(5584-I)" },
        { anio: 2023, promedio: 245, anotacionPromedio: "(243-I)", posicion: 61, anotacionPosicion: "(63-I)", posicionNacional: 3666, anotacionPosicionNacional: "(3888-I)" },
        { anio: 2024, promedio: 246, anotacionPromedio: "(269-I)", posicion: 69, anotacionPosicion: "(33-I)", posicionNacional: 3578, anotacionPosicionNacional: "(3754-I)" },
      ],
    },
    serie("tierra-grata", "Tierra Grata", null, "posic", [253, 227, 233, 240, 250], [77, 178, 191, 164, 144]),
    serie("jfk", "JFK", null, "posic", [237, 219, 227, 237, 230], [67, 108, 101, 83, 110]),
  ] satisfies SerieInstitucional[],
};

/** Grupo particular de Preicfes Bertel en Sincelejo (pág. 13): cohorte propia. */
export const grupoParticularSincelejo = {
  id: "grupo-particular-sincelejo",
  tipo: "saber11-cohorte" as TipoDato,
  titulo: "Grupo particular Sincelejo",
  fuente: "Portafolio, pág. 13",
  valores: [
    { anio: 2020, promedio: 340, estudiantes: 19, maximo: 409 },
    { anio: 2021, promedio: 322, estudiantes: 28, maximo: 414 },
    { anio: 2022, promedio: 304, estudiantes: 25, maximo: 385 },
    { anio: 2023, promedio: 313, estudiantes: 10, maximo: 404 },
    { anio: 2024, promedio: 322, estudiantes: 28, maximo: 420 },
  ],
};

/* ------------------------------------------------------------------ */
/* Hitos narrativos (págs. 9–11)                                       */
/* ------------------------------------------------------------------ */

export interface Hito {
  id: string;
  anio: number | null;
  texto: string;
  fuente: string;
  /** Solo se publican los hitos con año, población y cifras coherentes. */
  publicable: boolean;
  motivoNoPublicable?: string;
}

export const hitos: Hito[] = [
  {
    id: "h-2020",
    anio: 2020,
    texto: "De 196 estudiantes que trabajaron con Preicfes Bertel, 43 obtuvieron puntaje Generación Excelencia y 66 puntaje Generación E.",
    fuente: "Portafolio, pág. 10",
    publicable: true,
  },
  {
    id: "h-2023",
    anio: 2023,
    texto: "De 1.400 estudiantes entrenados en total, 18 obtuvieron más de 400 puntos y 257 obtuvieron entre 300 y 400 puntos.",
    fuente: "Portafolio, pág. 11",
    publicable: true,
  },
  {
    id: "h-2024-nacional",
    anio: 2024,
    texto: "En la I.E. El Nacional de Sahagún, 72 de 150 estudiantes estuvieron por encima de 300 puntos.",
    fuente: "Portafolio, pág. 11",
    publicable: true,
  },
  {
    id: "h-2024-total",
    anio: 2024,
    texto: "De un total de 1.700 estudiantes entrenados, 18 obtuvieron más de 400 puntos.",
    fuente: "Portafolio, pág. 11",
    publicable: true,
  },
  { id: "h-2021-laye", anio: 2021, texto: "Corregimiento de La Yé, primero del Caribe y tercero a nivel nacional en pruebas Saber.", fuente: "Portafolio, pág. 10", publicable: false, motivoNoPublicable: "Ranking sin fuente oficial citada; la tabla de La Yé muestra la posición 103 en 2021 con otro ámbito." },
  { id: "h-2022", anio: 2022, texto: "I.E. El Nacional: 52 % de los estudiantes por encima de 300 puntos; 29 accedieron a universidades públicas.", fuente: "Portafolio, pág. 11", publicable: false, motivoNoPublicable: "Sin denominador." },
  { id: "h-2016-2020", anio: null, texto: "178 alumnos de 235 en universidades públicas (2016 y 2020); 199 con puntaje Ser Pilo Paga y Plan Excelencia.", fuente: "Portafolio, pág. 10", publicable: false, motivoNoPublicable: "El periodo es anterior a los 8 años de la empresa: debe aclararse si corresponde a la trayectoria del director." },
  { id: "h-nusefa", anio: null, texto: "I.E. NUSEFA del puesto 21 a la quinta casilla en Sincelejo.", fuente: "Portafolio, pág. 10", publicable: false, motivoNoPublicable: "Sin año." },
  { id: "h-preu-sahagun", anio: null, texto: "Preuniversitario en Sahagún: 23 de 27 alumnos ingresaron a universidades.", fuente: "Portafolio, pág. 9", publicable: false, motivoNoPublicable: "Sin año." },
  { id: "h-concurso", anio: null, texto: "24 % de los estudiantes del curso de concurso docente ubicados en carrera magisterial.", fuente: "Portafolio, pág. 10", publicable: false, motivoNoPublicable: "Sin año ni denominador; incluye comparación con otras empresas." },
];

/** Municipios con trabajo documentado y fechado (consolidado 2025). Útil para presencia regional. */
export const municipiosDocumentados2025 = ["Sincelejo", "Sahagún", "San Marcos", "Chinú", "San Andrés", "Bajo Grande"] as const;
