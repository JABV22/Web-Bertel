import "server-only";
import simulacro3 from "./simulacro-3.json";
import simulacro4 from "./simulacro-4.json";
import simulacro5 from "./simulacro-5.json";
import type { Graphics } from "@/components/portal/QuestionGraphics";

type Converted = Graphics & {
  asset: string;
  readingId?: string;
  extraReadingId?: string;
  reading?: string;
  statement: string;
  prompt?: string;
  options: string[];
  letters: string[];
  sign?: boolean;
};
const converted: Record<string, Converted> = { ...simulacro3, ...simulacro4, ...simulacro5 };

type Question = {
  id: string;
  statement: string;
  question_options: { id: string; position: number; option_text: string }[];
  question_assets: { id: string; asset_url: string; alt_text: string }[];
};

const mural = {
  id: "0c760af0-4cb9-5fe8-b4c0-e36373382634",
  asset: "6e7a19bd-fcf7-5e65-90c6-07e514ccce39",
  statement: "Para una exposición de arte en su colegio, Juana diseñó el mural geométrico que se muestra en la imagen. Su intención era que cada uno de los cuatro polígonos tuviera, al menos, un ángulo interior mayor de 180°, es decir, que todos fueran polígonos cóncavos.",
  prompt: "Al revisar el diseño, Juana identificó una figura que no cumple esa condición. ¿Cuál es?",
  options: ["Figura LMNRQP.", "Figura PQRNO.", "Figura ONWVU.", "Figura OUVWTS."],
};

const reviewed = new Map([
  ["f031421c-24f9-5ac6-93db-9e3fa841ebd1", {
    asset: "e2633dc4-333e-5b4f-9a31-6b5d4bfbace6",
    statement: "El dueño de una tienda de frutas y verduras hizo el inventario de cuatro productos, y registró el precio de la libra de cada producto durante la semana pasada y la actual.",
    prompt: "¿Cuáles datos son necesarios para conocer la cantidad de dinero que el dueño de la tienda recibirá si vende todos los productos que bajaron de precio de una semana a la otra?",
    options: [
      "El precio de la semana pasada, y la cantidad en libras disponibles del tomate y de la papa.",
      "El precio de la semana pasada, y la cantidad en libras disponibles de la ahuyama y del plátano.",
      "El precio actual, y la cantidad en libras disponibles del tomate y de la papa.",
      "El precio actual, y la cantidad en libras disponibles de la ahuyama y del plátano.",
    ],
    diagram: "inventory" as const,
  }],
  ["361baea0-5a95-574a-b877-9281b84e8a43", {
    asset: "8ad0b2fb-6fdf-5611-8c57-6c440551a5d4",
    statement: "El Gobierno de Japón ha decidido verter las aguas residuales de la planta nuclear de Fukushima en el océano Pacífico, pues el almacenamiento del líquido se ha vuelto insostenible. Al respecto, algunas organizaciones científicas, como el organismo de control nuclear de la ONU y la Agencia Internacional de Energía Atómica (OIEA), respaldan la decisión y aseguran que las aguas residuales, tratadas en la planta nuclear desde el tsunami del 2011, no representan ningún riesgo para los ecosistemas o la vida humana. Sin embargo, algunos Gobiernos de la región, como los de Corea del Norte y China, han criticado duramente esta medida, al considerar que no existen estudios suficientes que la respalden. Tras la decisión, el Gobierno chino ha anunciado que prohibirá la importación de productos del mar provenientes de Japón, pues considera que verter residuos radioactivos en el océano Pacífico es una decisión que atenta contra la voluntad de los países de la región.\n\nTomado y adaptado de: Wong, T., Kim, Y. y Nakayama, C. (2023, 5 de julio). Qué contienen las aguas residuales de la planta nuclear de Fukushima que Japón comenzó a verter en el océano. BBC Mundo. https://www.bbc.com/mundo/articles/c28p8jw17j9o",
    prompt: "En esta situación, ¿cuál es la prioridad del Gobierno chino al prohibir la importación de productos del mar provenientes de Japón?",
    options: [
      "La apertura comercial, pues el Gobierno chino espera aumentar el número de proveedores de productos del mar que son importados.",
      "El cuidado del medio ambiente, pues el Gobierno chino ha manifestado su preocupación por los efectos de la radioactividad.",
      "La política exterior, pues el Gobierno chino desea imponer límites comerciales a Japón por desconocer su opinión sobre el vertimiento.",
      "La investigación científica, pues el Gobierno chino considera necesaria la opinión de expertos en seguridad nuclear.",
    ],
    diagram: null,
  }],
  ["c89c5617-c2c4-58c9-b4ae-c39d8851831c", {
    asset: "f6f17804-3678-5f25-9914-8fe6fad12a81",
    statement: "La calculadora de un computador quedó mal configurada y, ahora, al pedirle que haga la multiplicación entre dos números, ejecuta el siguiente proceso:\n\n• Suma los dos números.\n• Eleva el resultado de la suma al cuadrado.\n• Al resultado del paso anterior le suma 1.",
    prompt: "¿Qué resultado obtendrá una persona que le pida a esta calculadora el producto entre −1 y 5?",
    options: ["17", "26", "−5", "−15"],
    diagram: null,
  }],
  ["75716ce7-ae57-5687-9b8d-b667810d68f4", {
    asset: "9bc2b015-9b5f-5c94-bf74-d0197689d500",
    statement: "Durante las corralejas, unas fiestas tradicionales que se llevan a cabo en algunas regiones de Colombia, los aficionados ingresan a la arena para lidiar con animales como toros y caballos. Recientemente, estas fiestas taurinas han sido bastante criticadas, pues en ellas se registran episodios muy crueles de maltrato animal. Además, son comunes las lesiones, e incluso los decesos, de las personas que se atreven a lidiar con los animales. Las corralejas también han sido cuestionadas por la presencia de menores de edad y por el excesivo consumo de alcohol por parte de los distintos participantes.\n\nAunque diferentes organizaciones solicitaron que se prohibieran las corralejas, la Corte Constitucional, en su revisión del caso, tomó la determinación de que esta práctica podía continuar en aquellas regiones del país en las que tiene un arraigo cultural, y se cuenta con condiciones razonables de seguridad para animales y personas.",
    prompt: "Al proceder de este modo, la Corte Constitucional está",
    options: [
      "legitimando las diferentes prácticas de maltrato animal.",
      "protegiendo el patrimonio cultural en el territorio nacional.",
      "autorizando a los menores de edad para que consuman alcohol en el marco de estas fiestas.",
      "defendiendo los derechos fundamentales de los comerciantes que dependen de estas fiestas.",
    ],
    diagram: null,
  }],
  ["7c807142-753a-5ffa-a23e-958b63440651", {
    asset: "365a29f1-8ad8-5866-86bf-e00d58f6f0e3",
    statement: "En medio de un debate político, un concejal sugiere que su municipio debería invertir recursos en comerciales de televisión para anunciar sus ferias y fiestas. Al respecto, un segundo concejal responde que esto es un gasto innecesario, porque los comerciales no benefician directamente a los habitantes, y los únicos que ganarían dinero serían los canales de televisión.",
    prompt: "En este contexto, ¿qué puede decirse sobre la validez del argumento del segundo concejal?",
    options: [
      "Es válido, porque los comerciales de televisión son muy costosos y los habitantes del municipio no se podrían beneficiar.",
      "Es inválido, ya que se ignora que los anuncios pueden atraer turistas y esto beneficiaría directamente a los comerciantes.",
      "Es válido, porque se estarían malgastando los recursos y se estaría actuando en favor de los intereses de estos canales.",
      "Es inválido, ya que los comerciales son necesarios para poder realizar las fiestas y salvar a los comerciantes del municipio.",
    ],
    diagram: null,
  }],
  [mural.id, { ...mural, diagram: "mural" as const }],
]);

export function questionContentForDisplay(question: Question) {
  const options = [...(question.question_options ?? [])].sort((a, b) => a.position - b.position);
  const assets = question.question_assets ?? [];
  const item = converted[question.id];
  if (item && assets.length === 1 + Number(!!item.readingId) + Number(!!item.extraReadingId)
    && assets.some((asset) => asset.id === item.asset)
    && (!item.extraReadingId || assets.some((asset) => asset.id === item.extraReadingId))
    && (!item.readingId || assets.some((asset) => asset.id === item.readingId))
    && options.length === item.options.length
    && options.every((option, index) => option.position === index + 1 && option.option_text === item.letters[index])) {
    const { statement, prompt, reading, sign, table, chart, boxes, polygons, package: packet, speeds,
      figures, figure, tables, arrows, train } = item;
    const graphics = { table, chart, boxes, polygons, package: packet, speeds, figures, figure, tables, arrows, train };
    const resources = assets.filter((asset) => asset.id === item.asset ? !!(figure || figures) : !reading && !sign && item.letters.length !== 7);
    if (figure || figures) resources.sort((a, b) => Number(b.id === item.asset) - Number(a.id === item.asset));
    return {
      statement, prompt, reading, sign, graphics, diagram: null,
      options: options.map((option, index) => ({ ...option, option_text: item.options[index] })),
      assets: resources,
    };
  }
  const entry = reviewed.get(question.id);
  const matches = entry && assets.length === 1 && assets[0].id === entry.asset
    && options.length === entry.options.length
    && options.every((option, index) => option.position === index + 1 && option.option_text === "ABCD"[index]);

  if (matches) {
    return {
      graphics: undefined, reading: undefined, sign: undefined,
      statement: entry.statement,
      prompt: entry.prompt,
      diagram: entry.diagram,
      options: options.map((option, index) => ({ ...option, option_text: entry.options[index] })),
      assets: [],
    };
  }
  return { statement: question.statement, options, assets, prompt: null, diagram: null, graphics: undefined, reading: undefined, sign: undefined };
}
