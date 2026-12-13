import type { Metadata } from "next";
import { Beneficios } from "@/components/inicio/Beneficios";
import { BuscadorPerfil } from "@/components/inicio/BuscadorPerfil";
import { Experiencias } from "@/components/inicio/Experiencias";
import { FranjaConfianza } from "@/components/inicio/FranjaConfianza";
import { Hero } from "@/components/inicio/Hero";
import { Instituciones } from "@/components/inicio/Instituciones";
import { LlamadoFinal } from "@/components/inicio/LlamadoFinal";
import { Padres } from "@/components/inicio/Padres";
import { QuienesSomos } from "@/components/inicio/QuienesSomos";
import { ResultadosDestacados } from "@/components/inicio/ResultadosDestacados";
import { DatosOrganizacion } from "@/components/publico/DatosEstructurados";
import { Contenedor } from "@/components/ui/Contenedor";
import { EncabezadoSeccion } from "@/components/ui/EncabezadoSeccion";

export const metadata: Metadata = {
  title: { absolute: "Preicfes Bertel | Pre-ICFES en Sincelejo" },
  description: "Prepara las pruebas Saber 11 con Preicfes Bertel en Sincelejo, Sucre. Conoce nuestros cursos Pre-ICFES, preuniversitarios y programas de capacitación docente.",
  alternates: { canonical: "/" },
};

export default function Inicio() {
  return (
    <>
      <DatosOrganizacion />
      <Hero />
      <FranjaConfianza />

      <section aria-label="Encuentra tu programa" className="bg-white pt-12 pb-4 sm:pt-14">
        <Contenedor>
          <EncabezadoSeccion titulo="Encuentra tu programa" descripcion="Dinos quién eres y te llevamos directo a lo que necesitas." />
          <BuscadorPerfil />
        </Contenedor>
      </section>

      <QuienesSomos />
      <ResultadosDestacados />
      <Beneficios />
      <Padres />
      <Instituciones />
      <Experiencias />
      <LlamadoFinal />
    </>
  );
}
