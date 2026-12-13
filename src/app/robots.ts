import type { MetadataRoute } from "next";
import { urlSitio } from "@/config/sitio";

export default function robots(): MetadataRoute.Robots {
  return {
    // El portal de estudiantes y el ingreso nunca se indexan.
    rules: [{
      userAgent: "*",
      allow: "/",
      disallow: [
        "/panel", "/simulacro", "/resultados", "/administracion", "/ingreso", "/activar-cuenta",
        "/mis-datos", "/cursos", "/sin-acceso", "/prueba-supabase", "/auth/", "/whatsapp/", "/api/",
      ],
    }],
    sitemap: `${urlSitio}/sitemap.xml`,
  };
}
