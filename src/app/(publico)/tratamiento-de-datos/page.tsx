import type { Metadata } from "next";
import { DocumentoLegal, textoResponsable } from "@/components/publico/DocumentoLegal";
import { contacto } from "@/config/sitio";

export const metadata: Metadata = {
  title: "Política de tratamiento de datos personales",
  description: "Cómo trata Preicfes Bertel los datos personales de estudiantes, familias, docentes e instituciones.",
  alternates: { canonical: "/tratamiento-de-datos" },
};

export default function TratamientoDatos() {
  return (
    <DocumentoLegal
      migas="Tratamiento de datos personales"
      titulo="Política de tratamiento de datos personales"
      vigencia="borrador de diciembre de 2026"
      secciones={[
        {
          titulo: "Responsable del tratamiento",
          parrafos: [textoResponsable()],
        },
        {
          titulo: "Marco normativo",
          parrafos: [
            "Esta política se rige por la Ley Estatutaria 1581 de 2012, el Decreto 1377 de 2013 (compilado en el Decreto 1074 de 2015) y demás normas colombianas sobre protección de datos personales.",
          ],
        },
        {
          titulo: "Datos que recolectamos",
          lista: [
            "Formulario de contacto: nombre, número de WhatsApp, correo electrónico (opcional), tipo de interesado, programa de interés y mensaje.",
            "Plataforma académica: nombre, apellidos, correo, tipo y número de documento de identidad cuando se solicita en el perfil, grupo, programa, respuestas a evaluaciones y resultados.",
            "No solicitamos datos sensibles que no sean necesarios para la prestación del servicio.",
          ],
        },
        {
          titulo: "Finalidades",
          lista: [
            "Responder solicitudes de información y orientar sobre los programas.",
            "Gestionar inscripciones, grupos, evaluaciones, simulacros y seguimiento académico.",
            "Generar informes de desempeño para el estudiante y, cuando corresponda, para su familia o institución.",
            "Elaborar estadísticas agregadas que no identifiquen a personas.",
          ],
        },
        {
          titulo: "Datos de niñas, niños y adolescentes",
          parrafos: [
            "Tratamos datos de menores de edad únicamente para fines educativos, respetando su interés superior y sus derechos fundamentales, y con la autorización de su representante legal cuando corresponda y después de escuchar al menor de acuerdo con su madurez y capacidad de comprensión. No publicamos nombres, fotografías, puntajes individuales ni otra información identificable de estudiantes sin autorización expresa.",
          ],
        },
        {
          titulo: "Derechos de los titulares",
          lista: [
            "Conocer, actualizar y rectificar sus datos personales.",
            "Solicitar prueba de la autorización otorgada.",
            "Ser informado sobre el uso que se ha dado a sus datos.",
            "Presentar quejas ante la Superintendencia de Industria y Comercio.",
            "Revocar la autorización o solicitar la supresión de sus datos cuando no exista un deber legal o contractual de conservarlos.",
            "Acceder gratuitamente a sus datos personales.",
          ],
        },
        {
          titulo: "Consultas y reclamos",
          parrafos: [
            `Puedes ejercer tus derechos escribiendo a ${contacto.correo}. Las consultas se atienden en un plazo máximo de diez (10) días hábiles y los reclamos en un máximo de quince (15) días hábiles, prorrogables en los términos de la Ley 1581 de 2012.`,
          ],
        },
        {
          titulo: "Seguridad",
          parrafos: [
            "Aplicamos medidas técnicas y administrativas razonables: acceso con credenciales individuales, permisos por rol verificados en el servidor y en la base de datos, y conexiones cifradas. El acceso a datos de estudiantes se limita a quienes lo necesitan para su función.",
          ],
        },
        {
          titulo: "Vigencia",
          parrafos: [
            "Los datos se conservan mientras sean necesarios para las finalidades descritas o mientras exista una obligación legal o contractual. Esta política puede actualizarse; publicaremos aquí cada versión.",
          ],
        },
      ]}
    />
  );
}
