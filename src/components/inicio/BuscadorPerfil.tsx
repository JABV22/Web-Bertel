"use client";

import { ArrowRight, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";

/**
 * Equivalente al buscador «Search Courses» de la referencia: en lugar de
 * buscar entre cursos, orienta a cada perfil hacia el programa que le sirve.
 */
const perfiles = [
  { valor: "/servicios/presaber", etiqueta: "Soy estudiante de 9°, 10° u 11°" },
  { valor: "/servicios/preuniversitario", etiqueta: "Quiero entrar a una universidad pública" },
  { valor: "/#padres", etiqueta: "Soy padre, madre o acudiente" },
  { valor: "/servicios/capacitacion-docente", etiqueta: "Soy docente o aspirante a concurso" },
  { valor: "/#instituciones", etiqueta: "Represento una institución educativa" },
  { valor: "/servicios/material-didactico", etiqueta: "Busco material didáctico" },
];

export function BuscadorPerfil() {
  const router = useRouter();
  const id = useId();
  const [destino, setDestino] = useState(perfiles[0].valor);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        router.push(destino);
      }}
      className="mx-auto mt-8 flex max-w-2xl flex-col gap-2 rounded-3xl border border-borde bg-white p-2 shadow-tarjeta sm:flex-row sm:items-center sm:rounded-full"
    >
      <label htmlFor={id} className="sr-only">
        ¿Qué te describe mejor?
      </label>
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-texto-suave" aria-hidden />
        <select
          id={id}
          value={destino}
          onChange={(e) => setDestino(e.target.value)}
          className="h-12 w-full cursor-pointer appearance-none rounded-full bg-transparent pr-10 pl-12 font-medium text-texto-fuerte outline-none"
        >
          {perfiles.map((p) => (
            <option key={p.valor} value={p.valor}>
              {p.etiqueta}
            </option>
          ))}
        </select>
        <svg aria-hidden viewBox="0 0 20 20" className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-texto-suave">
          <path d="M5 7.5 10 12.5 15 7.5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      </div>
      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-marino px-6 font-display font-semibold text-white transition-colors hover:bg-marino-700"
      >
        Ver mi ruta
        <ArrowRight className="size-4" aria-hidden />
      </button>
    </form>
  );
}
