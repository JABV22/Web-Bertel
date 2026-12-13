import Link from "next/link";
import { TriangleAlert } from "lucide-react";
import { CabeceraPagina } from "@/components/publico/CabeceraPagina";
import { Contenedor } from "@/components/ui/Contenedor";
import { contacto, entidad, marca } from "@/config/sitio";

export interface SeccionLegal {
  titulo: string;
  parrafos?: string[];
  lista?: string[];
  enlaces?: { etiqueta: string; href: string }[];
}

/** Identificación del responsable sin fijar una razón social no confirmada. */
export function textoResponsable(): string {
  const base = `${marca.nombre}, con domicilio en ${contacto.direccion}, ${contacto.departamento}, ${contacto.pais}, correo ${contacto.correo} y teléfono ${contacto.telefonos[0].visible}`;
  return entidad.razonSocialConfirmada
    ? `${entidad.razonSocialConfirmada}${entidad.nitConfirmado ? `, NIT ${entidad.nit}` : ""}, titular de la marca ${base}.`
    : `El titular de la marca ${base}. La razón social y el NIT se publicarán una vez confirmados.`;
}

export function DocumentoLegal({
  titulo,
  migas,
  vigencia,
  secciones,
}: {
  titulo: string;
  migas: string;
  vigencia: string;
  secciones: SeccionLegal[];
}) {
  return (
    <>
      <CabeceraPagina migas={[{ etiqueta: migas }]} titulo={titulo} descripcion={<p>Versión: {vigencia}</p>} />
      <section className="pb-14">
        <Contenedor className="max-w-4xl">
          {!entidad.razonSocialConfirmada && (
            <div role="note" className="mb-8 flex gap-3 rounded-2xl border border-aviso/30 bg-aviso-50 p-4 text-sm text-texto">
              <TriangleAlert className="size-5 shrink-0 text-aviso" aria-hidden />
              <p>
                Documento en borrador, sujeto a revisión jurídica y a la confirmación de la razón social del responsable.
              </p>
            </div>
          )}
          <article className="space-y-9 rounded-[2rem] border border-borde bg-white p-6 shadow-suave sm:p-10">
            {secciones.map((s, i) => (
              <section key={s.titulo} aria-labelledby={`sec-${i}`}>
                <h2 id={`sec-${i}`} className="font-display text-xl font-bold">
                  {i + 1}. {s.titulo}
                </h2>
                {s.parrafos?.map((p) => (
                  <p key={p.slice(0, 30)} className="mt-3 leading-relaxed text-texto">
                    {p}
                  </p>
                ))}
                {s.enlaces && (
                  <ul className="mt-3 space-y-2">
                    {s.enlaces.map(({ etiqueta, href }) => (
                      <li key={href}><Link className="underline" href={href}>{etiqueta}</Link></li>
                    ))}
                  </ul>
                )}
                {s.lista && (
                  <ul className="mt-3 list-disc space-y-1.5 pl-6 leading-relaxed text-texto marker:text-dorado-600">
                    {s.lista.map((l) => (
                      <li key={l.slice(0, 30)}>{l}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </article>
        </Contenedor>
      </section>
    </>
  );
}
