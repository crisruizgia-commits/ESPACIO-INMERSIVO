import { Building2, Calendar, Coins, FileText, MessageCircle } from "lucide-react";

export function FinalCtaSection({ onBook }: { onBook: () => void }) {
  return (
    <section id="contacto" className="relative overflow-hidden bg-primary text-primary-foreground">
      <div
        className="pointer-events-none absolute inset-0 opacity-50 gradient-anim"
        style={{ background: "var(--gradient-navy)" }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{ background: "var(--gradient-hero-vignette)" }}
      />
      <div className="relative mx-auto max-w-4xl px-5 py-20 text-center">
        <p className="eyebrow text-accent">El siguiente paso</p>
        <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl">
          Tu espacio cultural merece estar lleno. El público lo está esperando. Los fondos existen.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-primary-foreground/85">
          Si has llegado hasta aquí, es porque sabes que tu espacio puede ser mucho más de lo que es
          ahora. El público joven puede volver. La administración puede financiarlo. No tienes que
          seguir haciendo todo de forma manual, semana tras semana.
        </p>

        <div className="mx-auto mt-8 grid max-w-2xl gap-4 sm:grid-cols-2">
          <a
            href="https://wa.me/34605044352?text=Hola%2C%20quiero%20saber%20cómo%20puedo%20implementar%20una%20experiencia%20inmersiva%20en%20mi%20espacio%20cultural."
            target="_blank"
            rel="noopener noreferrer"
            className="shimmer flex flex-col items-center gap-1 rounded-2xl bg-forest px-6 py-5 text-background shadow-[var(--shadow-card)] transition-all hover:scale-[1.04] hover:shadow-[var(--shadow-elevated)]"
          >
            <MessageCircle className="h-6 w-6" />
            <span className="font-display text-base font-semibold">
              Hablemos por WhatsApp ahora
            </span>
            <span className="text-xs opacity-80">
              Respondo en menos de 2 horas en días laborables
            </span>
          </a>

          <button
            onClick={onBook}
            className="shimmer pulse-glow flex flex-col items-center gap-1 rounded-2xl bg-accent px-6 py-5 text-accent-foreground transition-transform hover:scale-[1.04]"
          >
            <Calendar className="h-6 w-6" />
            <span className="font-display text-base font-semibold">
              Agenda una llamada estratégica gratuita
            </span>
            <span className="text-xs opacity-80">30 min · Sin presión</span>
          </button>
        </div>

        <p className="mt-6 text-sm italic text-accent">
          Acepto un número limitado de proyectos cada trimestre para dar atención personalizada a
          cada uno.
        </p>

        <p className="mx-auto mt-8 max-w-2xl font-display text-lg italic text-forest-soft">
          “La diferencia entre los espacios culturales que lideran y los que sobreviven no está en
          el presupuesto. Está en la decisión de actuar antes de que sea urgente. Tú ya sabes que es
          urgente.”
        </p>

        <p className="mt-8 text-sm text-primary-foreground/70">
          Hasta pronto,
          <br />
          <span className="font-semibold text-accent">
            Tu especialista en experiencias inmersivas para espacios culturales
          </span>
        </p>

        <div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-primary-foreground/60">
          <span className="flex items-center gap-1.5">
            <FileText className="h-3.5 w-3.5" /> Confidencialidad total
          </span>
          <span className="flex items-center gap-1.5">
            <Building2 className="h-3.5 w-3.5" /> Administraciones públicas
          </span>
          <span className="flex items-center gap-1.5">
            <Coins className="h-3.5 w-3.5" /> Documentación para convocatorias
          </span>
        </div>
      </div>
    </section>
  );
}
