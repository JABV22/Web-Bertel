import { NextResponse } from "next/server";
import { enlaceWhatsApp, esInteresWhatsApp } from "@/lib/whatsapp";
import { obtenerContenidoSitio } from "@/services/contenidoPublico";

/**
 * Redirige a la API de clic para chat de WhatsApp con el mensaje del interés
 * y el número vigente (editable desde administración sin tocar código).
 * Solo acepta intereses conocidos: no es un redirector abierto.
 */
export async function GET(request: Request, ctx: RouteContext<"/whatsapp/[interes]">) {
  const { interes } = await ctx.params;
  const { whatsapp } = await obtenerContenidoSitio();
  const linea = new URL(request.url).searchParams.get("linea") === "alterno" ? whatsapp.alterno : whatsapp.principal;
  const destino = enlaceWhatsApp(esInteresWhatsApp(interes) ? interes : "general", linea);
  return NextResponse.redirect(destino, { status: 302, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });
}
