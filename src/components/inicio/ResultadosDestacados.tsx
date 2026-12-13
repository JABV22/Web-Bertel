import { ArrowRight } from "lucide-react";
import { porcentajeVisible } from "@/components/resultados/Cifra";
import { BotonEnlace } from "@/components/ui/Boton";
import { Contenedor } from "@/components/ui/Contenedor";
import { EncabezadoSeccion } from "@/components/ui/EncabezadoSeccion";
import { Contador, Revelar } from "@/components/ui/Movimiento";
import { consolidado2025, type CifraDocumentada } from "@/content/resultados";
import { formatearNumero } from "@/lib/utils";

function Indicador({ cifra, texto }: { cifra: CifraDocumentada; texto: string }) {
  const pct = porcentajeVisible(cifra);
  return (
    <div className="rounded-3xl border border-borde bg-white p-6 shadow-suave">
      <p className="font-display text-4xl font-extrabold text-marino sm:text-5xl">
        <Contador valor={cifra.valor} />
        <span className="ml-1.5 text-lg font-semibold text-texto-suave sm:text-xl">de {formatearNumero(cifra.denominador)}</span>
      </p>
      <p className="mt-2 text-sm leading-snug font-medium text-texto">{texto}</p>
      {pct && <p className="mt-2 inline-block rounded-full bg-exito-50 px-2.5 py-0.5 text-xs font-bold text-exito">{pct}</p>}
    </div>
  );
}


export function ResultadosDestacados() {
  const { indicadores } = consolidado2025;
  return (
    <section id="resultados" className="py-12 sm:py-16">
      <Contenedor>
        <EncabezadoSeccion
          antetitulo="Resultados documentados · 2025"
          titulo="Resultados que se pueden verificar"
          resaltado="verificar"
          descripcion={
            <>
              Resultados en Saber 11 de {formatearNumero(indicadores.total)} estudiantes preparados por Preicfes Bertel en
              2025, en instituciones de municipios como Sincelejo, Sahagún, San Marcos y Chinú. Cada cifra muestra su
              base.
            </>
          }
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Revelar>
            <div className="h-full rounded-3xl bg-marino p-6 text-white shadow-tarjeta">
              <p className="font-display text-5xl font-extrabold text-dorado">
                <Contador valor={indicadores.total} />
              </p>
              <p className="mt-2 text-sm leading-snug font-medium text-marino-100">
                estudiantes preparados en 2025 incluidos en el consolidado institucional
              </p>
            </div>
          </Revelar>
          <Revelar retraso={0.06} className="h-full">
            <Indicador cifra={indicadores.sobre300} texto="estudiantes por encima de 300 puntos" />
          </Revelar>
          <Revelar retraso={0.12} className="h-full">
            <Indicador cifra={indicadores.sobre280} texto="estudiantes por encima de 280 puntos" />
          </Revelar>
          <Revelar retraso={0.18} className="h-full">
            <Indicador cifra={indicadores.sobreMediaNacional} texto="estudiantes por encima de la media nacional indicada en el documento" />
          </Revelar>
        </div>


        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <BotonEnlace href="/nuestros-resultados" variante="secundario" iconoFinal={<ArrowRight className="size-4" aria-hidden />}>
            Ver todos los resultados
          </BotonEnlace>
          <p className="max-w-xl text-xs text-texto-suave">
            Fuente: portafolio institucional (consolidado 2025, pág. 21). Los resultados pasados no garantizan resultados
            futuros: cada estudiante y cada prueba son distintos.
          </p>
        </div>
      </Contenedor>
    </section>
  );
}
