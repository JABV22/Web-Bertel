type LoadingSkeletonProps = { variant?: "page" | "portal" };

export function LoadingSkeleton({ variant = "page" }: LoadingSkeletonProps) {
  const portal = variant === "portal";
  const bar = "rounded-lg bg-bertel-azul/10";
  return (
    <section
      aria-busy="true"
      className={portal ? "contenido py-8" : "mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16"}
    >
      <p className="sr-only" role="status">Cargando contenido de Bertel…</p>
      <div aria-hidden="true" className="space-y-6 motion-safe:animate-pulse">
        <div className={bar + " h-4 w-28"} />
        <div className={bar + " h-10 w-4/5 max-w-xl sm:h-12"} />
        <div className="space-y-3">
          <div className={bar + " h-4 w-full max-w-lg"} />
          <div className={bar + " h-4 w-3/5 max-w-sm"} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="space-y-4 rounded-2xl border border-borde bg-superficie p-5">
              <div className={bar + (portal ? " h-8 w-16" : " h-24 w-full")} />
              <div className={bar + " h-5 w-2/3"} />
              <div className={bar + " h-4 w-full"} />
              <div className={bar + " h-4 w-1/2"} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
