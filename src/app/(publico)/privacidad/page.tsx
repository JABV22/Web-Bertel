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
      vigencia="borrador de octubre de 2026"
      secciones={[
        { titulo: "Quiénes somos", parrafos: [textoResponsable()] },
        {
          titulo: "Información que recibimos",
          lista: [
            "La que nos entregas voluntariamente en el formulario de contacto o por WhatsApp.",
            "La necesaria para operar tu cuenta en la plataforma académica, si eres estudiante, docente o administrador.",
            "Datos técnicos mínimos que el servidor registra para seguridad (por ejemplo, la fecha de una solicitud).",
          ],
        },
        {
          titulo: "Cookies",
          parrafos: [
            "El sitio utiliza únicamente cookies técnicas necesarias para mantener la sesión de quienes ingresan a la plataforma. No usamos cookies publicitarias ni herramientas de analítica de terceros.",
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
          parrafos: [
            `Puedes conocer, actualizar, rectificar o suprimir tus datos escribiendo a ${contacto.correo}. Consulta el detalle en la política de tratamiento de datos personales.`,
          ],
        },
      ]}
    />
  );
}
