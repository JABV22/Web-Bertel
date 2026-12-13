import { ArrowRight, Check, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Icono } from "@/components/ui/Icono";
import { IconoWhatsApp } from "@/components/ui/IconosMarca";
import type { Servicio } from "@/content/servicios";
import { rutaWhatsApp } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const tonos = {
  marino: "from-marino-700 to-marino-950 text-dorado",
  dorado: "from-dorado-200 to-dorado text-marino",
  azul: "from-marino-500 to-marino-700 text-white",
} as const;

/** Tarjeta de programa: misma anatomía que las tarjetas de curso de la referencia. */
export function TarjetaServicio({ servicio, className }: { servicio: Servicio; className?: string }) {
  const href = `/servicios/${servicio.slug}`;
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-[1.75rem] bg-white p-3 shadow-tarjeta transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-flotante",
        className,
      )}
    >
      {/* Cabecera visual: la foto (ya en 4:3, con el fondo ampliado) cubre todo el recuadro */}
      {servicio.foto ? (
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-marino-50">
          <Image
            src={servicio.foto.src}
            alt={servicio.foto.alt}
            width={servicio.foto.ancho}
            height={servicio.foto.alto}
            unoptimized
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      ) : (
      <div className={cn("relative h-40 overflow-hidden rounded-[1.25rem] bg-gradient-to-br", tonos[servicio.tono])}>
        <div aria-hidden className="trama-puntos absolute inset-0 opacity-30" />
        <div aria-hidden className="absolute -right-6 -bottom-8 size-36 rounded-full bg-white/10" />
        <Icono
          nombre={servicio.icono}
          className="absolute top-1/2 left-1/2 size-16 -translate-x-1/2 -translate-y-1/2 transition-transform duration-500 group-hover:scale-110"
          strokeWidth={1.6}
        />
      </div>
      )}

      <div className="flex flex-1 flex-col px-2 pt-4 pb-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-marino-50 px-2.5 py-1 font-display text-xs font-semibold text-marino">
            <span className="size-1.5 rounded-full bg-dorado" aria-hidden />
            {servicio.etiqueta}
          </span>
          {servicio.modalidadesDisponibles.length > 0 && (
            <span className="rounded-full bg-dorado-100 px-2.5 py-1 font-display text-xs font-semibold text-dorado-700">
              {servicio.modalidadesDisponibles.join(" · ")}
            </span>
          )}
        </div>

        <h3 className="mt-3 font-display text-xl leading-snug font-bold">
          <Link href={href} className="after:absolute after:inset-0 focus-visible:outline-none">
            {servicio.nombre}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-texto-suave">{servicio.resumen}</p>

        <ul className="mt-4 space-y-1.5 text-sm text-texto">
          {servicio.beneficiosClave.map((b) => (
            <li key={b} className="flex items-center gap-2">
              <Check className="size-4 shrink-0 text-exito" aria-hidden />
              {b}
            </li>
          ))}
        </ul>

        <p className="mt-4 flex items-start gap-2 border-t border-borde pt-3 text-xs text-texto-suave">
          <Users className="mt-px size-4 shrink-0" aria-hidden />
          <span>
            <span className="sr-only">Dirigido a: </span>
            {servicio.publico.join(" · ")}
          </span>
        </p>
        {servicio.disponibilidad && <p className="mt-2 text-xs font-semibold text-dorado-700">{servicio.disponibilidad}</p>}

        <div className="relative z-10 mt-auto flex items-center justify-between gap-3 pt-5">
          <Link
            href={href}
            className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-marino-600 transition-colors hover:text-marino"
          >
            Ver programa
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
          <a
            href={rutaWhatsApp(servicio.interesWhatsApp)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Consultar ${servicio.nombre} por WhatsApp`}
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-whatsapp px-3.5 font-display text-sm font-semibold text-white transition-colors hover:bg-whatsapp-700"
          >
            <IconoWhatsApp className="size-4.5" />
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
