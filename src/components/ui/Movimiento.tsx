"use client";

import { animate, motion, MotionConfig, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { formatearNumero } from "@/lib/utils";

/** Respeta `prefers-reduced-motion` en todas las animaciones de motion. */
export function ProveedorMovimiento({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Aparición progresiva al entrar en pantalla. El contenido existe en el HTML desde el inicio. */
export function Revelar({
  children,
  retraso = 0,
  className,
  desde = "abajo",
}: {
  children: ReactNode;
  retraso?: number;
  className?: string;
  desde?: "abajo" | "izquierda" | "derecha";
}) {
  // Mismo estado inicial en servidor y cliente (evita errores de hidratación). Con
  // movimiento reducido, MotionConfig reducedMotion="user" anula el desplazamiento.
  const desplazamiento = desde === "abajo" ? { y: 24 } : { x: desde === "izquierda" ? -28 : 28 };
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...desplazamiento }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.6, delay: retraso, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Contador animado. Solo para cifras verificadas; con movimiento reducido muestra el valor final. */
export function Contador({ valor, decimales = 0, className }: { valor: number; decimales?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const reducir = useReducedMotion();
  // Sin JavaScript o antes de entrar en pantalla se muestra el valor final.
  const [mostrado, setMostrado] = useState(valor);

  useEffect(() => {
    if (!visible || reducir) return;
    const control = animate(0, valor, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setMostrado(v),
    });
    return () => {
      control.stop();
      setMostrado(valor);
    };
  }, [visible, reducir, valor]);

  const factor = 10 ** decimales;
  return (
    <span ref={ref} className={className}>
      {formatearNumero(Math.round(mostrado * factor) / factor, decimales)}
    </span>
  );
}
