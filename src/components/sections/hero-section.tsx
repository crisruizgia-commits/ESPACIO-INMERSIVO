import { ArrowRight, Calendar, CheckCircle2, Sparkles } from "lucide-react";
import { DiagnosticForm } from "@/components/diagnostic-form";
import { HERO_IMG } from "@/lib/landing-content";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Museo con instalaciones inmersivas y luz envolvente"
          className="h-full w-full object-cover opacity-40"
          loading="eager"
          referrerPolicy="no-referrer"
          onError={(e) => {
            const el = e.currentTarget as HTMLImageElement;
            el.style.display = "none";
            el.parentElement?.classList.add("img-placeholder");
          }}
        />
        <div className="absolute inset-0 img-fallback opacity-90" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(120deg, var(--navy-deep) 0%, color-mix(in oklab, var(--navy) 75%, transparent) 60%, color-mix(in oklab, var(--navy-deep) 50%, transparent) 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{ background: "var(--gradient-hero-vignette)" }}
        />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-24">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 text-xs font-medium text-accent backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" />
            Especialista en sector cultural · España
          </div>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            Convierte tu museo, galería o espacio cultural en una{" "}
            <span className="bg-gradient-to-r from-accent to-gold-soft bg-clip-text text-transparent">
              experiencia inmersiva
            </span>{" "}
            que dispara la visitación en un 40%
          </h1>

          <p className="mt-5 max-w-xl font-display text-lg font-medium text-accent">
            Sin depender de agencias externas ni perder 25 horas a la semana en planificación.
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/80">
            Diseño e implemento actividades inmersivas con IA para organismos públicos,
            administraciones locales y gestores de espacios culturales — con documentación lista
            para justificar ante convocatorias públicas.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#diagnostico"
              className="shimmer pulse-glow inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.04]"
            >
              Diagnóstico gratuito <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-primary-foreground/40 px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:scale-[1.04] hover:border-accent/60 hover:bg-accent/10"
            >
              <Calendar className="h-4 w-4" /> Agenda una llamada sin compromiso
            </a>
          </div>

          <ul className="mt-8 space-y-2.5 text-sm text-primary-foreground/85">
            {[
              "Rutas y experiencias accesibles con lectura fácil",
              "Acceso por QR, NFC, NaviLens o enlace directo, sin descargar nada",
              "Documentación técnica para justificar ante convocatorias públicas",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div id="diagnostico" className="scroll-mt-24 tilt-card">
          <DiagnosticForm />
        </div>
      </div>
    </section>
  );
}
