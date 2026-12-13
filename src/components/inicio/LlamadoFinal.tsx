import { MessageSquareText } from "lucide-react";
import Image from "next/image";
import { BotonEnlace } from "@/components/ui/Boton";
import { Contenedor } from "@/components/ui/Contenedor";
import { IconoWhatsApp } from "@/components/ui/IconosMarca";
import { Revelar } from "@/components/ui/Movimiento";
import { rutaWhatsApp } from "@/lib/whatsapp";

export function LlamadoFinal() {
  return (
    <section className="py-12 sm:py-16">
      <Contenedor>
        <Revelar>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-dorado px-6 py-14 text-center shadow-tarjeta sm:px-12 lg:py-14">
            <div aria-hidden className="absolute -top-16 -left-16 size-64 rounded-full bg-white/25" />
            <div aria-hidden className="absolute -right-20 -bottom-24 size-80 rounded-full bg-dorado-600/40" />
            <div className="relative mx-auto max-w-3xl">
              {/* Logo a color completo sobre placa blanca: la «P» dorada no se distingue sobre el fondo dorado. */}
              <span className="mx-auto mb-7 inline-flex rounded-2xl bg-white px-4 py-3 shadow-tarjeta">
                <Image
                  src="/marca/logo-bertel-monograma.png"
                  alt="Preicfes Bertel"
                  width={441}
                  height={369}
                  className="h-11 w-auto sm:h-12"
                />
              </span>
              <h2 className="font-display text-3xl leading-tight font-extrabold text-marino sm:text-4xl lg:text-5xl">
                Tu futuro no se define por una sola prueba. Pero prepararte bien puede abrirte nuevas oportunidades.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base font-medium text-marino/80 sm:text-lg">
                El próximo resultado comienza con la preparación de hoy. Cuéntanos qué necesitas y te orientamos.
              </p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <BotonEnlace
                  href={rutaWhatsApp("asesor")}
                  externo
                  variante="secundario"
                  tamano="lg"
                  icono={<IconoWhatsApp className="size-5" />}
                >
                  Hablar con un asesor
                </BotonEnlace>
                <BotonEnlace href="/contacto" variante="claro" tamano="lg" icono={<MessageSquareText className="size-5" aria-hidden />}>
                  Dejar un mensaje
                </BotonEnlace>
              </div>
            </div>
          </div>
        </Revelar>
      </Contenedor>
    </section>
  );
}
