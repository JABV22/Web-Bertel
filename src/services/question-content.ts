import "server-only";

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

export function questionContentForDisplay(question: Question) {
  const options = [...(question.question_options ?? [])].sort((a, b) => a.position - b.position);
  const assets = question.question_assets ?? [];
  const matches = question.id === mural.id && assets.length === 1 && assets[0].id === mural.asset
    && options.length === mural.options.length
    && options.every((option, index) => option.position === index + 1 && option.option_text === "ABCD"[index]);

  if (matches) {
    return {
      statement: mural.statement,
      prompt: mural.prompt,
      diagram: "mural" as const,
      options: options.map((option, index) => ({ ...option, option_text: mural.options[index] })),
      assets: [],
    };
  }
  return { statement: question.statement, options, assets, prompt: null, diagram: null };
}
