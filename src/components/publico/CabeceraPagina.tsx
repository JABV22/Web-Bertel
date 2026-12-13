import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Contenedor } from "@/components/ui/Contenedor";
import { urlSitio } from "@/config/sitio";
import { cn } from "@/lib/utils";

export interface Miga {
  etiqueta: string;
  href?: string;
}

/** Encabezado de páginas internas: migas de pan, título y bajada, con datos estructurados de navegación. */
export function CabeceraPagina({
  migas,
  antetitulo,
  titulo,
  descripcion,
  children,
  visual,
  className,
}: {
  migas: Miga[];
  antetitulo?: string;
  titulo: ReactNode;
  descripcion?: ReactNode;
  /** Acciones bajo la descripción. */
  children?: ReactNode;
  /** Columna derecha opcional. */
  visual?: ReactNode;
  className?: string;
}) {
  const todas: Miga[] = [{ etiqueta: "Inicio", href: "/" }, ...migas];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: todas.map((m, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: m.etiqueta,
      ...(m.href ? { item: `${urlSitio}${m.href}` } : {}),
    })),
  };

  return (
    <section className={cn("relative overflow-hidden bg-gradient-to-b from-white via-fondo to-marino-50/60 pt-8 pb-12 sm:pt-10 sm:pb-12", className)}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div aria-hidden className="absolute -top-20 -right-24 size-80 rounded-full bg-dorado-100/80 blur-3xl" />
      <div aria-hidden className="absolute bottom-0 -left-32 size-96 rounded-full bg-marino-100/80 blur-3xl" />
      <Contenedor className="relative">
        <nav aria-label="Migas de pan">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-texto-suave">
            {todas.map((m, i) => (
              <li key={m.etiqueta} className="flex items-center gap-1">
                {i > 0 && <ChevronRight className="size-3.5" aria-hidden />}
                {m.href && i < todas.length - 1 ? (
                  <Link href={m.href} className="inline-block py-2 hover:text-marino xl:py-0">
                    {m.etiqueta}
                  </Link>
                ) : (
                  <span aria-current="page" className="font-semibold text-marino">
                    {m.etiqueta}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className={cn("mt-8 grid items-center gap-12", visual && "lg:grid-cols-[1.15fr_0.85fr]")}>
          <div className="max-w-3xl">
            {antetitulo && (
              <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-dorado-100 px-3.5 py-1 font-display text-xs font-semibold tracking-[0.12em] text-dorado-700 uppercase">
                <span aria-hidden className="size-1.5 rounded-full bg-dorado-600" />
                {antetitulo}
              </p>
            )}
            <h1 className="font-display text-[2rem] leading-[1.15] font-extrabold sm:text-5xl">{titulo}</h1>
            {descripcion && <div className="mt-5 text-base leading-relaxed text-texto-suave sm:text-lg">{descripcion}</div>}
            {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>}
          </div>
          {visual}
        </div>
      </Contenedor>
    </section>
  );
}
