import { Building2, Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { CabeceraPagina } from "@/components/publico/CabeceraPagina";
import { FormularioContacto } from "@/components/publico/FormularioContacto";
import { BotonEnlace } from "@/components/ui/Boton";
import { Contenedor } from "@/components/ui/Contenedor";
import { IconoFacebook, IconoInstagram, IconoWhatsApp } from "@/components/ui/IconosMarca";
import { contacto } from "@/config/sitio";
import { numeroVisible, rutaWhatsApp, type InteresWhatsApp } from "@/lib/whatsapp";
import { obtenerContenidoSitio } from "@/services/contenidoPublico";

export const metadata: Metadata = {
  title: "Contacto: habla con un asesor",
  description:
    "Escríbenos por WhatsApp al +57 314 665 5576 o deja tu mensaje. Preicfes Bertel, Calle 28 # 18-31, barrio Majagual, Sincelejo, Sucre. Atención a estudiantes, padres, docentes e instituciones.",
  alternates: { canonical: "/contacto" },
};

const accesos: { titulo: string; texto: string; interes: InteresWhatsApp }[] = [
  { titulo: "Estudiantes", texto: "Programas Presaber y preuniversitarios", interes: "presaber" },
  { titulo: "Padres y acudientes", texto: "Información para tu hijo o hija", interes: "padres" },
  { titulo: "Docentes", texto: "Capacitación y concursos docentes", interes: "docentes" },
];

export default async function PaginaContacto({ searchParams }: PageProps<"/contacto">) {
  const sp = await searchParams;
  const perfil = typeof sp.perfil === "string" ? sp.perfil : undefined;
  const programa = typeof sp.programa === "string" ? sp.programa : undefined;
  const { redes, whatsapp } = await obtenerContenidoSitio();
  const telefonos = [
    { e164: whatsapp.principal, etiqueta: "Principal" },
    { e164: whatsapp.alterno, etiqueta: "Alterno" },
  ];

  return (
    <>
      <CabeceraPagina
        migas={[{ etiqueta: "Contacto" }]}
        antetitulo="Contacto"
        titulo={
          <>
            Hablemos de tu <span className="text-marino-600">preparación</span>
          </>
        }
        descripcion="La forma más rápida es WhatsApp. Si lo prefieres, completa el formulario y te preparamos el mensaje."
      >
        <BotonEnlace href={rutaWhatsApp("asesor")} externo variante="whatsapp" tamano="lg" icono={<IconoWhatsApp className="size-5" />}>
          Escribir por WhatsApp
        </BotonEnlace>
      </CabeceraPagina>

      <section className="pb-12 sm:pb-16">
        <Contenedor className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-5">
            <div className="rounded-3xl bg-marino p-6 text-white sm:p-8">
              <h2 className="font-display text-xl font-bold text-white">Canales de atención</h2>
              <ul className="mt-5 space-y-4 text-sm">
                {telefonos.map((t, i) => (
                  <li key={t.e164} className="flex items-start gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-dorado">
                      <Phone className="size-5" aria-hidden />
                    </span>
                    <span>
                      <span className="block text-marino-200">WhatsApp {t.etiqueta.toLowerCase()}</span>
                      <a href={rutaWhatsApp("asesor", i === 0 ? "principal" : "alterno")} target="_blank" rel="noopener noreferrer" className="font-display text-base font-semibold text-white hover:text-dorado">
                        {numeroVisible(t.e164)}
                      </a>
                      {i === 0 && <span className="ml-2 rounded-full bg-dorado px-2 py-0.5 text-xs font-bold text-marino">Principal</span>}
                    </span>
                  </li>
                ))}
                <li className="flex items-start gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-dorado">
                    <Mail className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-marino-200">Correo</span>
                    <a href={`mailto:${contacto.correo}`} className="font-semibold break-all text-white hover:text-dorado">
                      {contacto.correo}
                    </a>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-dorado">
                    <MapPin className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-marino-200">Ubicación</span>
                    <a
                      href={contacto.mapa.enlace}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:text-dorado"
                    >
                      {contacto.direccion}, {contacto.departamento}, {contacto.pais}
                    </a>
                  </span>
                </li>
              </ul>
              {(redes.facebook || redes.instagram) && (
                <div className="mt-6 flex gap-3 border-t border-white/10 pt-5">
                  {redes.facebook && (
                    <a href={redes.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid size-11 place-items-center rounded-full bg-white/10 hover:bg-dorado hover:text-marino">
                      <IconoFacebook className="size-5" />
                    </a>
                  )}
                  {redes.instagram && (
                    <a href={redes.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid size-11 place-items-center rounded-full bg-white/10 hover:bg-dorado hover:text-marino">
                      <IconoInstagram className="size-5" />
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className="rounded-3xl border border-borde bg-white p-6 shadow-suave">
              <h2 className="font-display text-lg font-bold">Escríbenos según tu caso</h2>
              <ul className="mt-4 space-y-2.5">
                {accesos.map((a) => (
                  <li key={a.titulo}>
                    <a
                      href={rutaWhatsApp(a.interes)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 rounded-2xl bg-fondo px-4 py-3 transition-colors hover:bg-marino-50"
                    >
                      <span>
                        <span className="block font-display font-semibold text-texto-fuerte">{a.titulo}</span>
                        <span className="block text-xs text-texto-suave">{a.texto}</span>
                      </span>
                      <IconoWhatsApp className="size-6 shrink-0 text-whatsapp" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Canal diferenciado para instituciones */}
            <div className="rounded-3xl border-2 border-dorado bg-dorado-50 p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-dorado text-marino">
                  <Building2 className="size-5" aria-hidden />
                </span>
                <h2 className="font-display text-lg font-bold">Instituciones y secretarías</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-texto">
                Rectores, coordinadores y secretarías de educación: solicita una propuesta institucional con diagnóstico,
                pruebas por periodo, capacitación docente y material pedagógico.
              </p>
              <BotonEnlace href={rutaWhatsApp("instituciones")} externo variante="secundario" className="mt-4 w-full sm:w-auto" icono={<IconoWhatsApp className="size-5" />}>
                Solicitar propuesta institucional
              </BotonEnlace>
            </div>

            <p className="flex items-start gap-2 px-1 text-xs text-texto-suave">
              <Clock className="size-4 shrink-0" aria-hidden />
              Te respondemos por WhatsApp. Los horarios de atención se confirman con el asesor.
            </p>
          </div>

          <div id="formulario" className="rounded-[2rem] border border-borde bg-white p-6 shadow-tarjeta sm:p-10">
            <h2 className="font-display text-2xl font-bold">Déjanos tu mensaje</h2>
            <p className="mt-2 text-sm text-texto-suave">Al enviarlo se abre WhatsApp con tu mensaje listo para un asesor.</p>
            <div className="mt-8">
              <FormularioContacto perfilInicial={perfil} programaInicial={programa} />
            </div>
          </div>
        </Contenedor>
      </section>

      <section id="ubicacion" aria-labelledby="titulo-ubicacion" className="pb-14">
        <Contenedor>
          <div className="grid overflow-hidden rounded-3xl border border-borde bg-white shadow-suave lg:grid-cols-[0.85fr_1.15fr]">
            <div className="flex flex-col justify-center gap-5 p-6 sm:p-10">
              <span className="grid size-12 place-items-center rounded-2xl bg-marino text-dorado">
                <MapPin className="size-6" aria-hidden />
              </span>
              <div>
                <h2 id="titulo-ubicacion" className="font-display text-2xl font-bold">
                  Cómo llegar
                </h2>
                <p className="mt-2 leading-relaxed text-texto">
                  {contacto.direccion}, {contacto.departamento}, {contacto.pais}.
                </p>
              </div>
              <BotonEnlace
                href={contacto.mapa.enlace}
                externo
                variante="secundario"
                className="w-full sm:w-auto sm:self-start"
                icono={<ExternalLink className="size-5" aria-hidden />}
              >
                Abrir en Google Maps
              </BotonEnlace>
            </div>
            <div className="relative min-h-80 bg-marino-50 lg:min-h-[26rem]">
              <iframe
                src={contacto.mapa.insertar}
                title="Mapa de la sede de Preicfes Bertel en Sincelejo"
                className="absolute inset-0 size-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </Contenedor>
      </section>
    </>
  );
}
