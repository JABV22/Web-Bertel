import { Award, BadgeCheck, Building2, UserRound } from "lucide-react";
import type { Metadata } from "next";
import { LlamadoFinal } from "@/components/inicio/LlamadoFinal";
import { TarjetasIdentidad } from "@/components/inicio/QuienesSomos";
import { Trayectoria } from "@/components/inicio/Trayectoria";
import { CabeceraPagina } from "@/components/publico/CabeceraPagina";
import { VideoCelular } from "@/components/publico/VideoCelular";
import { Contenedor } from "@/components/ui/Contenedor";
import { EncabezadoSeccion } from "@/components/ui/EncabezadoSeccion";
import { Icono } from "@/components/ui/Icono";
import { MarcoFoto } from "@/components/ui/MarcoFoto";
import { Revelar } from "@/components/ui/Movimiento";
import { entidad, marca } from "@/config/sitio";
import { fotos } from "@/content/fotos";
import { componentesIsce, introModeloIntegral, modeloIntegral, politicaCalidad, presentacionEmpresa } from "@/content/institucional";

export const metadata: Metadata = {
  title: "Nosotros: historia, misión, visión y metodología",
  description:
    "Conoce Preicfes Bertel: 8 años de trayectoria empresarial, 19 años de experiencia educativa de su director general, misión, visión, filosofía educativa y modelo integral de formación.",
  alternates: { canonical: "/nosotros" },
};

function SustitutoDirector() {
  return (
    <div className="grid size-full place-items-center bg-gradient-to-br from-marino-50 to-marino-100">
      <span className="grid size-28 place-items-center rounded-full bg-white text-marino shadow-tarjeta">
        <UserRound className="size-14" strokeWidth={1.4} aria-hidden />
      </span>
    </div>
  );
}

export default function PaginaNosotros() {
  return (
    <>
      <CabeceraPagina
        migas={[{ etiqueta: "Nosotros" }]}
        antetitulo="Quiénes somos"
        titulo={
          <>
            Educar con disciplina, método y <span className="text-marino-600">propósito</span>
          </>
        }
        descripcion={
          <>
            <p>{presentacionEmpresa}</p>
            <p className="mt-4 italic">«{marca.frasePortafolio}».</p>
          </>
        }
      />

      <section className="bg-white py-12 sm:py-16">
        <Contenedor className="grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <Revelar desde="izquierda">
            <MarcoFoto
              foto={fotos.director}
              forma="arco"
              className="mx-auto aspect-[4/5] w-full max-w-[340px]"
              tamanos="(min-width: 1024px) 340px, 90vw"
              sustituto={<SustitutoDirector />}
            />
          </Revelar>
          <Revelar>
            <EncabezadoSeccion
              alineacion="izquierda"
              antetitulo="Dirección general"
              titulo={entidad.director.nombre}
              descripcion={
                <p>
                  El Director General cuenta con {entidad.director.aniosExperiencia} años de experiencia en educación y
                  preparación de estudiantes para las pruebas ICFES. Su trayectoria incluye docencia en colegios, docencia
                  universitaria, docencia particular, trabajo independiente y dirección de su propia empresa educativa.
                </p>
              }
            />
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-marino p-5 text-white">
                <dt className="flex items-center gap-2 text-sm text-marino-100">
                  <Award className="size-4 text-dorado" aria-hidden /> Experiencia del director
                </dt>
                <dd className="mt-1 font-display text-3xl font-extrabold text-dorado">{entidad.director.aniosExperiencia} años</dd>
              </div>
              <div className="rounded-2xl bg-dorado p-5 text-marino">
                <dt className="flex items-center gap-2 text-sm text-marino/80">
                  <Building2 className="size-4" aria-hidden /> Trayectoria de la empresa
                </dt>
                <dd className="mt-1 font-display text-3xl font-extrabold">{entidad.aniosTrayectoriaEmpresa} años</dd>
              </div>
            </dl>
          </Revelar>
        </Contenedor>
      </section>

      <section id="video" className="pt-12 pb-2 sm:pt-16 sm:pb-4">
        <Contenedor className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Revelar>
            <EncabezadoSeccion
              alineacion="izquierda"
              antetitulo="En video"
              titulo="Así se vive Preicfes Bertel"
              resaltado="Preicfes Bertel"
              descripcion={<p>Conoce en menos de un minuto cómo es prepararse con nosotros. Dale play y activa el sonido.</p>}
            />
          </Revelar>
          <Revelar retraso={0.1}>
            <VideoCelular
              video="/nosotros/video-bertel.mp4"
              portada="/nosotros/video-portada.jpg"
              titulo="Así se vive Preicfes Bertel"
            />
          </Revelar>
        </Contenedor>
      </section>
      <section id="identidad" className="py-12 sm:py-16">
        <Contenedor>
          <EncabezadoSeccion antetitulo="Identidad institucional" titulo="Misión, visión y filosofía" />
          <div className="mt-8">
            <TarjetasIdentidad completa />
          </div>
          <Revelar className="mt-6">
            <article className="flex flex-col gap-4 rounded-3xl border border-dorado-200 bg-dorado-50 p-6 sm:flex-row sm:p-8">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-dorado text-marino">
                <BadgeCheck className="size-6" aria-hidden />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold">Política de calidad</h3>
                <p className="mt-2 leading-relaxed text-texto">{politicaCalidad}</p>
              </div>
            </article>
          </Revelar>
        </Contenedor>
      </section>

      <Trayectoria />

      <section id="metodologia" className="bg-white py-12 sm:py-16">
        <Contenedor>
          <EncabezadoSeccion
            antetitulo="Metodología"
            titulo="Un modelo integral de formación"
            resaltado="integral"
            descripcion={introModeloIntegral}
          />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {modeloIntegral.map((m, i) => (
              <li key={m.titulo}>
                <Revelar retraso={i * 0.07} className="flex h-full flex-col items-center rounded-3xl border border-borde bg-fondo p-6 text-center">
                  <span className="grid size-14 place-items-center rounded-2xl bg-marino text-dorado">
                    <Icono nombre={m.icono} className="size-7" />
                  </span>
                  <span className="mt-4 font-display text-sm font-bold text-dorado-700">Dimensión {i + 1}</span>
                  <h3 className="mt-1 font-display text-lg font-bold">{m.titulo}</h3>
                </Revelar>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <EncabezadoSeccion
              antetitulo="Mejoramiento continuo"
              titulo="Trabajamos de la mano con el ISCE"
              descripcion="La educación es el pasaporte al futuro. Construimos nuestras herramientas pensando en las necesidades de cada asignatura y en los componentes del Índice Sintético de Calidad Educativa."
            />
            <ol className="mt-10 grid gap-4 md:grid-cols-2">
              {componentesIsce.map((c, i) => (
                <li key={c.titulo}>
                  <Revelar retraso={(i % 2) * 0.07} className="flex h-full gap-4 rounded-3xl border border-borde bg-white p-6 shadow-suave">
                    <span className="font-display text-3xl font-extrabold text-dorado">0{i + 1}</span>
                    <div>
                      <h3 className="font-display text-lg font-bold">{c.titulo}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-texto-suave">{c.texto}</p>
                    </div>
                  </Revelar>
                </li>
              ))}
            </ol>
          </div>
        </Contenedor>
      </section>

      <LlamadoFinal />
    </>
  );
}
