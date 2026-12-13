"use client";

import { useEffect, useState } from "react";
import { IconoWhatsApp } from "@/components/ui/IconosMarca";
import { rutaWhatsApp } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

/**
 * Botón flotante de WhatsApp. Aparece tras un breve desplazamiento para no
 * competir con el hero, respeta el área segura del móvil y deja libre la
 * esquina izquierda, donde suelen estar los controles del navegador.
 */
export function WhatsAppFlotante() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const alDesplazar = () => setVisible(window.scrollY > 320);
    alDesplazar();
    window.addEventListener("scroll", alDesplazar, { passive: true });
    return () => window.removeEventListener("scroll", alDesplazar);
  }, []);

  return (
    <a
      href={rutaWhatsApp("asesor")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className={cn(
        "group fixed right-4 z-40 inline-flex items-center gap-2 rounded-full bg-whatsapp p-3.5 text-white shadow-flotante",
        "bottom-[max(1rem,env(safe-area-inset-bottom))] transition-[opacity,transform,background-color] duration-300 hover:bg-whatsapp-700 sm:right-6 sm:bottom-6",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <IconoWhatsApp className="size-7" />
      <span className="hidden pr-1 font-display text-sm font-semibold sm:inline">¿Hablamos?</span>
    </a>
  );
}
