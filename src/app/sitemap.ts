import type { MetadataRoute } from "next";
import { urlSitio } from "@/config/sitio";
import { servicios } from "@/content/servicios";

/** Solo páginas públicas (PRD §53): la plataforma y el ingreso no se indexan. */
export default function sitemap(): MetadataRoute.Sitemap {
  const fijas = [
    { ruta: "", prioridad: 1 },
    { ruta: "/servicios", prioridad: 0.9 },
    { ruta: "/nuestros-resultados", prioridad: 0.8 },
    { ruta: "/nosotros", prioridad: 0.7 },
    { ruta: "/contacto", prioridad: 0.8 },
    { ruta: "/plataforma", prioridad: 0.7 },
    { ruta: "/privacidad", prioridad: 0.2 },
    { ruta: "/tratamiento-de-datos", prioridad: 0.2 },
    { ruta: "/terminos", prioridad: 0.2 },
    { ruta: "/cookies", prioridad: 0.2 },
    { ruta: "/aviso-legal", prioridad: 0.2 },
  ];
  return [
    ...fijas.map((f) => ({ url: `${urlSitio}${f.ruta}`, changeFrequency: "monthly" as const, priority: f.prioridad })),
    ...servicios.map((s) => ({ url: `${urlSitio}/servicios/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.85 })),
  ];
}
