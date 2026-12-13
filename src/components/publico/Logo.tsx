import Image from "next/image";
import Link from "next/link";
import { marca } from "@/config/sitio";
import { cn } from "@/lib/utils";

/**
 * Monograma oficial + nombre. El monograma se recortó del logotipo entregado
 * (public/logo-bertel.png) sin redibujarlo; la variante clara solo cambia el
 * azul de la «B» por blanco para fondos oscuros.
 */
export function Logo({ claro = false, className }: { claro?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2.5", className)} aria-label={`${marca.nombre}, inicio`}>
      <Image
        src={claro ? "/marca/logo-bertel-monograma-claro.png" : "/marca/logo-bertel-monograma.png"}
        alt=""
        width={441}
        height={369}
        priority
        className="h-9 w-auto transition-transform duration-300 group-hover:scale-105"
      />
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-[0.95rem] font-bold tracking-[0.08em]", claro ? "text-white" : "text-marino")}>
          PREICFES
        </span>
        <span className={cn("font-display text-[0.95rem] font-bold tracking-[0.08em]", claro ? "text-dorado" : "text-dorado-600")}>
          BERTEL
        </span>
      </span>
    </Link>
  );
}
