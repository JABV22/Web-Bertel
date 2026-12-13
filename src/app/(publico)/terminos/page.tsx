import type { Metadata } from "next";
import { DocumentoLegal, textoResponsable } from "@/components/publico/DocumentoLegal";

export const metadata: Metadata = {
  title: "Términos y condiciones de uso",
  description: "Términos y condiciones de uso del sitio web y de la plataforma académica de Preicfes Bertel.",
  alternates: { canonical: "/terminos" },
};

export default function Terminos() {
  return (
    <DocumentoLegal
      migas="Términos y condiciones de uso"
      titulo="Términos y condiciones de uso"
      vigencia="borrador de diciembre de 2026"
      secciones={[
        { titulo: "Titular del sitio", parrafos: [textoResponsable()] },
        {
          titulo: "Información del sitio",
          parrafos: [
            "La información sobre programas es orientativa. Valores, horarios, fechas y cupos se confirman directamente con un asesor.",
            "Los resultados históricos publicados corresponden a grupos, años e instituciones concretos, según los documentos de la empresa. No garantizan resultados futuros: ningún programa garantiza un puntaje determinado ni la admisión a una institución de educación superior.",
          ],
        },
        {
          titulo: "Plataforma académica",
          lista: [
            "Las cuentas son personales e intransferibles; el titular es responsable de proteger su contraseña.",
            "Los simulacros y sus puntajes son instrumentos de entrenamiento. No son resultados oficiales del ICFES ni se convierten automáticamente a su escala.",
            "Está prohibido intentar acceder a información de otros usuarios, alterar evaluaciones o eludir los controles de seguridad.",
            "Podemos suspender cuentas que incumplan estos términos.",
          ],
        },
        {
          titulo: "Propiedad intelectual",
          parrafos: [
            "Los contenidos, materiales, preguntas, simulacros, textos y la marca Preicfes Bertel están protegidos. No pueden reproducirse ni distribuirse sin autorización previa y escrita.",
          ],
        },
        {
          titulo: "Ley aplicable",
          parrafos: ["Estos términos se rigen por las leyes de la República de Colombia. Se respetan los derechos irrenunciables de los consumidores."],
        },
      ]}
    />
  );
}
