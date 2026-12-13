"use client";

import { Play, RotateCcw } from "lucide-react";
import { useRef, useState } from "react";

/**
 * Video dentro de la pantalla de un celular.
 *
 * Medidas tomadas de public/nosotros/celular.png (296 × 584 px):
 * pantalla en x 17–276 y y 14–570; cámara en x 119–174 y y 18–38.
 * Todo se expresa en porcentajes para que encaje igual a cualquier tamaño.
 * El video (720 × 1280) se muestra completo (object-contain): sus gráficos llegan
 * a los bordes y «cover» los recortaría.
 */
const PANTALLA = { left: "5.743%", top: "2.397%", width: "87.84%", height: "95.38%" };
const CURVA = "15% / 7%";
const CAMARA = { left: "39.23%", top: "0.72%", width: "21.54%", height: "3.77%" };

export function VideoCelular({
  video,
  portada,
  titulo,
}: {
  video: string;
  portada?: string;
  titulo: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [estado, setEstado] = useState<"inicio" | "reproduciendo" | "pausado" | "terminado">("inicio");
  const [error, setError] = useState(false);

  const reproducir = async () => {
    const v = ref.current;
    if (!v) return;
    if (estado === "terminado") v.currentTime = 0;
    try {
      await v.play();
    } catch {
      setError(true);
    }
  };

  const mostrarBoton = estado === "inicio" || estado === "terminado";

  return (
    <figure className="relative mx-auto aspect-[296/584] w-full max-w-[296px] select-none">
      {/* El celular (imagen sin fondo) */}
      {/* eslint-disable-next-line @next/next/no-img-element -- Se muestra a su tamaño original exacto, sin recomprimir. */}
      <img
        src="/nosotros/celular.png"
        alt=""
        width={296}
        height={584}
        className="absolute inset-0 size-full drop-shadow-[0_24px_40px_rgb(13_26_46/.22)]"
        draggable={false}
      />

      {/* Video encajado en la pantalla */}
      <video
        ref={ref}
        className="absolute bg-black object-contain"
        style={{ ...PANTALLA, borderRadius: CURVA }}
        src={video}
        poster={portada}
        controls={!mostrarBoton}
        playsInline
        preload="metadata"
        aria-label={titulo}
        onPlay={() => { setEstado("reproduciendo"); setError(false); }}
        onPause={() => setEstado((e) => (e === "terminado" ? e : "pausado"))}
        onEnded={() => setEstado("terminado")}
        onError={() => setError(true)}
      >
        Tu navegador no puede reproducir este video.
      </video>

      {/* Cámara frontal, por encima del video, como en un celular real */}
      <span aria-hidden className="pointer-events-none absolute rounded-full bg-black" style={CAMARA} />

      {mostrarBoton && (
        <button
          type="button"
          onClick={reproducir}
          aria-label={estado === "terminado" ? `Volver a ver: ${titulo}` : `Reproducir: ${titulo}`}
          className="group absolute grid place-items-center"
          style={{ ...PANTALLA, borderRadius: CURVA }}
        >
          <span className="grid size-[4.5rem] place-items-center rounded-full bg-dorado text-marino shadow-[0_8px_24px_rgb(0_0_0/.35)] transition-transform duration-200 group-hover:scale-110 group-focus-visible:scale-110">
            {estado === "terminado" ? <RotateCcw className="size-8" aria-hidden /> : <Play className="ml-1 size-8 fill-current" aria-hidden />}
          </span>
        </button>
      )}

      {error && (
        <figcaption role="alert" className="absolute inset-x-[8%] bottom-[6%] rounded-xl bg-white/95 p-3 text-center text-sm text-texto-fuerte">
          No se pudo reproducir el video.{" "}
          <a href={video} className="font-semibold text-marino-600 underline">
            Ábrelo aquí
          </a>
          .
        </figcaption>
      )}
    </figure>
  );
}
