"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

function parentMenu(path: string, params: URLSearchParams) {
  if (path === "/administracion/estudiantes" && params.has("modo")) {
    const year = params.get("year");
    return year ? path + "?year=" + encodeURIComponent(year) : path;
  }
  if (path.startsWith("/administracion/")) return "/administracion";
  if (path.startsWith("/simulacro/")) return "/simulacro";
  if (path.startsWith("/resultados/")) return "/resultados";
  return "/panel";
}

export function PortalBack() {
  const router = useRouter();
  const path = usePathname();
  const params = useSearchParams();
  const menu = path === "/administracion/estudiantes" && params.has("modo") ? path + "/editar" : path;
  const visits = useRef<{ menu: string; url: string }[]>([]);

  useEffect(() => {
    const stack = visits.current;
    const current = { menu, url: window.location.pathname + window.location.search };
    if (path === "/panel") stack.length = 0;
    if (stack.at(-1)?.menu === menu) stack.pop();
    else if (stack.at(-2)?.menu === menu) stack.splice(-2);
    stack.push(current);
  }, [menu, params, path]);

  if (path === "/panel") return null;

  function goBack() {
    const previous = visits.current.at(-2);
    if (previous) visits.current.pop();
    router.push(previous?.url ?? parentMenu(path, new URLSearchParams(params)));
  }

  return (
    <div className="flex px-[clamp(20px,3vw,40px)] pt-4">
      <button type="button" onClick={goBack} aria-label="Volver al menú anterior"
        className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 font-semibold text-bertel-azul hover:bg-white focus-visible:outline-2">
        <span aria-hidden="true" className="text-2xl leading-none">←</span>
        Volver
      </button>
    </div>
  );
}
