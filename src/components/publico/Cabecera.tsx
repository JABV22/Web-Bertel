"use client";

import { LogIn, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BotonEnlace } from "@/components/ui/Boton";
import { navegacionPrincipal } from "@/config/sitio";
import { rutaWhatsApp } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

function estaActivo(ruta: string, href: string) {
  return href === "/" ? ruta === "/" : ruta === href || ruta.startsWith(`${href}/`);
}

export function Cabecera() {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);
  const [desplazado, setDesplazado] = useState(false);
  const botonMenu = useRef<HTMLButtonElement>(null);
  const [rutaAnterior, setRutaAnterior] = useState(ruta);

  // Cierra el menú al navegar (ajuste de estado durante el render, sin efecto).
  if (ruta !== rutaAnterior) {
    setRutaAnterior(ruta);
    setAbierto(false);
  }

  useEffect(() => {
    const alDesplazar = () => setDesplazado(window.scrollY > 8);
    alDesplazar();
    window.addEventListener("scroll", alDesplazar, { passive: true });
    return () => window.removeEventListener("scroll", alDesplazar);
  }, []);

  useEffect(() => {
    if (!abierto) return;
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAbierto(false);
        botonMenu.current?.focus();
      }
    };
    document.addEventListener("keydown", alTeclear);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", alTeclear);
      document.body.style.overflow = "";
    };
  }, [abierto]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300",
        desplazado || abierto ? "bg-white/90 shadow-suave backdrop-blur-md" : "bg-fondo/0",
      )}
    >
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-marino focus:px-4 focus:py-2 focus:text-white"
      >
        Saltar al contenido
      </a>
      <div className="mx-auto flex h-[var(--cabecera-alto)] w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navegacionPrincipal.map((item) => {
              const activo = estaActivo(ruta, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={activo ? "page" : undefined}
                    className={cn(
                      "relative rounded-full px-3.5 py-2 font-display text-[0.92rem] font-medium transition-colors",
                      activo ? "text-marino" : "text-texto-suave hover:text-marino",
                    )}
                  >
                    {item.etiqueta}
                    {activo && <span aria-hidden className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-dorado" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <BotonEnlace href="/ingreso" variante="contorno" tamano="sm" icono={<LogIn className="size-4" aria-hidden />}>
            Ingresar
          </BotonEnlace>
          <BotonEnlace href={rutaWhatsApp("inscripcion")} externo variante="primario" tamano="sm">
            Inscríbete ahora
          </BotonEnlace>
        </div>

        <button
          ref={botonMenu}
          type="button"
          onClick={() => setAbierto((v) => !v)}
          aria-expanded={abierto}
          aria-controls="menu-movil"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex size-11 items-center justify-center rounded-full text-marino transition-colors hover:bg-marino-50 lg:hidden"
        >
          {abierto ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
        </button>
      </div>

      {/* Menú móvil */}
      <div
        id="menu-movil"
        hidden={!abierto}
        className="fixed inset-x-0 top-[var(--cabecera-alto)] bottom-0 overflow-y-auto border-t border-borde bg-white lg:hidden"
      >
        <nav aria-label="Principal móvil" className="px-4 pt-4 pb-8 sm:px-6">
          <ul className="flex flex-col">
            {navegacionPrincipal.map((item) => {
              const activo = estaActivo(ruta, item.href);
              return (
                <li key={item.href} className="border-b border-borde/70">
                  <Link
                    href={item.href}
                    aria-current={activo ? "page" : undefined}
                    className={cn(
                      "flex min-h-14 items-center justify-between font-display text-lg font-semibold",
                      activo ? "text-marino" : "text-texto",
                    )}
                  >
                    {item.etiqueta}
                    {activo && <span aria-hidden className="size-2 rounded-full bg-dorado" />}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 grid gap-3">
            <BotonEnlace href={rutaWhatsApp("inscripcion")} externo variante="primario" tamano="lg">
              Inscríbete ahora
            </BotonEnlace>
            <BotonEnlace href="/ingreso" variante="contorno" tamano="lg" icono={<LogIn className="size-5" aria-hidden />}>
              Ingresar a la plataforma
            </BotonEnlace>
          </div>
        </nav>
      </div>
    </header>
  );
}
