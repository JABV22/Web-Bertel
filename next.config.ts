import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * `next dev` reescribe un bloque propio dentro de CLAUDE.md en cada arranque.
   * CLAUDE.md es el documento rector del proyecto, escrito por el propietario:
   * una herramienta de compilación no debe modificarlo.
   *
   * El aviso que inyectaba (Next.js 16 introduce cambios de ruptura frente al
   * conocimiento previo de los agentes) se conserva en README.md, donde no
   * interfiere con las instrucciones del proyecto.
   */
  agentRules: false,
  poweredByHeader: false,

  // Calidad 90 para fotografías de personas del sitio público (Next 16 solo admite 75 si no se declara).
  images: { qualities: [75, 90] },

  /**
   * Enlaces antiguos o del diseño nuevo que apuntaban a rutas que no existen en
   * esta plataforma. Ninguna redirección toca /panel, /simulacro, /resultados
   * ni /administracion.
   */
  async redirects() {
    return [
      { source: "/ingresar", destination: "/ingreso", permanent: false },
      { source: "/login", destination: "/ingreso", permanent: false },
      { source: "/programas", destination: "/servicios", permanent: true },
      { source: "/programas/:slug", destination: "/servicios/:slug", permanent: true },
      { source: "/metodologia", destination: "/nosotros#metodologia", permanent: true },
      { source: "/politica-privacidad", destination: "/privacidad", permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: "/:ruta*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
