"use client";

import { useEffect, useRef } from "react";
import { QuestionImages } from "./QuestionImages";

const points = {
  L: [446, 319], M: [446, 571], P: [575, 319], Q: [510, 386],
  R: [632, 386], N: [760, 571], O: [760, 319], S: [1072, 319],
  T: [1072, 571], U: [945, 449], V: [945, 511], W: [875, 571],
};

function Mural() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const context = canvas.current?.getContext("2d");
    if (!context) return;
    context.setTransform(2, 0, 0, 2, -780, -470);
    context.fillStyle = context.strokeStyle = "#192e50";
    context.lineWidth = 3;
    for (const line of ["LMTSL", "ON", "PQRN", "OUVW"]) {
      context.beginPath();
      for (const letter of line) {
        const [x, y] = points[letter as keyof typeof points];
        context.lineTo(x, y);
      }
      context.stroke();
    }
    context.font = "italic bold 38px Georgia";
    for (const [letter, [x, y]] of Object.entries(points)) {
      context.beginPath();
      context.arc(x, y, 8, 0, Math.PI * 2);
      context.fill();
      context.fillText(letter, x + (letter === "Q" ? -46 : letter === "W" ? -18 : 8),
        y + (letter === "T" ? 45 : letter === "Q" ? 0 : -16));
    }
  }, []);

  return <canvas ref={canvas} width={1480} height={820} className="mx-auto my-4 w-full max-w-[520px]"
    role="img" aria-label="Rectángulo LMTS dividido por ON y por los trazos PQRN y OUVW." />;
}

export function QuestionBody({ question }: {
  question: {
    statement: string;
    prompt?: string | null;
    diagram?: "mural" | null;
    assets: { id: string; asset_url: string; alt_text: string }[];
  };
}) {
  return <div className="space-y-4 text-[1.1rem] leading-relaxed text-texto-fuerte">
    <p className="whitespace-pre-wrap break-words">{question.statement}</p>
    {question.diagram === "mural" && <Mural />}
    <QuestionImages assets={question.assets} />
    {question.prompt && <p className="whitespace-pre-wrap break-words">{question.prompt}</p>}
  </div>;
}
