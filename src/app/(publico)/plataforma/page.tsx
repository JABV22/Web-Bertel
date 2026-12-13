import { BookOpen, ClipboardCheck, LogIn, MessageSquareText, Settings2, ShieldCheck, Timer, Users } from "lucide-react";
import type { Metadata } from "next";
import { CabeceraPagina } from "@/components/publico/CabeceraPagina";
import { BotonEnlace } from "@/components/ui/Boton";
import { Contenedor } from "@/components/ui/Contenedor";
import { EncabezadoSeccion } from "@/components/ui/EncabezadoSeccion";
import { IconoWhatsApp } from "@/components/ui/IconosMarca";
import { Revelar } from "@/components/ui/Movimiento";
import { rutaWhatsApp } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Plataforma académica: simulacros y resultados",
  description:
    "La plataforma de Preicfes Bertel permite a los estudiantes presentar simulacros con tiempo controlado y guardado de respuestas, y consultar su puntaje estimado y la revisión de cada pregunta.",
  alternates: { canonical: "/plataforma" },
};

/**
 * Solo se describen funciones que la plataforma en producción ofrece hoy
 * (portal /panel, /simulacro, /resultados, /administracion).
 */
const perfiles = [
  {
    titulo: "Estudiantes",
    Icono: ClipboardCheck,
    puntos: [
      "Simulacros tipo Saber 11 asignados por Preicfes Bertel",
      "Tiempo controlado y guardado de cada respuesta",
      "Puntaje estimado de práctica de 0 a 500",
      "Revisión de respuestas correctas, incorrectas y omitidas",
    ],
  },
  {
    titulo: "Docentes",
    Icono: Users,
    puntos: [
      "Revisión de las pruebas que se les asignan",
      "Consulta de los resultados de sus estudiantes",
      "Acceso protegido por rol",
    ],
  },
  {
    titulo: "Administración",
    Icono: Settings2,
    puntos: [
      "Registro de usuarios por invitación",
      "Publicación de pruebas para estudiantes seleccionados",
      "Control de acceso a cada simulacro",
    ],
  },
];

export default function PaginaPlataforma() {
  return (
    <>
      <CabeceraPagina
        migas={[{ etiqueta: "Plataforma" }]}
        antetitulo="Plataforma académica"
        titulo={
          <>
            Practica, mide y <span className="text-marino-600">mejora</span> con seguimiento real
          </>
        }
        descripcion="La plataforma de Preicfes Bertel acompaña la preparación: simulacros con calificación automática, puntaje estimado y revisión de cada pregunta. El acceso es individual y lo entrega Preicfes Bertel al inscribirte."
      >
        <BotonEnlace href="/ingreso" tamano="lg" icono={<LogIn className="size-5" aria-hidden />}>
          Ingresar a la plataforma
        </BotonEnlace>
        <BotonEnlace href={rutaWhatsApp("inscripcion")} externo variante="contorno" tamano="lg" icono={<IconoWhatsApp className="size-5" />}>
          Quiero mi acceso
        </BotonEnlace>
      </CabeceraPagina>

      <section className="pb-14">
        <Contenedor>
          <ul className="grid gap-5 lg:grid-cols-3">
            {perfiles.map(({ titulo, Icono, puntos }, i) => (
              <li key={titulo}>
                <Revelar retraso={i * 0.08} className="h-full rounded-3xl border border-borde bg-white p-6 shadow-suave sm:p-8">
                  <span className="grid size-12 place-items-center rounded-2xl bg-marino text-dorado">
                    <Icono className="size-6" aria-hidden />
                  </span>
                  <h2 className="mt-5 font-display text-xl font-bold">{titulo}</h2>
                  <ul className="mt-4 space-y-2.5 text-sm text-texto">
                    {puntos.map((p) => (
                      <li key={p} className="flex gap-2">
                        <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-dorado-600" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </Revelar>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <EncabezadoSeccion titulo="Diseñada para que nada se pierda" />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { Icono: Timer, t: "Tiempo controlado por el servidor", d: "Recargar la página no reinicia ni extiende el tiempo." },
                { Icono: ShieldCheck, t: "Respuestas protegidas", d: "Las claves nunca llegan al navegador durante la prueba." },
                { Icono: BookOpen, t: "Continuidad", d: "Si se cierra el navegador, retomas el mismo intento con tus respuestas guardadas." },
                { Icono: MessageSquareText, t: "Puntajes honestos", d: "El puntaje es una estimación de práctica, no un resultado oficial del ICFES." },
              ].map(({ Icono, t, d }) => (
                <li key={t} className="rounded-3xl bg-marino-50 p-5">
                  <Icono className="size-6 text-marino-600" aria-hidden />
                  <h3 className="mt-3 font-display font-bold">{t}</h3>
                  <p className="mt-1 text-sm text-texto-suave">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </Contenedor>
      </section>
    </>
  );
}
