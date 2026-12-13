import type { InteresWhatsApp } from "@/lib/whatsapp";

/**
 * Catálogo de servicios.
 *
 * Fuente principal: portafolio (págs. 1, 7–9, 15–19). Las listas de
 * competencias y beneficios que el propietario detalló en su encargo también se
 * incorporan. No hay precios, horarios, cupos ni fechas: no fueron
 * suministrados y se informan por WhatsApp.
 */

export type NombreIcono =
  | "GraduationCap" | "School" | "Presentation" | "ClipboardCheck" | "BookOpen" | "Sprout"
  | "Brain" | "Target" | "Users" | "Timer" | "Calculator" | "BookMarked" | "Microscope"
  | "Landmark" | "Languages" | "Scale" | "Lightbulb" | "ListChecks" | "ChartColumn"
  | "NotebookPen" | "Library" | "HeartHandshake" | "Compass" | "Rocket" | "UserCheck"
  | "Building2" | "Laptop" | "MonitorPlay" | "Puzzle" | "Search" | "TrendingUp" | "FileText"
  | "ShieldCheck" | "Award" | "Layers" | "Hourglass" | "PenLine" | "MessageCircle";

export interface Seccion {
  titulo: string;
  items: string[];
}

export interface PreguntaFrecuente {
  pregunta: string;
  respuesta: string;
}

export interface Servicio {
  slug: string;
  nombre: string;
  /** Texto corto para chips y migas de pan. */
  etiqueta: string;
  icono: NombreIcono;
  /** Paleta de la tarjeta: alterna azul y dorado como la referencia. */
  tono: "marino" | "dorado" | "azul";
  /** Imagen del servicio en proporción 4:3: el original intacto con el fondo ampliado alrededor. */
  foto?: { src: string; ancho: number; alto: number; alt: string };
  resumen: string;
  publico: string[];
  beneficiosClave: string[];
  interesWhatsApp: InteresWhatsApp;
  modalidadesDisponibles: ("Presencial" | "Virtual")[];
  /** Aviso de disponibilidad visible en tarjeta y página. */
  disponibilidad?: string;
  pagina: {
    titular: string;
    subtitulo: string;
    problema: { titulo: string; texto: string; situaciones: string[] };
    objetivo: string;
    competencias: Seccion[];
    metodologia: { intro: string; pasos: { titulo: string; texto: string }[] };
    beneficios: string[];
    modalidades?: { nombre: "Presencial" | "Virtual"; puntos: string[] }[];
    /** Líneas diferenciadas dentro del mismo servicio (p. ej. capacitación docente). */
    lineas?: { titulo: string; descripcion: string; items: string[]; para: string }[];
    materiales?: string[];
    /** Identificadores de content/resultados.ts que respaldan el servicio. */
    resultadosRelacionados: string[];
    preguntas: PreguntaFrecuente[];
    fuente: string;
  };
}

const preguntaGarantia: PreguntaFrecuente = {
  pregunta: "¿Garantizan un puntaje o la admisión a una universidad?",
  respuesta:
    "No. Ningún programa responsable puede garantizar un puntaje específico ni un cupo universitario: el resultado depende del estudiante, de su constancia y de cada prueba. Lo que ofrecemos es una preparación estructurada que ayuda a desarrollar competencias, entender las dificultades y mejorar las estrategias para presentar el examen.",
};

const preguntaCostos: PreguntaFrecuente = {
  pregunta: "¿Cuánto cuesta y cuáles son los horarios?",
  respuesta:
    "Los valores, horarios y fechas dependen del programa, la modalidad y el grupo. Un asesor te los informa directamente por WhatsApp para que recibas información actualizada.",
};

export const servicios: Servicio[] = [
  {
    slug: "presaber",
    nombre: "Curso Presaber / Preicfes",
    etiqueta: "Grados 9°, 10° y 11°",
    icono: "ClipboardCheck",
    tono: "marino",
    foto: { src: "/fotos/servicios/presaber.jpg", ancho: 856, alto: 642, alt: "Hoja de respuestas de una prueba tipo Saber" },
    resumen:
      "Preparación por competencias para la prueba Saber 11: las áreas evaluadas, la interpretación de preguntas, el manejo del tiempo y simulacros con seguimiento.",
    publico: ["Estudiantes de 9°, 10° y 11°", "Padres de familia", "Instituciones educativas"],
    beneficiosClave: ["Todas las áreas de Saber 11", "Simulacros y seguimiento", "Presencial y virtual"],
    interesWhatsApp: "presaber",
    modalidadesDisponibles: ["Presencial", "Virtual"],
    pagina: {
      titular: "Curso Presaber: prepárate para Saber 11 con método y acompañamiento",
      subtitulo:
        "Una preparación estructurada para que llegues a la prueba entendiendo cómo se pregunta, qué se evalúa y cómo administrar tu tiempo.",
      problema: {
        titulo: "Saber 11 no se aprueba memorizando",
        texto:
          "La prueba está diseñada por competencias: evalúa cómo lees, razonas y resuelves problemas bajo un tiempo limitado. Muchos estudiantes conocen los temas, pero no han entrenado la forma en que se formulan las preguntas.",
        situaciones: [
          "Quieres alcanzar un buen puntaje para acceder a la educación superior.",
          "Ya presentaste la prueba y quieres mejorar tu resultado.",
          "Sientes que el tiempo no te alcanza o que te cuesta interpretar los enunciados.",
          "Tu familia quiere darte una preparación con seguimiento y propósito.",
        ],
      },
      objetivo:
        "Desarrollar en el estudiante las habilidades y competencias que evalúa la prueba Saber 11, con metodologías de aprendizaje apropiadas, entrenamiento constante y seguimiento de su progreso, para que afronte la prueba de la mejor forma posible.",
      competencias: [
        {
          titulo: "Áreas evaluadas",
          items: [
            "Lectura Crítica",
            "Matemáticas",
            "Razonamiento Cuantitativo",
            "Razonamiento Lógico",
            "Ciencias Naturales",
            "Ciencias Sociales",
            "Competencias Ciudadanas",
            "Inglés",
          ],
        },
        {
          titulo: "Habilidades para presentar la prueba",
          items: [
            "Técnicas de interpretación de preguntas",
            "Administración del tiempo",
            "Resolución de problemas",
            "Comprensión lectora",
            "Simulacros y seguimiento académico",
          ],
        },
      ],
      metodologia: {
        intro:
          "Trabajamos con un modelo integral que potencia al estudiante en las competencias necesarias para enfrentar la prueba y lo prepara también para la vida, a partir de cuatro dimensiones.",
        pasos: [
          { titulo: "Dimensión humana", texto: "Disciplina, confianza y compromiso con el propio proceso de aprendizaje." },
          { titulo: "Visión de emprendimiento", texto: "Iniciativa y responsabilidad para trazar y perseguir metas propias." },
          { titulo: "Desarrollo de habilidades académicas", texto: "Competencias de lectura, razonamiento, ciencias, ciudadanía e inglés." },
          { titulo: "Visión a futuro", texto: "Orientación para elegir carrera y universidad con objetivos claros." },
        ],
      },
      beneficios: [
        "Clases con docentes con experiencia en el comportamiento y la forma de las preguntas tipo Saber.",
        "Cuadernillo y talleres guía integrados, actualizados con la alineación de la prueba.",
        "Simulacros con calificación y análisis de fortalezas y debilidades.",
        "Estrategias de administración del tiempo durante la prueba.",
        "Acompañamiento para que el estudiante comprenda sus errores, no solo los cuente.",
      ],
      modalidades: [
        {
          nombre: "Virtual",
          puntos: [
            "Formación en tiempo real cuando el programa lo contempla.",
            "Interacción directa entre docente y estudiante.",
            "Participación activa: la cámara encendida es una exigencia del curso, para que el profesor pueda ver al estudiante y ambos interactúen mejor.",
            "Uso responsable de las herramientas digitales.",
            "Acompañamiento y seguimiento del proceso.",
          ],
        },
        {
          nombre: "Presencial",
          puntos: [
            "Interacción directa en el aula.",
            "Clases orientadas por docentes especializados.",
            "Material pedagógico: libro guía y presentación en video beam.",
            "Resolución guiada de ejercicios.",
            "Estrategias de entrenamiento académico.",
          ],
        },
      ],
      materiales: [
        "Cuadernillo y talleres guía integrados",
        "Libro guía del curso",
        "Cartillas-simulacro con calificación y análisis estadístico",
        "Talleres de razonamiento lógico y verbal",
      ],
      resultadosRelacionados: ["consolidado-2025", "antonio-lenis-2025"],
      preguntas: [
        preguntaGarantia,
        {
          pregunta: "¿El curso es presencial o virtual?",
          respuesta:
            "Ofrecemos ambas modalidades, según el programa y la disponibilidad de grupos. Un asesor te confirma qué opción está abierta para ti.",
        },
        {
          pregunta: "¿Qué necesito para la modalidad virtual?",
          respuesta:
            "Disposición plena, una conexión estable y mantener la cámara encendida durante las clases. Esa es una exigencia del curso porque mejora la interacción y da seguridad al estudiante y al profesor.",
        },
        {
          pregunta: "¿El puntaje de los simulacros es mi puntaje oficial?",
          respuesta:
            "No. Los simulacros son instrumentos de entrenamiento con su propia escala. El único puntaje oficial de Saber 11 es el que publica el ICFES.",
        },
        preguntaCostos,
      ],
      fuente: "Portafolio, págs. 6–9 y 17–19.",
    },
  },
  {
    slug: "preuniversitario",
    nombre: "Cursos preuniversitarios",
    etiqueta: "Exámenes de admisión",
    icono: "GraduationCap",
    tono: "dorado",
    foto: { src: "/fotos/servicios/preuniversitario.jpg", ancho: 772, alto: 579, alt: "Aspirantes presentando un examen en un auditorio universitario" },
    resumen:
      "Entrenamiento para exámenes de admisión de la Universidad Nacional, la Universidad de Antioquia, la Universidad de Cartagena y la Universidad del Valle.",
    publico: ["Bachilleres y estudiantes de 11°", "Aspirantes a universidades públicas"],
    beneficiosClave: ["Estructura del examen", "Gestión del tiempo", "Manejo de la ansiedad"],
    interesWhatsApp: "preuniversitario",
    modalidadesDisponibles: ["Presencial", "Virtual"],
    pagina: {
      titular: "Preuniversitario: entrena para el examen de admisión que quieres presentar",
      subtitulo:
        "Conoce la estructura de la prueba, practica con ejercicios tipo admisión y aprende a resolver bajo tiempo, con calma y concentración.",
      problema: {
        titulo: "Los exámenes de admisión exigen velocidad y precisión",
        texto:
          "Estas pruebas tienen preguntas que se deben resolver en un tiempo determinado. Llegar sin conocer su estructura, o con ansiedad, puede impedir que demuestres lo que sabes.",
        situaciones: [
          "Vas a presentar el examen de admisión de una universidad pública.",
          "Te preocupa no terminar el examen a tiempo.",
          "Quieres mejorar tu comprensión lectora y tu razonamiento matemático.",
        ],
      },
      objetivo:
        "Capacitar al estudiante con las competencias necesarias y precisas para que, de la mejor forma posible, pueda resolver el examen de admisión, con un modelo de aprendizaje eficiente.",
      competencias: [
        {
          titulo: "Universidades",
          items: [
            "Universidad Nacional de Colombia",
            "Universidad de Antioquia",
            "Universidad de Cartagena",
            "Universidad del Valle",
          ],
        },
        {
          titulo: "Lo que entrenamos",
          items: [
            "Reconocimiento de la estructura del examen",
            "Técnicas de comprensión lectora",
            "Resolución de problemas",
            "Razonamiento matemático",
            "Gestión del tiempo",
            "Manejo de la ansiedad y la concentración",
            "Entrenamiento con ejercicios tipo admisión",
          ],
        },
      ],
      metodologia: {
        intro: "El curso preuniversitario ofrece un modelo de aprendizaje con cuatro características.",
        pasos: [
          { titulo: "Ritmo de examen", texto: "Contestar todas las preguntas del examen de admisión en un tiempo promedio de 2 minutos cada una." },
          { titulo: "Confianza", texto: "Aprender a creer más en las propias potencialidades, dejando de lado la ansiedad y el estrés, para ganar capacidad de concentración." },
          { titulo: "Métodos de resolución", texto: "Resolver problemas de las diferentes áreas evaluadas con distintos métodos, para llegar a la respuesta en el menor tiempo posible." },
          { titulo: "Comprensión de lectura", texto: "Utilizar herramientas y estrategias de comprensión de lectura que fortalecen el desempeño en todas las áreas evaluadas." },
        ],
      },
      beneficios: [
        "Familiaridad con la estructura y el tipo de preguntas de cada examen.",
        "Práctica cronometrada con ejercicios tipo admisión.",
        "Estrategias para leer y resolver con mayor rapidez.",
        "Herramientas para manejar la ansiedad el día del examen.",
      ],
      resultadosRelacionados: [],
      preguntas: [
        preguntaGarantia,
        {
          pregunta: "¿Para qué universidades preparan?",
          respuesta:
            "Nuestro programa trabaja con los exámenes de admisión de la Universidad Nacional de Colombia, la Universidad de Antioquia, la Universidad de Cartagena y la Universidad del Valle. Si te interesa otra universidad, consúltalo con un asesor.",
        },
        {
          pregunta: "¿Cómo trabajan la ansiedad frente al examen?",
          respuesta:
            "Practicamos con tiempos reales para que el formato deje de ser una sorpresa y trabajamos la confianza del estudiante en sus propias capacidades, lo que favorece la concentración.",
        },
        preguntaCostos,
      ],
      fuente: "Portafolio, pág. 15.",
    },
  },
  {
    slug: "capacitacion-docente",
    nombre: "Capacitación a docentes",
    etiqueta: "Docentes e instituciones",
    icono: "Presentation",
    tono: "azul",
    foto: { src: "/fotos/servicios/capacitacion-docente.jpg", ancho: 984, alto: 738, alt: "Docentes en una jornada de capacitación" },
    resumen:
      "Fortalecimiento pedagógico para instituciones y preparación para concursos docentes de la CNSC, con simulacros de la misma forma y estructura de la prueba real.",
    publico: ["Docentes y directivos docentes", "Instituciones educativas", "Aspirantes a concursos docentes"],
    beneficiosClave: ["Dos líneas de formación", "Competencias evaluadas", "Simulacros tipo concurso"],
    interesWhatsApp: "docentes",
    modalidadesDisponibles: ["Presencial", "Virtual"],
    pagina: {
      titular: "Capacitación docente: herramientas para enseñar y para avanzar en la carrera",
      subtitulo:
        "Capacitaciones estratégicas dirigidas por expertos en formación de docentes, para el aula y para los concursos de la CNSC.",
      problema: {
        titulo: "Cada institución y cada docente tiene necesidades distintas",
        texto:
          "Mejorar los resultados en las Pruebas Saber exige alinear lo que se hace en el aula con lo que evalúa la prueba. Y avanzar en la carrera docente exige dominar las competencias que evalúan los concursos.",
        situaciones: [
          "La institución quiere alinear sus estrategias pedagógicas con las Pruebas Saber.",
          "Los docentes de grado 11 necesitan herramientas para entrenar a sus estudiantes.",
          "Vas a presentarte a una convocatoria docente de la CNSC.",
        ],
      },
      objetivo:
        "Brindar a los docentes herramientas conceptuales y operativas que contribuyan al desarrollo de las instituciones a las que pertenecen, con competencias idóneas para el entrenamiento de sus estudiantes, y preparar a quienes aspiran a concursos docentes para que logren sus metas.",
      competencias: [
        {
          titulo: "Competencias del concurso docente",
          items: [
            "Competencias básicas",
            "Competencias comportamentales",
            "Competencias funcionales",
            "Competencias específicas",
            "Parámetros para afrontar la entrevista",
          ],
        },
      ],
      lineas: [
        {
          titulo: "Fortalecimiento pedagógico institucional",
          para: "Para instituciones educativas",
          descripcion:
            "Jornadas de capacitación con los docentes de grado 11, estructuradas a partir de un diagnóstico de las necesidades reales del cuerpo docente y del aula, para alinear las estrategias pedagógicas, las pruebas por periodo y la preparación de los estudiantes para Saber 11.",
          items: [
            "Actualización y fortalecimiento de competencias",
            "Estrategias de evaluación",
            "Preparación de estudiantes para Pruebas Saber",
            "Análisis de resultados académicos",
            "Identificación de necesidades del aula",
            "Formación alineada con los objetivos institucionales",
            "Taller en competencias genéricas y no genéricas para todas las áreas",
          ],
        },
        {
          titulo: "Preparación para concursos docentes",
          para: "Para docentes y aspirantes",
          descripcion:
            "Capacitamos, orientamos y preparamos a los docentes para que logren sus metas en las convocatorias de la CNSC y los concursos docentes.",
          items: [
            "Competencias básicas",
            "Competencias comportamentales",
            "Competencias funcionales",
            "Competencias específicas",
            "Orientación para entrevistas",
            "Simulacros con la misma forma y estructura de la prueba real",
            "Preparación para las convocatorias aplicables de la CNSC",
          ],
        },
      ],
      metodologia: {
        intro: "La capacitación institucional parte de lo que los propios docentes identifican en el aula.",
        pasos: [
          { titulo: "Análisis", texto: "Los docentes de grado 11 analizan las necesidades de su aula y nos las comunican." },
          { titulo: "Diseño", texto: "Montamos la capacitación respectiva sobre esas necesidades reales." },
          { titulo: "Jornadas", texto: "Realizamos las jornadas de capacitación con el cuerpo docente." },
          { titulo: "Alineación", texto: "Conectamos el trabajo del aula con las pruebas por periodo y la preparación para Saber 11." },
        ],
      },
      beneficios: [
        "Para instituciones: un trabajo más coherente y productivo en pro de mejores resultados en Saber 11.",
        "Para docentes: herramientas conceptuales y operativas aplicables en el aula.",
        "Para aspirantes: claridad sobre las competencias evaluadas y práctica con simulacros.",
        "Textos de preparación hacia el examen de carrera docente.",
      ],
      materiales: [
        "Textos para la preparación del examen de carrera docente",
        "Textos para cursos de carrera administrativa",
        "Simulacros con la forma y estructura de la prueba real",
      ],
      resultadosRelacionados: [],
      preguntas: [
        {
          pregunta: "¿Cuál es la diferencia entre las dos líneas?",
          respuesta:
            "El fortalecimiento pedagógico se contrata con la institución y se dirige a sus docentes, sobre las necesidades del aula. La preparación para concursos es para el docente o aspirante que se presenta a una convocatoria de la CNSC.",
        },
        {
          pregunta: "¿Qué competencias se trabajan para el concurso?",
          respuesta:
            "Competencias básicas, comportamentales, funcionales y específicas, además de parámetros para afrontar la entrevista. También se presentan simulacros con la forma y estructura de la prueba real.",
        },
        {
          pregunta: "¿Garantizan el ingreso a la carrera docente?",
          respuesta:
            "No. El resultado depende de cada aspirante y de cada convocatoria. La preparación busca que llegues a la prueba con claridad sobre lo que se evalúa y con práctica suficiente.",
        },
        preguntaCostos,
      ],
      fuente: "Portafolio, págs. 12, 16, 18 y 19.",
    },
  },
  {
    slug: "pruebas-por-periodo",
    nombre: "Pruebas por periodo",
    etiqueta: "Para instituciones",
    icono: "ChartColumn",
    tono: "marino",
    foto: { src: "/fotos/servicios/pruebas-por-periodo.jpg", ancho: 736, alto: 552, alt: "Estudiante mostrando un examen con calificación de 100" },
    resumen:
      "Evaluaciones periódicas por competencias, con análisis estadístico de fortalezas y debilidades y retroalimentación para estudiantes, docentes y directivos.",
    publico: ["Rectores y coordinadores", "Docentes", "Secretarías de educación"],
    beneficiosClave: ["Seguimiento continuo", "Análisis estadístico", "Simulacros tipo Saber"],
    interesWhatsApp: "pruebasPeriodo",
    modalidadesDisponibles: ["Presencial"],
    pagina: {
      titular: "Pruebas por periodo: una visión clara y oportuna del progreso de tus estudiantes",
      subtitulo:
        "Evaluar a lo largo del año permite actuar a tiempo: reconocer avances, detectar dificultades y diseñar estrategias de mejoramiento.",
      problema: {
        titulo: "Sin evaluación periódica, las dificultades se descubren tarde",
        texto:
          "Cuando la institución solo conoce sus resultados al final, ya no hay margen para corregir. La evaluación periódica ofrece a toda la comunidad educativa una visión coordinada, concreta y oportuna del progreso de los estudiantes.",
        situaciones: [
          "La institución quiere medir el avance de los planes de área durante el año.",
          "El consejo académico necesita datos para decidir estrategias.",
          "Los estudiantes necesitan familiarizarse con el formato de Saber 11.",
        ],
      },
      objetivo:
        "Permitir a la comunidad educativa identificar fortalezas y debilidades de sus estudiantes para diseñar, desde los consejos académicos y las reuniones de docentes, estrategias que estimulen el trabajo colectivo e individual: potenciar a quienes avanzan más rápido y dar apoyo pedagógico eficaz a quienes lo necesitan.",
      competencias: [
        {
          titulo: "Qué incluye",
          items: [
            "Identificación de fortalezas y debilidades",
            "Seguimiento al progreso estudiantil",
            "Evaluaciones por competencias",
            "Análisis estadísticos",
            "Retroalimentación institucional",
            "Apoyo al diseño de estrategias de mejoramiento",
            "Talleres de razonamiento lógico y verbal",
            "Simulacros tipo Saber",
          ],
        },
      ],
      metodologia: {
        intro:
          "Los cuadernillos Desarrollando Presaber, junto con los simulacros y los talleres de razonamiento lógico y verbal, forman al estudiante día a día de forma más competitiva y analítica, y apoyan el trabajo diario del docente.",
        pasos: [
          { titulo: "Aplicación", texto: "Paquetes de cartillas-simulacro para cada estudiante." },
          { titulo: "Calificación", texto: "Cada cartilla se califica." },
          { titulo: "Análisis", texto: "Análisis estadístico de fortalezas y debilidades." },
          { titulo: "Estrategia", texto: "Trabajo con el cuerpo docente para aplicar estrategias académicas que desarrollen habilidades y competencias." },
        ],
      },
      beneficios: [
        "Para estudiantes: autoevaluación y mejora continua antes de la prueba Saber 11 oficial.",
        "Para estudiantes: familiaridad con el formato y el tipo de preguntas.",
        "Para docentes: información concreta para orientar el trabajo en el aula.",
        "Para directivos: seguimiento continuo y base para planes de mejoramiento.",
      ],
      materiales: [
        "Paquetes de 3 cartillas-simulacro por estudiante, con su calificación",
        "Análisis estadístico de fortalezas y debilidades",
        "Cuadernillos Desarrollando Presaber",
        "Talleres de razonamiento lógico y razonamiento verbal",
      ],
      resultadosRelacionados: ["consolidado-2025"],
      preguntas: [
        {
          pregunta: "¿Qué recibe la institución?",
          respuesta:
            "La aplicación de las cartillas-simulacro con su calificación, el análisis estadístico de fortalezas y debilidades y el trabajo con el cuerpo docente para definir estrategias académicas.",
        },
        {
          pregunta: "¿Los resultados equivalen al puntaje oficial de Saber 11?",
          respuesta:
            "No. Son evaluaciones de entrenamiento y seguimiento. El puntaje oficial lo publica el ICFES.",
        },
        preguntaCostos,
      ],
      fuente: "Portafolio, págs. 17 y 19.",
    },
  },
  {
    slug: "material-didactico",
    nombre: "Material didáctico",
    etiqueta: "Grados 6° a 11°",
    icono: "BookOpen",
    tono: "dorado",
    foto: { src: "/fotos/servicios/material-didactico.jpg", ancho: 856, alto: 642, alt: "Tarjetas didácticas de distintas áreas" },
    resumen:
      "Textos, cartillas y cuadernillos propios para grados 6° a 11°, concursos docentes y carrera administrativa, pensados para reforzar el aprendizaje también fuera del aula.",
    publico: ["Instituciones educativas", "Docentes", "Estudiantes"],
    beneficiosClave: ["Material propio", "6° a 11°", "Simulacros por nivel"],
    interesWhatsApp: "material",
    modalidadesDisponibles: [],
    pagina: {
      titular: "Material didáctico propio para desarrollar competencias",
      subtitulo:
        "Textos desarrollados para que el estudiante potencie todas las áreas desde dos herramientas fundamentales: la comprensión de textos y el manejo adecuado de habilidades matemáticas.",
      problema: {
        titulo: "El aprendizaje no termina cuando acaba la clase",
        texto:
          "Para consolidar competencias, el estudiante necesita practicar con material bien estructurado y alineado con lo que evalúan las pruebas. El material propio permite reforzar el aprendizaje dentro y fuera del aula.",
        situaciones: [
          "La institución busca material alineado con las Pruebas Saber para sus grados.",
          "Los docentes necesitan apoyo para la evaluación formativa.",
          "Un docente o funcionario se prepara para un concurso.",
        ],
      },
      objetivo:
        "Apoyar los procesos de evaluación formativa y mejorar los niveles de aprendizaje y los resultados internos y externos en Pruebas Saber.",
      competencias: [
        {
          titulo: "Líneas de material",
          items: [
            "Cartillas académicas",
            "Cuadernillos Presaber",
            "Material para grados 6° a 11°",
            "Textos específicos para 9°, 10° y 11°",
            "Talleres de lectura crítica",
            "Simulacros para diferentes niveles educativos",
            "Material para concursos docentes y carrera administrativa",
          ],
        },
        {
          titulo: "Áreas y razonamientos",
          items: [
            "Lectura crítica",
            "Matemáticas",
            "Ciencias Naturales",
            "Ciencias Sociales",
            "Inglés",
            "Razonamiento lógico y verbal",
            "Razonamiento numérico",
            "Análisis de imágenes",
          ],
        },
      ],
      metodologia: {
        intro: "Cada material responde a un uso concreto dentro del proceso de preparación.",
        pasos: [
          { titulo: "Textos por grado", texto: "Textos cuidadosamente desarrollados para 9°, 10° y 11°, orientados a la prueba Saber." },
          { titulo: "Cuadernillos temáticos", texto: "Series de cuadernillos de razonamiento lógico, lectura crítica, análisis de imagen e inglés." },
          { titulo: "Simulacros", texto: "Simulacros elaborados para los diferentes grados, desde primaria hasta grado once." },
          { titulo: "Concursos", texto: "Textos para carrera administrativa y para preparación de docentes hacia el examen de carrera docente." },
        ],
      },
      beneficios: [
        "Contenido alineado con lo que evalúan las Pruebas Saber.",
        "Apoyo a la evaluación formativa de 6° a 11°.",
        "Fortalece el razonamiento lógico, numérico-computacional y verbal.",
        "Permite reforzar el aprendizaje fuera del aula.",
      ],
      materiales: [
        "Cartillas de Ciencias Naturales, Lectura Crítica, Matemáticas, Ciencias Sociales e Inglés (6° a 11°)",
        "Cuadernillos de razonamiento lógico, lectura crítica, análisis de imagen e inglés",
        "Simulacros por grado",
        "Textos para carrera docente y carrera administrativa",
      ],
      resultadosRelacionados: [],
      preguntas: [
        {
          pregunta: "¿Para qué grados hay material?",
          respuesta:
            "Las cartillas se utilizan desde 6° hasta 11°; hay textos específicos para 9°, 10° y 11° y simulacros para distintos niveles educativos.",
        },
        {
          pregunta: "¿Se puede adquirir sin tomar un curso?",
          respuesta:
            "Consúltalo con un asesor: te indicará qué material está disponible y en qué condiciones para tu institución o para ti.",
        },
        preguntaCostos,
      ],
      fuente: "Portafolio, págs. 18 y 19.",
    },
  },
  {
    slug: "semilleros",
    nombre: "Semilleros de formación",
    etiqueta: "Bases académicas",
    icono: "Sprout",
    tono: "azul",
    foto: { src: "/fotos/servicios/semilleros.jpg", ancho: 788, alto: 591, alt: "Grupo de estudiantes en una sesión de estudio" },
    resumen:
      "Semilleros de lectura, lógica matemática y fortalecimiento de habilidades fundamentales, para construir bases antes de enfrentar evaluaciones más exigentes.",
    publico: ["Estudiantes de básica y media", "Instituciones educativas"],
    beneficiosClave: ["Lectura", "Lógica matemática", "Habilidades fundamentales"],
    interesWhatsApp: "semilleros",
    modalidadesDisponibles: [],
    disponibilidad: "Servicio complementario, sujeto a disponibilidad.",
    pagina: {
      titular: "Semilleros: bases sólidas antes de las pruebas exigentes",
      subtitulo:
        "Espacios de formación para fortalecer la lectura y el razonamiento desde temprano, cuando más se aprovechan.",
      problema: {
        titulo: "Las dificultades de fondo no se resuelven en las últimas semanas",
        texto:
          "Comprensión lectora y razonamiento lógico-matemático son la base de todas las áreas evaluadas. Fortalecerlas con tiempo hace que la preparación posterior rinda más.",
        situaciones: [
          "Un estudiante necesita reforzar la lectura o el razonamiento matemático.",
          "La institución quiere formar bases antes de los grados de preparación intensiva.",
        ],
      },
      objetivo:
        "Desarrollar bases académicas en lectura y lógica matemática antes de enfrentar evaluaciones más exigentes.",
      competencias: [
        {
          titulo: "Semilleros",
          items: [
            "Semillero de lectura",
            "Semillero de lógica matemática",
            "Fortalecimiento de habilidades fundamentales",
            "Inglés, según disponibilidad",
          ],
        },
      ],
      metodologia: {
        intro: "Los semilleros complementan los programas de preparación con trabajo sostenido en habilidades de base.",
        pasos: [
          { titulo: "Lectura", texto: "Comprensión e interpretación de textos." },
          { titulo: "Lógica matemática", texto: "Razonamiento, resolución de problemas y manejo de habilidades matemáticas." },
          { titulo: "Continuidad", texto: "Trabajo sostenido que prepara el terreno para la preparación Saber." },
        ],
      },
      beneficios: [
        "Bases académicas más sólidas.",
        "Mejor aprovechamiento de la preparación posterior.",
        "Hábitos de estudio y disciplina desde temprano.",
      ],
      resultadosRelacionados: [],
      preguntas: [
        {
          pregunta: "¿Siempre hay semilleros abiertos?",
          respuesta:
            "No. Es un servicio complementario sujeto a disponibilidad. Escríbenos y te confirmamos si hay un semillero abierto para tu caso.",
        },
        preguntaCostos,
      ],
      fuente: "Portafolio, pág. 7 (semilleros de matemáticas, lectura y/o inglés).",
    },
  },
];

export function obtenerServicio(slug: string): Servicio | undefined {
  return servicios.find((s) => s.slug === slug);
}
