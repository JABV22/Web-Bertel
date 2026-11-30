"use client";

import Link from "next/link";

export default function AttemptResultError({ reset }: { reset: () => void }) {
  return (
    <main id="principal" className="contenido">
      <h1 className="mb-3">No se pudo cargar el resultado</h1>
      <p role="alert" className="mb-5">
        Puedes volver a consultar el estado de tu prueba desde Resultados o Mis pruebas.
      </p>
      <div className="flex flex-wrap gap-3">
        <button className="btn" type="button" onClick={reset}>Reintentar consulta</button>
        <Link className="btn btn--linea" href="/resultados">Volver a resultados</Link>
        <Link className="btn btn--linea" href="/simulacro">Mis pruebas</Link>
      </div>
    </main>
  );
}
