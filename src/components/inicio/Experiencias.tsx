import { Contenedor } from "@/components/ui/Contenedor";
import { EncabezadoSeccion } from "@/components/ui/EncabezadoSeccion";
import { Revelar } from "@/components/ui/Movimiento";
import { obtenerContenidoSitio } from "@/services/contenidoPublico";

/**
 * Testimonios autorizados (encargo §11). Las cifras por institución ya están en
 * /resultados, así que este bloque solo aparece cuando administración publica
 * testimonios con su referencia de autorización.
 */
export async function Experiencias() {
  const { testimonios } = await obtenerContenidoSitio();
  if (testimonios.length === 0) return null;

  return (
    <section id="experiencias" className="relative overflow-hidden bg-gradient-to-br from-marino-700 via-marino-600 to-marino-500 py-12 sm:py-16">
      <div aria-hidden className="absolute -right-24 -bottom-24 size-96 rounded-full bg-dorado/15 blur-3xl" />
      <Contenedor className="relative">
        <EncabezadoSeccion tono="oscuro" antetitulo="Testimonios" titulo="Lo que dicen de nuestro proceso" resaltado="nuestro proceso" />
        <ul className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {testimonios.map((t, i) => (
            <li key={t.id}>
              <Revelar retraso={(i % 3) * 0.07} className="h-full">
                <figure className="h-full rounded-3xl bg-white p-6 shadow-flotante">
                  <blockquote className="text-texto">«{t.texto}»</blockquote>
                  <figcaption className="mt-4 font-display text-sm font-bold text-marino">
                    {t.nombre}
                    {t.anio && <span className="font-normal text-texto-suave"> · {t.anio}</span>}
                  </figcaption>
                </figure>
              </Revelar>
            </li>
          ))}
        </ul>
      </Contenedor>
    </section>
  );
}
