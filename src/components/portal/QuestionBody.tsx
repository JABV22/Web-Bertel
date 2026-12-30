"use client";

import { useEffect, useRef } from "react";
import { renderGraphic, type Graphics } from "./QuestionGraphics";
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

function Inventory() {
  const rows = [
    ["Ahuyama", "$4.200", "20", "$4.900", "17"],
    ["Tomate", "$4.300", "12", "$3.655", "13"],
    ["Papa", "$3.500", "8", "$3.080", "10"],
    ["Plátano", "$3.200", "15", "$4.000", "12"],
  ];
  return <div className="overflow-x-auto">
    <table className="w-full text-center text-sm [&_td]:border [&_td]:border-borde [&_td]:p-2 [&_th]:border [&_th]:border-borde [&_th]:p-2">
      <thead className="bg-superficie-alt">
        <tr><th rowSpan={2}>Producto</th><th colSpan={2}>Semana pasada</th><th colSpan={2}>Semana actual</th></tr>
        <tr><th>Precio de la libra</th><th>Cantidad de libras vendidas</th><th>Precio actual</th><th>Cantidad en libras disponibles</th></tr>
      </thead>
      <tbody>{rows.map(([name, ...values]) => <tr key={name}>
        <th scope="row">{name}</th>
        {values.map((value, index) => <td key={index}>{value}</td>)}
      </tr>)}</tbody>
    </table>
  </div>;
}

export function Graphic({ graphics, index, file }: { graphics?: Graphics; index?: number; file?: string }) {
  const element = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const container = element.current;
    if (!container || !graphics) return;
    container.replaceChildren();
    renderGraphic(graphics, container, index, file);
    return () => container.replaceChildren();
  }, [graphics, index, file]);
  return graphics ? <div ref={element} className="max-w-full overflow-x-auto" /> : null;
}

export function QuestionBody({ question }: {
  question: {
    statement: string;
    graphics?: Graphics;
    reading?: string;
    sign?: boolean;
    prompt?: string | null;
    diagram?: "mural" | "inventory" | null;
    assets: { id: string; asset_url: string; alt_text: string }[];
  };
}) {
  return <div className="space-y-4 text-[1.1rem] leading-relaxed text-texto-fuerte">
    {question.reading && <details open className="rounded-xl border border-borde p-4">
      <summary className="cursor-pointer font-semibold">Lectura compartida</summary>
      <p className="mt-3 whitespace-pre-wrap break-words">{question.reading}</p>
    </details>}
    <QuestionImages assets={question.assets.filter((asset) => !question.graphics?.figure && !question.graphics?.figures || asset.alt_text.includes("Contexto compartido"))} />
    <p className={question.sign ? "rounded-xl border-2 border-bertel-azul p-5 text-center font-bold whitespace-pre-wrap" : "whitespace-pre-wrap break-words"}>{question.statement}</p>
    <Graphic graphics={question.graphics} file={question.assets[0]?.asset_url} />
    {question.diagram === "mural" && <Mural />}
    {question.diagram === "inventory" && <Inventory />}

    {question.prompt && <p className="whitespace-pre-wrap break-words">{question.prompt}</p>}
  </div>;
}
