export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-3">
            <h3 className="font-serif text-xl font-bold text-foreground">STRIDE</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Tennis premium para quienes no se conforman con menos. Estilo y rendimiento en cada paso.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Tienda
            </h4>
            <nav className="flex flex-col gap-2">
              <a href="#productos" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Todos los productos
              </a>
              <a href="#categorias" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Running
              </a>
              <a href="#categorias" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Casual
              </a>
              <a href="#categorias" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Deportivo
              </a>
            </nav>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Soporte
            </h4>
            <nav className="flex flex-col gap-2">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Envios y devoluciones
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Guia de tallas
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Contacto
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Preguntas frecuentes
              </a>
            </nav>
          </div>
        </div>
        <div className="mt-10 border-t border-border pt-6">
          <p className="text-center text-xs text-muted-foreground">
            {"2026 STRIDE. Todos los derechos reservados."}
          </p>
        </div>
      </div>
    </footer>
  )
}
