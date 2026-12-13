import type { SVGProps } from "react";

/**
 * Glifos de redes sociales dibujados con formas simples: lucide-react 1.x ya no
 * incluye logotipos de marcas. Heredan `currentColor` y el tamaño por clase.
 */

export function IconoWhatsApp(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path
        d="M12 2.75a9.25 9.25 0 0 0-7.96 13.96L2.75 21.25l4.66-1.24A9.25 9.25 0 1 0 12 2.75Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M8.6 7.6c.2-.45.42-.46.62-.47h.53c.17 0 .44.06.67.55.23.5.78 1.86.85 2 .07.13.11.29.02.47-.09.18-.13.29-.27.45-.13.16-.28.35-.4.47-.13.13-.27.27-.12.53.15.27.68 1.12 1.46 1.81 1 .9 1.85 1.17 2.11 1.3.27.14.42.12.58-.07.16-.18.67-.78.85-1.05.18-.27.36-.22.6-.13.25.09 1.58.75 1.85.88.27.14.45.2.51.31.07.12.07.67-.16 1.31-.22.65-1.31 1.24-1.8 1.3-.48.07-1.07.1-1.73-.11-.4-.13-.9-.29-1.56-.57-2.74-1.18-4.53-3.94-4.67-4.12-.13-.18-1.1-1.46-1.1-2.79 0-1.33.7-1.98.95-2.25Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function IconoFacebook(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M13.6 21.5v-7.7h2.6l.4-3h-3V8.9c0-.87.25-1.46 1.5-1.46h1.6V4.75a21 21 0 0 0-2.33-.12c-2.3 0-3.88 1.4-3.88 3.98v2.2H7.9v3h2.6v7.7h3.1Z" />
    </svg>
  );
}

export function IconoInstagram(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5.2" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}
