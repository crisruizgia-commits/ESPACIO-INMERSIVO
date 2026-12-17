import { Link } from "@tanstack/react-router";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary font-display text-lg font-semibold text-primary-foreground shadow-[var(--shadow-soft)]">
            I
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-primary">
            Inclus<span className="text-accent">IA</span> Experience
          </span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
          <a href="#diagnostico" className="transition-colors hover:text-primary">
            Diagnóstico
          </a>
          <a href="#casos" className="transition-colors hover:text-primary">
            Casos
          </a>
          <a href="#fondos" className="transition-colors hover:text-primary">
            Fondos
          </a>
          <a href="#proceso" className="transition-colors hover:text-primary">
            Proceso
          </a>
        </nav>
        <a
          href="#contacto"
          className="rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground shadow-[var(--shadow-soft)] transition-transform hover:scale-[1.04]"
        >
          Hablar con un especialista
        </a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-primary-foreground/10 bg-primary text-primary-foreground">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{ background: "var(--gradient-hero-vignette)" }}
      />
      <div className="relative mx-auto max-w-6xl px-5 py-14">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent font-display text-lg font-semibold text-primary">
                I
              </span>
              <span className="font-display text-xl font-semibold">
                Inclus<span className="text-accent">IA</span> Experience
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">
              Experiencias inmersivas con IA para museos, bodegas, centros culturales y espacios
              públicos. Documentación lista para fondos europeos.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-12 gap-y-2.5 text-sm text-primary-foreground/80">
            <a href="#diagnostico" className="transition-colors hover:text-accent">
              Diagnóstico
            </a>
            <a href="#casos" className="transition-colors hover:text-accent">
              Ejemplos
            </a>
            <a href="#fondos" className="transition-colors hover:text-accent">
              Fondos europeos
            </a>
            <a href="#proceso" className="transition-colors hover:text-accent">
              Proceso
            </a>
            <a href="#contacto" className="transition-colors hover:text-accent">
              Agenda una llamada
            </a>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/55 md:flex-row md:justify-between">
          <p>
            © {new Date().getFullYear()} InclusIA Experience · Especialista en transformación
            digital cultural
          </p>
          <p>
            🔒 Confidencialidad · 🏛️ Administraciones públicas · 📋 Documentación para convocatorias
          </p>
        </div>
      </div>
    </footer>
  );
}
