import type { Metadata } from "next";
import { DocumentoLegal, textoResponsable } from "@/components/publico/DocumentoLegal";
import { contacto } from "@/config/sitio";

export const metadata: Metadata = {
  title: "Aviso legal",
  alternates: { canonical: "/aviso-legal" },
};

export default function AvisoLegal() {
  return (
    <DocumentoLegal
      migas="Aviso legal"
      titulo="Aviso legal"
      vigencia="borrador de diciembre de 2026"
      secciones={[
        { titulo: "Identificación y contacto", parrafos: [textoResponsable()] },
        {
          titulo: "Actividad educativa",
          parrafos: [
            "Este sitio informa sobre programas de preparación académica y da acceso al portal de Preicfes Bertel. Los resultados de práctica son estimaciones académicas. Las certificaciones y resultados oficiales del examen Saber 11 corresponden al ICFES.",
          ],
        },
        {
          titulo: "Materiales y enlaces externos",
          parrafos: [
            "Los derechos sobre las marcas y materiales pertenecen a sus respectivos titulares. El acceso al sitio permite consultar el contenido para los fines del servicio, con sujeción a las licencias y excepciones legales aplicables.",
            "Los servicios externos se rigen por sus propias condiciones y políticas.",
          ],
        },
        {
          titulo: "Solicitudes y reclamaciones",
          parrafos: [`Para comunicarte con Bertel escribe a ${contacto.correo}.`],
          enlaces: [
            { etiqueta: "Términos y condiciones de uso", href: "/terminos" },
            { etiqueta: "Política de privacidad", href: "/privacidad" },
            { etiqueta: "Superintendencia de Industria y Comercio", href: "https://www.sic.gov.co/" },
          ],
        },
      ]}
    />
  );
}
