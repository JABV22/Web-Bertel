"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";
import { useForm, type FieldError } from "react-hook-form";
import { Boton, BotonEnlace } from "@/components/ui/Boton";
import { IconoWhatsApp } from "@/components/ui/IconosMarca";
import { contacto } from "@/config/sitio";
import { cn } from "@/lib/utils";
import { enlaceWhatsApp } from "@/lib/whatsapp";
import { esquemaContacto, programasInteres, tiposInteresado, type DatosContacto } from "@/validations/contacto";

/**
 * El formulario no guarda datos en ningún servidor: arma el mensaje con lo que
 * escribió la persona y lo abre en WhatsApp con la línea principal de Bertel.
 * (Decisión del propietario, 2026-11-29: la base de datos de producción solo
 * contiene la plataforma de simulacros.)
 */
type ResultadoContacto = { estado: "listo"; whatsapp: string };

function mensajeWhatsApp(d: DatosContacto) {
  const tipo = tiposInteresado.find((t) => t.valor === d.tipoInteresado)?.etiqueta ?? d.tipoInteresado;
  const prog = programasInteres.find((p) => p.valor === d.programa)?.etiqueta ?? d.programa;
  const partes = [
    `Hola, soy ${d.nombre.trim()} (${tipo.toLowerCase()}). Me interesa: ${prog}.`,
    d.mensaje?.trim(),
    `Mi WhatsApp: ${d.whatsapp.trim()}.`,
    d.correo?.trim() ? `Correo: ${d.correo.trim()}.` : "",
  ];
  return partes.filter(Boolean).join(" ");
}

const claseCampo =
  "mt-1.5 block h-12 w-full rounded-2xl border bg-white px-4 text-[0.95rem] text-texto-fuerte shadow-suave outline-none transition-colors placeholder:text-texto-suave/70 focus:border-marino-500 focus:ring-4 focus:ring-marino-100";

function Campo({
  id,
  etiqueta,
  opcional,
  error,
  children,
  ayuda,
}: {
  id: string;
  etiqueta: string;
  opcional?: boolean;
  error?: FieldError;
  children: React.ReactNode;
  ayuda?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="font-display text-sm font-semibold text-texto-fuerte">
        {etiqueta}
        {opcional && <span className="ml-1 font-sans font-normal text-texto-suave">(opcional)</span>}
      </label>
      {children}
      {ayuda && !error && (
        <p id={`${id}-ayuda`} className="mt-1 text-xs text-texto-suave">
          {ayuda}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-error">
          <CircleAlert className="size-4 shrink-0" aria-hidden />
          {error.message}
        </p>
      )}
    </div>
  );
}

export function FormularioContacto({ perfilInicial, programaInicial }: { perfilInicial?: string; programaInicial?: string }) {
  const base = useId();
  const [resultado, setResultado] = useState<ResultadoContacto | null>(null);
  // Marca de tiempo del momento en que se montó el formulario (antispam).
  const [cargadoEn] = useState(() => Date.now());
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DatosContacto>({
    resolver: zodResolver(esquemaContacto),
    mode: "onTouched",
    defaultValues: {
      nombre: "",
      whatsapp: "",
      correo: "",
      tipoInteresado: tiposInteresado.some((t) => t.valor === perfilInicial) ? perfilInicial : "",
      programa: programasInteres.some((p) => p.valor === programaInicial) ? programaInicial : "",
      mensaje: "",
      sitioWeb: "",
      cargadoEn,
    },
  });

  const enviar = handleSubmit((datos) => {
    // Campo trampa lleno: casi siempre un bot. No se abre nada.
    if (datos.sitioWeb) return;
    const whatsapp = enlaceWhatsApp({ mensaje: mensajeWhatsApp(datos) }, contacto.telefonos[0].e164);
    setResultado({ estado: "listo", whatsapp });
    reset();
    // Si el navegador bloquea la ventana emergente, queda el botón visible.
    window.open(whatsapp, "_blank", "noopener,noreferrer");
  });

  if (resultado?.estado === "listo") {
    return (
      <div role="status" className="rounded-3xl border border-exito/30 bg-exito-50 p-8 text-center">
        <CircleCheck className="mx-auto size-12 text-exito" aria-hidden />
        <h3 className="mt-4 font-display text-2xl font-bold">Tu mensaje está listo</h3>
        <p className="mx-auto mt-2 max-w-md text-texto">
          Lo abrimos en WhatsApp para que lo envíes a un asesor de Preicfes Bertel. Si no se abrió, usa el botón.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <BotonEnlace href={resultado.whatsapp} externo variante="whatsapp" icono={<IconoWhatsApp className="size-5" />}>
            Abrir WhatsApp
          </BotonEnlace>
          <Boton variante="fantasma" onClick={() => setResultado(null)}>
            Escribir otro mensaje
          </Boton>
        </div>
      </div>
    );
  }

  const id = (c: string) => `${base}-${c}`;
  const descr = (c: keyof DatosContacto) => (errors[c] ? `${id(c)}-error` : undefined);

  return (
    <form onSubmit={enviar} noValidate className="space-y-5" aria-describedby={`${base}-nota`}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Campo id={id("nombre")} etiqueta="Nombre completo" error={errors.nombre}>
          <input
            id={id("nombre")}
            autoComplete="name"
            aria-invalid={!!errors.nombre}
            aria-describedby={descr("nombre")}
            className={cn(claseCampo, errors.nombre ? "border-error" : "border-borde")}
            {...register("nombre")}
          />
        </Campo>
        <Campo id={id("whatsapp")} etiqueta="WhatsApp" error={errors.whatsapp} ayuda="Celular de 10 dígitos.">
          <input
            id={id("whatsapp")}
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="300 123 4567"
            aria-invalid={!!errors.whatsapp}
            aria-describedby={descr("whatsapp") ?? `${id("whatsapp")}-ayuda`}
            className={cn(claseCampo, errors.whatsapp ? "border-error" : "border-borde")}
            {...register("whatsapp")}
          />
        </Campo>
      </div>

      <Campo id={id("correo")} etiqueta="Correo electrónico" opcional error={errors.correo}>
        <input
          id={id("correo")}
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.correo}
          aria-describedby={descr("correo")}
          className={cn(claseCampo, errors.correo ? "border-error" : "border-borde")}
          {...register("correo")}
        />
      </Campo>

      <div className="grid gap-5 sm:grid-cols-2">
        <Campo id={id("tipo")} etiqueta="¿Quién eres?" error={errors.tipoInteresado}>
          <select
            id={id("tipo")}
            aria-invalid={!!errors.tipoInteresado}
            aria-describedby={descr("tipoInteresado")}
            className={cn(claseCampo, "cursor-pointer", errors.tipoInteresado ? "border-error" : "border-borde")}
            {...register("tipoInteresado")}
          >
            <option value="" disabled>
              Elige una opción
            </option>
            {tiposInteresado.map((t) => (
              <option key={t.valor} value={t.valor}>
                {t.etiqueta}
              </option>
            ))}
          </select>
        </Campo>
        <Campo id={id("programa")} etiqueta="Programa de interés" error={errors.programa}>
          <select
            id={id("programa")}
            aria-invalid={!!errors.programa}
            aria-describedby={descr("programa")}
            className={cn(claseCampo, "cursor-pointer", errors.programa ? "border-error" : "border-borde")}
            {...register("programa")}
          >
            <option value="" disabled>
              Elige un programa
            </option>
            {programasInteres.map((p) => (
              <option key={p.valor} value={p.valor}>
                {p.etiqueta}
              </option>
            ))}
          </select>
        </Campo>
      </div>

      <Campo id={id("mensaje")} etiqueta="Mensaje" opcional error={errors.mensaje}>
        <textarea
          id={id("mensaje")}
          rows={4}
          aria-invalid={!!errors.mensaje}
          aria-describedby={descr("mensaje")}
          className={cn(claseCampo, "h-auto py-3", errors.mensaje ? "border-error" : "border-borde")}
          {...register("mensaje")}
        />
      </Campo>

      {/* Campo trampa: invisible para personas, visible para bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={id("sitio")}>No completes este campo</label>
        <input id={id("sitio")} tabIndex={-1} autoComplete="off" {...register("sitioWeb")} />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-fondo p-4 text-sm leading-relaxed text-texto">
          <input
            type="checkbox"
            aria-invalid={!!errors.aceptaDatos}
            aria-describedby={descr("aceptaDatos")}
            className="mt-0.5 size-5 shrink-0 cursor-pointer accent-marino"
            {...register("aceptaDatos")}
          />
          <span>
            Autorizo el tratamiento de mis datos personales para ser contactado sobre mi solicitud, de acuerdo con la{" "}
            <Link href="/tratamiento-de-datos" className="font-semibold text-marino-600 underline" target="_blank">
              política de tratamiento de datos
            </Link>
            . Si soy menor de edad, cuento con la autorización de mi padre, madre o acudiente.
          </span>
        </label>
        {errors.aceptaDatos && (
          <p id={`${id("aceptaDatos")}-error`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-error">
            <CircleAlert className="size-4 shrink-0" aria-hidden />
            {errors.aceptaDatos.message}
          </p>
        )}
      </div>

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Boton
          type="submit"
          tamano="lg"
          disabled={isSubmitting}
          className="w-full sm:w-auto"
          icono={isSubmitting ? <LoaderCircle className="size-5 animate-spin" aria-hidden /> : <Send className="size-5" aria-hidden />}
        >
          {isSubmitting ? "Preparando…" : "Enviar por WhatsApp"}
        </Boton>
        <p id={`${base}-nota`} className="text-xs text-texto-suave">
          Tu mensaje se envía por WhatsApp; este sitio no guarda tus datos.
        </p>
      </div>
    </form>
  );
}
