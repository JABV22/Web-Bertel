"use client";

import { useState } from "react";
import Link from "next/link";
import { contacto } from "@/config/sitio";

export function MapaContacto() {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative grid min-h-80 place-items-center bg-marino-50 p-6 text-center lg:min-h-[26rem]">
      {visible ? (
        <iframe
          src={contacto.mapa.insertar}
          title="Mapa de la sede de Preicfes Bertel en Sincelejo"
          className="absolute inset-0 size-full border-0"
          referrerPolicy="no-referrer"
          allowFullScreen
        />
      ) : (
        <div className="max-w-sm space-y-4">
          <p>Al cargar el mapa, tu navegador se conectará a Google Maps.</p>
          <button
            type="button"
            onClick={() => setVisible(true)}
            className="rounded-full bg-marino px-5 py-3 font-semibold text-white"
          >
            Cargar mapa
          </button>
          <p><Link href="/cookies" className="underline">Política de cookies</Link></p>
        </div>
      )}
    </div>
  );
}
