import { Sparkles, X } from "lucide-react";
import { PAINS, DESIRES } from "@/lib/landing-content";

export function PainSection() {
  return (
    <section className="section-pad bg-background">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto gold-rule" />
          <p className="mt-5 eyebrow text-accent">El punto de partida</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-primary sm:text-4xl">
            ¿Te resulta familiar alguna de estas situaciones?
          </h2>
          <p className="mt-3 text-forest">
            Si diriges la programación de un espacio cultural en España, probablemente estás
            sufriendo esto ahora mismo:
          </p>
        </div>

        <div className="reveal-stagger mt-12 grid gap-5 md:grid-cols-2">
          {PAINS.map((p, i) => (
            <div
              key={i}
              className="reveal card-lift accent-top-gold tilt-card rounded-2xl border border-border bg-card p-6"
            >
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-destructive/10 text-destructive">
                  <X className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-semibold leading-snug text-primary">
                  {p.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              <p className="mt-4 border-t border-border pt-3 text-sm font-medium text-destructive">
                Consecuencia: {p.consequence}
              </p>
            </div>
          ))}
        </div>

        <p className="reveal mx-auto mt-10 max-w-2xl rounded-2xl bg-primary p-6 text-center font-display text-lg font-semibold text-primary-foreground shadow-[var(--shadow-card)]">
          ¿Cuántos de estos cinco dolores reconoces como tuyos? Si has respondido tres o más,
          necesitas leer lo que sigue.
        </p>
      </div>
    </section>
  );
}

export function DesiresSection() {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div
        className="pointer-events-none absolute inset-0 opacity-40 gradient-anim"
        style={{ background: "var(--gradient-navy)" }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{ background: "var(--gradient-hero-vignette)" }}
      />
      <div className="relative mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-accent">La transformación posible</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-accent sm:text-4xl">
            Imagina cómo sería tu trabajo — y tu espacio — en 6 meses
          </h2>
          <p className="mt-3 text-primary-foreground/80">
            Esto es exactamente lo que los directores de programación cultural que trabajan conmigo
            consiguen:
          </p>
        </div>

        <div className="reveal-stagger mt-12 grid gap-5 md:grid-cols-2">
          {DESIRES.map((d, i) => (
            <div
              key={i}
              className="reveal tilt-card rounded-2xl border border-accent/20 bg-primary-foreground/5 p-6 backdrop-blur-sm transition-transform hover:-translate-y-1.5 hover:border-accent/40"
            >
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent/15 text-accent">
                  <Sparkles className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-semibold text-accent">{d.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/85">{d.body}</p>
            </div>
          ))}
        </div>

        <p className="reveal mx-auto mt-10 max-w-3xl text-center font-display text-lg italic text-forest-soft">
          “Piensa en la sensación de entrar un lunes por la mañana a tu espacio y ver una cola de
          familias esperando para vivir una experiencia que tú diseñaste y pusiste en marcha. Eso no
          es un sueño lejano. Es lo que ocurre cuando dejas de improvisar y empiezas a implementar
          un sistema probado.”
        </p>
      </div>
    </section>
  );
}
