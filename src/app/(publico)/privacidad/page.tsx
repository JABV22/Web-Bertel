import type { Metadata } from "next";
import { DocumentoLegal, textoResponsable } from "@/components/publico/DocumentoLegal";
import { contacto } from "@/config/sitio";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Política de privacidad del sitio web y la plataforma académica de Preicfes Bertel.",
  alternates: { canonical: "/privacidad" },
};

export default function Privacidad() {
  return (
    <DocumentoLegal
      migas="Política de privacidad"
      titulo="Política de privacidad"
      vigencia="borrador de diciembre de 2026"
      secciones={[
        { titulo: "Quiénes somos", parrafos: [textoResponsable()] },
        {
          titulo: "Información que recibimos",
          lista: [
            "La que nos entregas voluntariamente en el formulario de contacto o por WhatsApp.",
            "Datos de cuenta, identificación, matrícula y actividad académica, según tu rol.",
            "Datos técnicos mínimos que el servidor registra para seguridad (por ejemplo, la fecha de una solicitud).",
          ],
        },
        {
          titulo: "Cookies",
          parrafos: [
            "El portal usa cookies de sesión. La página de Contacto permite activar voluntariamente un mapa de Google Maps.",
          ],
        },
        {
          titulo: "Enlaces a WhatsApp y redes sociales",
          parrafos: [
            "Los botones de WhatsApp abren una conversación en un servicio de terceros, con sus propias políticas de privacidad. Solo verás un mensaje sugerido que puedes modificar antes de enviarlo.",
          ],
        },
        {
          titulo: "Con quién compartimos la información",
          parrafos: [
            "No vendemos datos personales. Los compartimos solo con proveedores tecnológicos que alojan el servicio, bajo obligaciones de confidencialidad, o cuando una autoridad competente lo exija.",
          ],
        },
        {
          titulo: "Tus derechos",
          enlaces: [
            { etiqueta: "Política de tratamiento de datos personales", href: "/tratamiento-de-datos" },
            { etiqueta: "Política de cookies", href: "/cookies" },
          ],
          parrafos: [
            `Puedes conocer, actualizar, rectificar o suprimir tus datos escribiendo a ${contacto.correo}. Consulta el detalle en la política de tratamiento de datos personales.`,
          ],
        },
      ]}
    />
  );
}
