import type { Metadata } from "next";
import { DocumentoLegal } from "@/components/publico/DocumentoLegal";
import { contacto } from "@/config/sitio";

export const metadata: Metadata = {
  title: "Política de cookies",
  alternates: { canonical: "/cookies" },
};

export default function Cookies() {
  return (
    <DocumentoLegal
      migas="Política de cookies"
      titulo="Política de cookies"
      vigencia="borrador de diciembre de 2026"
      secciones={[
        {
          titulo: "Cookies de sesión",
          parrafos: [
            "El portal utiliza cookies de autenticación de Supabase, con nombres que comienzan por sb-, para iniciar, mantener y renovar la sesión. Su duración depende de la configuración de autenticación. Si las bloqueas o eliminas, el acceso al portal puede requerir un nuevo inicio de sesión.",
          ],
        },
        {
          titulo: "Contenido de terceros",
          parrafos: [
            "En Contacto puedes cargar el mapa de Google Maps de forma voluntaria. Al hacerlo, tu navegador se conecta a Google, que puede recibir datos técnicos y utilizar cookies según sus propias políticas. La dirección de la sede también se muestra como texto.",
            "Los enlaces externos, como WhatsApp y redes sociales, abren servicios con sus propias políticas.",
          ],
          enlaces: [{ etiqueta: "Privacidad de Google", href: "https://policies.google.com/privacy?hl=es" }],
        },
        {
          titulo: "Control de cookies",
          parrafos: [
            "Puedes eliminar o bloquear cookies desde la configuración de tu navegador. Puedes evitar la conexión con Google Maps dejando el mapa sin activar.",
            `Si tienes preguntas sobre esta política, escribe a ${contacto.correo}.`,
          ],
        },
      ]}
    />
  );
}
