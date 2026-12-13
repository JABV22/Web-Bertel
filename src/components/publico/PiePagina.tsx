import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Contenedor } from "@/components/ui/Contenedor";
import { IconoFacebook, IconoInstagram, IconoWhatsApp } from "@/components/ui/IconosMarca";
import { contacto, entidad, marca, navegacionPrincipal } from "@/config/sitio";
import { servicios } from "@/content/servicios";
import { numeroVisible, rutaWhatsApp } from "@/lib/whatsapp";
import { obtenerContenidoSitio } from "@/services/contenidoPublico";
import { Logo } from "./Logo";

const enlacesLegales = [
  { etiqueta: "Política de privacidad", href: "/privacidad" },
  { etiqueta: "Tratamiento de datos personales", href: "/tratamiento-de-datos" },
  { etiqueta: "Términos y condiciones de uso", href: "/terminos" },
  { etiqueta: "Política de cookies", href: "/cookies" },
  { etiqueta: "Aviso legal", href: "/aviso-legal" },
];

function TituloColumna({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-4 font-display text-sm font-semibold tracking-[0.12em] text-dorado uppercase">{children}</h2>;
}

export async function PiePagina() {
  const anio = new Date().getFullYear();
  const { redes, whatsapp } = await obtenerContenidoSitio();
  const telefonos = [
    { e164: whatsapp.principal, etiqueta: "Principal" },
    { e164: whatsapp.alterno, etiqueta: "Alterno" },
  ];
  const botonesSociales = [
    { etiqueta: "WhatsApp", href: rutaWhatsApp("general"), Icono: IconoWhatsApp },
    ...(redes.facebook ? [{ etiqueta: "Facebook", href: redes.facebook, Icono: IconoFacebook }] : []),
    ...(redes.instagram ? [{ etiqueta: "Instagram", href: redes.instagram, Icono: IconoInstagram }] : []),
  ];

  return (
    <footer className="relative overflow-hidden bg-marino-950 text-marino-100">
      <div aria-hidden className="absolute -top-40 -right-32 size-96 rounded-full bg-marino-700/40 blur-3xl" />
      <div aria-hidden className="absolute -bottom-40 -left-24 size-80 rounded-full bg-dorado/10 blur-3xl" />
      <Contenedor className="relative grid gap-12 pt-12 pb-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div className="max-w-sm">
          <Logo claro />
          <p className="mt-5 text-sm leading-relaxed text-marino-200">
            {entidad.aniosTrayectoriaEmpresa} años trabajando por la calidad educativa de instituciones y municipios, con
            el respaldo de {entidad.director.aniosExperiencia} años de experiencia educativa de nuestro director general.
          </p>
          <ul className="mt-6 flex gap-3" aria-label="Canales de contacto">
            {botonesSociales.map(({ etiqueta, href, Icono }) => (
              <li key={etiqueta}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${etiqueta} de ${marca.nombre}`}
                  className="inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-dorado hover:text-marino"
                >
                  <Icono className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Servicios">
          <TituloColumna>Servicios</TituloColumna>
          <ul className="space-y-0.5 text-sm xl:space-y-2.5">
            {servicios.map((s) => (
              <li key={s.slug}>
                <Link href={`/servicios/${s.slug}`} className="inline-block py-2 transition-colors hover:text-dorado xl:py-0">
                  {s.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Navegación del pie">
          <TituloColumna>Navegación</TituloColumna>
          <ul className="space-y-0.5 text-sm xl:space-y-2.5">
            {navegacionPrincipal.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="inline-block py-2 transition-colors hover:text-dorado xl:py-0">
                  {n.etiqueta}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/ingreso" className="inline-block py-2 transition-colors hover:text-dorado xl:py-0">
                Ingresar a la plataforma
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <TituloColumna>Contacto</TituloColumna>
          <address className="space-y-3 text-sm not-italic">
            {telefonos.map((t) => (
              <p key={t.e164} className="flex items-start gap-2.5">
                <Phone className="mt-0.5 size-4 shrink-0 text-dorado" aria-hidden />
                <span>
                  <a href={`tel:+${t.e164}`} className="hover:text-dorado">
                    {numeroVisible(t.e164)}
                  </a>
                  <span className="text-marino-200"> · {t.etiqueta}</span>
                </span>
              </p>
            ))}
            <p className="flex items-start gap-2.5">
              <Mail className="mt-0.5 size-4 shrink-0 text-dorado" aria-hidden />
              <a href={`mailto:${contacto.correo}`} className="break-all hover:text-dorado">
                {contacto.correo}
              </a>
            </p>
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-dorado" aria-hidden />
              <span>
                {contacto.direccion}, {contacto.departamento}, {contacto.pais}
              </span>
            </p>
          </address>
        </div>
      </Contenedor>

      <div className="relative border-t border-white/10">
        <Contenedor className="flex flex-col gap-4 py-6 text-xs text-marino-200 md:flex-row md:items-center md:justify-between">
          <p>
            © {anio} {marca.nombre}. Todos los derechos reservados.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {enlacesLegales.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-2 hover:text-dorado xl:py-0">
                  {l.etiqueta}
                </Link>
              </li>
            ))}
          </ul>
        </Contenedor>
      </div>
    </footer>
  );
}
