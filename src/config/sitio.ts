/**
 * Configuración institucional centralizada.
 *
 * Todo dato aquí procede del portafolio fusionado (docs/fuentes/PORTAFOLIO.md)
 * o del encargo del propietario. Lo que no está confirmado vale `null` y la
 * interfaz lo oculta: nunca se muestra un dato inventado.
 */

export const marca = {
  /** Grafía en textos. El logotipo conserva su diseño (PREICFÉS). Ver CONF-02. */
  nombre: "Preicfes Bertel",
  nombreCorto: "Bertel",
  lema: "Prepárate hoy para las oportunidades de mañana",
  frasePortafolio:
    "Si quieres tener un año de prosperidad, siembra grano. Si quieres tener 10 años de prosperidad, planta árboles. Si quieres tener 100 años de prosperidad, educa a personas",
} as const;

/**
 * Entidad legal. Las fuentes usan dos denominaciones distintas
 * («INTEGRAL DE ASESORIAS Y SERVICIOS JABA S.A.S» en el cuerpo del portafolio y
 * «INTEGRAL DE ASESORIAS Y SERVICIOS BERTEL S.A.S.» en la firma). Hasta que el
 * propietario confirme cuál corresponde al NIT, los textos legales no fijan
 * ninguna: `razonSocialConfirmada` permanece en `null`.
 */
export const entidad = {
  razonSocialConfirmada: null as string | null,
  denominacionesEnFuentes: [
    "INTEGRAL DE ASESORIAS Y SERVICIOS JABA S.A.S",
    "INTEGRAL DE ASESORIAS Y SERVICIOS BERTEL S.A.S.",
  ],
  nit: "901145246-6",
  nitConfirmado: false,
  aniosTrayectoriaEmpresa: 8,
  director: {
    nombre: "Juan Antonio Bertel Alba",
    cargo: "Director general",
    aniosExperiencia: 19,
  },
} as const;

export const contacto = {
  ciudad: "Sincelejo",
  departamento: "Sucre",
  pais: "Colombia",
  direccion: "Calle 28 # 18-31, barrio Majagual, Sincelejo",
  /** Ficha de Google Maps entregada por el propietario (2026-12-06). */
  mapa: {
    latitud: 9.2975043,
    longitud: -75.3938894,
    enlace:
      "https://www.google.com/maps/place/Preicfes+Bertel/@9.2975043,-75.3938894,17z/data=!4m6!3m5!1s0x8e5915998c3ede77:0xb5b7fd71ba3cef23!8m2!3d9.2975043!4d-75.3938894!16s%2Fg%2F11x_mkdvlc",
    insertar:
      "https://maps.google.com/maps?q=Preicfes%20Bertel%2C%20Cl%2028%20%2318%20-%2031%2C%20Majagual%2C%20Sincelejo%2C%20Sucre&ll=9.2975043,-75.3938894&z=17&hl=es&output=embed",
  },
  correo: "preicfesbertel@hotmail.com",
  telefonos: [
    { etiqueta: "Principal", e164: "573146655576", visible: "+57 314 665 5576" },
    { etiqueta: "Alterno", e164: "573128338590", visible: "+57 312 833 8590" },
  ],
} as const;

/**
 * Redes sociales: el propietario debe suministrar las URL reales.
 * Mientras valgan `null`, los botones no se renderizan.
 */
export const redes: { facebook: string | null; instagram: string | null } = {
  facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || null,
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || null,
};

export const urlSitio = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.preicfesbertel.com").replace(/\/$/, "");

/**
 * Banderas de publicación. Las cifras con discrepancias documentales
 * (docs/VALIDACION_DATOS.md) solo se muestran si el propietario las confirma.
 */
export const publicacion = {
  /** Muestra las posiciones de 2020–2024, cuyo ámbito el portafolio no precisa. */
  mostrarPosicionesHistoricas: false,
  /** Muestra porcentajes del documento que no coinciden con su propio cálculo. */
  mostrarPorcentajesPendientes: false,
  /** Muestra marcadores visibles «fotografía pendiente» en los marcos sin foto. */
  rotularFotosPendientes: process.env.NEXT_PUBLIC_ENTORNO !== "production",
} as const;

export const navegacionPrincipal = [
  { etiqueta: "Inicio", href: "/" },
  { etiqueta: "Servicios", href: "/servicios" },
  { etiqueta: "Nosotros", href: "/nosotros" },
  { etiqueta: "Resultados", href: "/nuestros-resultados" },
  { etiqueta: "Plataforma", href: "/plataforma" },
  { etiqueta: "Contacto", href: "/contacto" },
] as const;
