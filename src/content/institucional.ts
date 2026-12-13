/**
 * Textos institucionales.
 *
 * Fuente: PORTAFOLIO_FUSIONADO_PREICFES_BERTEL_TABLAS_Y_GRAFICOS_UNIFORMES.docx
 * (transcripción en docs/fuentes/PORTAFOLIO.md, con número de página).
 *
 * Misión, visión y política de calidad son TEXTUALES. Solo se corrigieron dos
 * erratas ortográficas evidentes, registradas en docs/VALIDACION_DATOS.md §3:
 * «DISCILPLINA» → «DISCIPLINA» y «hacía» → «hacia».
 */

/** Pág. 2 — textual. */
export const mision =
  "INTEGRAL DE ASESORIAS Y SERVICIOS JABA S.A.S enmarcado en apoyar a las instituciones educativas a través de un enfoque investigativo y formativo que suministra herramientas pedagógicas de calidad para formar integralmente jóvenes competentes y críticos frente a la vida. Fortalecida desde el desarrollo de sus competencias optimizando los procesos e impulsando el desarrollo eficiente de nuestro talento humano.";

/** Pág. 3 — textual (dos párrafos). Incluye lectura, matemáticas, razonamiento lógico y segundo idioma. */
export const vision = [
  "Ser una empresa facilitadora de los aprendizajes significativos, detectar y desarrollar las competencias de todas aquellas comunidades educativas que trabajen de la mano con nuestros docentes de alta calidad y especialistas en sistemas de evaluación, los cuales tienen bases estructuradas y cimentadas en fundamentos pedagógicos que desarrollan plenamente el competir y ganar en cada uno de nuestros estudiantes, esto permitirá una formación sustentable, productiva y competitiva de nuestros educandos.",
  "Concebimos la educación como un proceso activo, dinámico y con sentido de liderazgo, en búsqueda de la excelencia. Estamos encaminados a que en el año 2025 la empresa INTEGRAL DE ASESORIAS Y SERVICIOS JABA S.A.S será referente absoluto de cómo se debe y puede tener excelentes resultados en cualquier tipo de prueba para lograr de forma efectiva y eficiente un cupo en la educación superior de nuestro país, nuestra empresa será líder y referente regional para todos nuestros clientes por su RESPONSABILIDAD, DISCIPLINA y por su propuesta propia, educativa e innovadora, que utilice las nuevas técnicas de aprendizaje, medios de comunicación y cultura potencializada hacia la lectura, las matemáticas, el razonamiento lógico y la utilización de un segundo idioma.",
] as const;

/** Pág. 3 — textual. */
export const politicaCalidad =
  "INTEGRAL DE ASESORIAS Y SERVICIOS JABA S.A.S tiene como política de trabajo mantener a nuestros estudiantes actualizados y parametrizados con respecto a los lineamientos del ministerio enfocados hacia la evaluación de pruebas saber para lograr con ellos y para ellos mejores resultados en todas las áreas que evalúan dichas pruebas.";

/**
 * Filosofía educativa: tercera tarjeta pedida por el propietario. Es texto
 * de presentación redactado a partir del portafolio (págs. 6–8), no una cita.
 */
export const filosofiaEducativa =
  "Prepararse no es memorizar respuestas. Trabajamos para que cada estudiante comprenda lo que lee, razone, resuelva problemas, administre su tiempo y gane autonomía y disciplina. Por eso nuestra propuesta forma al estudiante para la prueba y también para la vida.";

/** Pág. 2 — presentación de la empresa (paráfrasis fiel, sin cifras añadidas). */
export const presentacionEmpresa =
  "Desde hace 8 años trabajamos en pro del mejoramiento de la calidad educativa de municipios de Colombia e instituciones educativas, en la preparación de pruebas Saber a través de un proceso de seguimiento y disciplina que genere impacto y lleve consigo la excelencia académica.";

/** Pág. 2 — textual. */
export const perfilDirector =
  "El Director General cuenta con 19 años de experiencia en educación y preparación de estudiantes para las pruebas ICFES. Su trayectoria incluye docencia en colegios, docencia universitaria, docencia particular, trabajo independiente y dirección de su propia empresa educativa.";

/**
 * Ámbitos de experiencia (pedidos por el propietario y respaldados por las
 * págs. 2, 7 y 9). Sin fechas, cargos ni instituciones concretas: el portafolio
 * no las detalla y no se inventan.
 */
export const ambitosExperiencia = [
  { titulo: "Colegios", texto: "Docencia en instituciones educativas de básica y media.", icono: "School" },
  { titulo: "Universidades", texto: "Docencia universitaria.", icono: "Landmark" },
  { titulo: "Formación particular", texto: "Docencia particular y trabajo independiente con estudiantes.", icono: "UserCheck" },
  { titulo: "Cursos Preicfes", texto: "Preparación de estudiantes para las pruebas Saber 11.", icono: "ClipboardCheck" },
  { titulo: "Cursos preuniversitarios", texto: "Entrenamiento para exámenes de admisión a universidades.", icono: "GraduationCap" },
  { titulo: "Capacitación docente", texto: "Formación de docentes y preparación para concursos docentes.", icono: "Presentation" },
  { titulo: "Instituciones y municipios", texto: "Trabajo con instituciones educativas y municipios de la región.", icono: "Building2" },
] as const;

/** Pág. 6 — los cuatro aspectos del trabajo integral, textuales. */
export const modeloIntegral = [
  { titulo: "Dimensión humana", icono: "HeartHandshake" },
  { titulo: "Visión de emprendimiento", icono: "Rocket" },
  { titulo: "Desarrollo de habilidades académicas", icono: "Brain" },
  { titulo: "Visión a futuro", icono: "Compass" },
] as const;

export const introModeloIntegral =
  "Nuestra propuesta va enmarcada a un trabajo integral donde se resaltan 4 aspectos fundamentales que potencializan al estudiante en las competencias necesarias para enfrentar la prueba establecida por el ICFES; no tan solo con eso: preparamos al estudiante para la vida.";

/** Pág. 7 — componentes del ISCE, textuales. */
export const componentesIsce = [
  {
    titulo: "Progreso",
    texto:
      "Un instrumento asertivo de ejecución que permite aplicar en las actividades propuestas un programa de mejoramiento continuo a través de evidencias recopiladas acorde con el año escolar.",
  },
  {
    titulo: "Desempeño",
    texto:
      "Se brinda al estudiante las evaluaciones necesarias acorde a lo que debe saber el estudiante, generando estrategias para potencializar los resultados en todo el grupo.",
  },
  {
    titulo: "Eficiencia",
    texto:
      "Evidenciamos indicadores positivos de mejoramiento para aumentar el porcentaje de aprobación y aprendizaje de la institución a través de criterios, parámetros y contenidos de las evaluaciones aplicadas al estudiantado.",
  },
  {
    titulo: "Ambiente escolar",
    texto:
      "Nuestro material de trabajo brinda los contenidos y competencias necesarias que le permiten al maestro enriquecer las prácticas pedagógicas, fortaleciendo los modelos de enseñanza. Al estudiante le sirve para aprehender a aprender la construcción de sus conocimientos, no solo en el saber y saber hacer, sino también en el saber ser y saber convivir.",
  },
] as const;

/** Págs. 8–9 — elementos de la capacitación (metodología formativa). */
export const elementosMetodologia = [
  {
    titulo: "Clases con docentes especializados",
    texto:
      "Docentes con experiencia y conocimiento sobre el comportamiento y la forma de las preguntas tipo Saber, que emplean una dinámica y didáctica adecuadas para que el estudiante asimile la información con confianza y seguridad, con una buena administración del tiempo.",
    icono: "Presentation",
  },
  {
    titulo: "Cuadernillo y talleres guía integrados",
    texto:
      "Contenidos actualizados con la alineación de la prueba Saber, que ayudan a relacionar el razonamiento deductivo y el inductivo, la inferencia, la probabilidad, la formulación y el uso adecuado de conceptos matemáticos.",
    icono: "NotebookPen",
  },
  {
    titulo: "Aprendizaje por competencias",
    texto:
      "Como la prueba Saber está diseñada por competencias, la enseñanza busca desarrollar la capacidad de resolver problemas, razonar y comunicar matemática y científicamente, favoreciendo la formulación de conjeturas, su discusión y su argumentación.",
    icono: "Target",
  },
  {
    titulo: "Asesoramiento",
    texto:
      "Un proceso de aprendizaje programado y activo, ajustado también al tipo de examen escrito u oral, con asesoramiento referenciado y en equipo con alumnos y profesores de las instituciones.",
    icono: "Users",
  },
  {
    titulo: "Elementos de estudio",
    texto:
      "Libro guía diseñado de forma exacta, concreta y precisa, acompañado en clases presenciales de la presentación en video beam.",
    icono: "BookOpen",
  },
] as const;
