import { contacto, entidad, marca, redes, urlSitio } from "@/config/sitio";
import { servicios } from "@/content/servicios";

/** JSON-LD de la organización. Solo incluye datos confirmados en las fuentes. */
export function DatosOrganizacion() {
  const datos = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": `${urlSitio}/#organizacion`,
    name: marca.nombre,
    url: urlSitio,
    logo: `${urlSitio}/marca/logo-bertel-completo.png`,
    email: contacto.correo,
    telephone: `+${contacto.telefonos[0].e164}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: contacto.direccion,
      addressLocality: contacto.ciudad,
      addressRegion: contacto.departamento,
      addressCountry: "CO",
    },
    geo: { "@type": "GeoCoordinates", latitude: contacto.mapa.latitud, longitude: contacto.mapa.longitud },
    hasMap: contacto.mapa.enlace,
    employee: { "@type": "Person", name: entidad.director.nombre, jobTitle: entidad.director.cargo },
    sameAs: [redes.facebook, redes.instagram].filter(Boolean),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios educativos",
      itemListElement: servicios.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.nombre, description: s.resumen, url: `${urlSitio}/servicios/${s.slug}` },
      })),
    },
  };
  const sitio = {
    "@type": "WebSite",
    "@id": `${urlSitio}/#sitio`,
    name: marca.nombre,
    alternateName: "Preicfés Bertel",
    url: urlSitio,
    inLanguage: "es-CO",
    publisher: { "@id": datos["@id"] },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [sitio, datos] }).replace(/</g, "\\u003c") }} />;
}

/** JSON-LD de preguntas frecuentes para una página de servicio. */
export function DatosPreguntas({ preguntas }: { preguntas: { pregunta: string; respuesta: string }[] }) {
  const datos = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: preguntas.map((p) => ({
      "@type": "Question",
      name: p.pregunta,
      acceptedAnswer: { "@type": "Answer", text: p.respuesta },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, "\\u003c") }} />;
}
