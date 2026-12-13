import type { Metadata, Viewport } from "next";
import { fuentes } from "@/app/fuentes";
import { Cabecera } from "@/components/publico/Cabecera";
import { FranjaCampana } from "@/components/publico/FranjaCampana";
import { PiePagina } from "@/components/publico/PiePagina";
import { WhatsAppFlotante } from "@/components/publico/WhatsAppFlotante";
import { ProveedorMovimiento } from "@/components/ui/Movimiento";
import { marca, urlSitio } from "@/config/sitio";

/**
 * Sitio público (diseño 2026). Todo su sistema visual vive dentro de la clase
 * `.sitio-publico` (ver globals.css): así el portal de estudiantes conserva
 * sus propias reglas (styles/plataforma.css), con los mismos colores y letras.
 */

export const metadata: Metadata = {
  metadataBase: new URL(urlSitio),
  title: {
    default: `${marca.nombre} | Preparación Saber 11, preuniversitarios y capacitación docente`,
    template: `%s | ${marca.nombre}`,
  },
  description:
    "Preparación para las pruebas Saber 11, cursos preuniversitarios, capacitación docente, pruebas por periodo y material didáctico en Sincelejo y la región. 8 años de trayectoria y 19 años de experiencia educativa de su director.",
  applicationName: marca.nombre,
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: marca.nombre,
    images: [{ url: "/marca/logo-bertel-completo.png", width: 441, height: 436, alt: marca.nombre }],
  },
  twitter: { card: "summary" },
  icons: { icon: "/marca/logo-bertel-monograma.png", apple: "/marca/logo-bertel-monograma.png" },
};

export const viewport: Viewport = {
  themeColor: "#1C2E4E",
  width: "device-width",
  initialScale: 1,
};

export default function LayoutPublico({ children }: { children: React.ReactNode }) {
  return (
    // overflow-x: clip evita el desplazamiento horizontal sin romper la cabecera sticky.
    <div className={`sitio-publico ${fuentes} flex min-h-dvh flex-col overflow-x-clip`}>
      <ProveedorMovimiento>
        <FranjaCampana />
        <Cabecera />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <PiePagina />
        <WhatsAppFlotante />
      </ProveedorMovimiento>
    </div>
  );
}
