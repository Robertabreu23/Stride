import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-secondary">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 py-16 md:flex-row md:py-24 lg:px-8">
        <div className="flex flex-1 flex-col gap-6 text-center md:text-left">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Nueva coleccion 2026
          </p>
          <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-foreground md:text-6xl lg:text-7xl text-balance">
            Eleva tu estilo con cada paso
          </h1>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
            Descubre tennis que combinan rendimiento de elite con un diseno que no pasa desapercibido. Comodidad y estilo, sin compromisos.
          </p>
          <div className="flex flex-col items-center gap-3 sm:flex-row md:items-start">
            <a
              href="#productos"
              className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90"
            >
              Explorar coleccion
            </a>
            <a
              href="#categorias"
              className="inline-flex items-center justify-center rounded-full border border-border bg-background px-8 py-3 text-sm font-semibold text-foreground transition-all hover:bg-secondary"
            >
              Ver categorias
            </a>
          </div>
        </div>
        <div className="relative flex-1">
          <div className="relative aspect-square w-full max-w-lg mx-auto">
            <Image
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800"
              alt="Tennis premium de la nueva coleccion"
              fill
              className="object-cover rounded-2xl"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
