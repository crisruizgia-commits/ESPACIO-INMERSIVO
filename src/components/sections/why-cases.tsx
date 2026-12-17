import { useEffect, useRef } from "react";
import {
  Building2,
  Gamepad2,
  GraduationCap,
  Languages,
  BookOpenText,
  Baby,
  ScrollText,
  Ghost,
  Sparkles,
  Compass,
  Footprints,
  Ear,
} from "lucide-react";
import {
  SPECIALIST_IMG,
  POSITIONING_HERO_IMG,
  POSITIONING_CARD_1,
  POSITIONING_CARD_2,
  POSITIONING_CARD_3,
  POSITIONING_CLOSING_IMG,
  DELIVERABLE_QR_STAND,
  DELIVERABLE_ILLUSTRATED_MAP,
} from "@/lib/landing-content";

const POSITIONING_CARDS = [
  {
    img: POSITIONING_CARD_1,
    label: "Museos y centros culturales",
    desc: "Exposiciones que se viven, no solo se miran.",
    alt: "Sala de un museo con una instalación de luz inmersiva y ambiente sereno",
  },
  {
    img: POSITIONING_CARD_2,
    label: "Ayuntamientos y espacios públicos",
    desc: "Programación cultural que pone al barrio a participar.",
    alt: "Plaza de un ayuntamiento español con una actividad cultural al aire libre y familias",
  },
  {
    img: POSITIONING_CARD_3,
    label: "Bodegas y espacios patrimoniales",
    desc: "Patrimonio que se descubre de forma sensorial y accesible.",
    alt: "Bodega o espacio patrimonial con una visita cultural inmersiva y accesible",
  },
];

/** Banda de rutas temáticas — etiqueta corta + icono, sin párrafos. */
const ROUTES = [
  { icon: Ghost, label: "Misterio", desc: "Leyendas y enigmas" },
  { icon: ScrollText, label: "Histórica", desc: "Patrimonio y memoria" },
  { icon: Sparkles, label: "Sensorial", desc: "Jugar y participar" },
  { icon: Compass, label: "Aventura", desc: "Retos para grupos activos" },
  { icon: Baby, label: "Familiar", desc: "Para hacer con niños" },
  { icon: Footprints, label: "A medida", desc: "La que tú imagines" },
];

const POSITIONING_ICONS = [
  { icon: Building2, label: "26 años en administración pública" },
  { icon: Ear, label: "Accesibilidad de serie" },
  { icon: Gamepad2, label: "Gamificación + IA" },
  { icon: GraduationCap, label: "Sin curva de aprendizaje" },
  { icon: Languages, label: "Adaptable a otros idiomas" },
  { icon: BookOpenText, label: "Lectura fácil y accesible" },
];

/** Applies a one-shot reveal-on-scroll class to `.reveal` children. */
function useReveal() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const els = root.querySelectorAll<HTMLElement>(".reveal");
    if (typeof IntersectionObserver === "undefined") {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}

const ABOUT_PARAGRAPHS = [
  "Soy educadora social colegiada, con más de 26 años de experiencia en educación social dentro del sector público: ayuntamientos, centros juveniles, programas culturales y educativos. Mi trabajo siempre ha sido el mismo: que la gente participe, entienda y se sienta parte de lo que visita.",
  "Ahora aplico ese oficio a museos, bodegas, centros culturales y espacios públicos con gamificación e IA. Mi propósito es hacer las experiencias más atractivas para todo el público, adaptándolas a las necesidades, los gustos y las características de cada persona: familias, jóvenes, personas con neurodiversidad o con dificultades de comprensión.",
  "No pagas la curva de aprendizaje de alguien que descubre el sector público y cultural contigo. Conozco cómo funcionan las instituciones, sus tiempos, sus presupuestos y sus públicos, porque he trabajado dentro de ellas durante más de 26 años.",
];

const ABOUT_HIGHLIGHTS = [
  {
    icon: GraduationCap,
    label: "Educadora social colegiada",
    hint: "+26 años en educación social en el sector público",
  },
  {
    icon: Ear,
    label: "Accesibilidad de serie",
    hint: "Lectura fácil, neurodiversidad, inclusión",
  },
  {
    icon: Gamepad2,
    label: "Para todos los públicos",
    hint: "Según sus necesidades, gustos y características",
  },
];

export function AboutMeSection() {
  const ref = useReveal();

  return (
    <section id="sobre-mi" ref={ref} className="section-pad bg-background">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto gold-rule" />
          <p className="mt-5 eyebrow text-accent">Sobre mí</p>
          <h2 className="reveal mt-2 font-display text-3xl font-semibold text-primary sm:text-4xl">
            Educadora social colegiada, 26 años haciendo participar a las personas
          </h2>
          <p className="reveal mt-3 text-muted-foreground">
            Experiencias más atractivas y accesibles para todo el público, adaptadas a sus
            necesidades, gustos y características.
          </p>
        </div>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Foto + sello flotante */}
          <div className="reveal relative mx-auto w-full max-w-sm">
            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-elevated)]">
              <img
                src={SPECIALIST_IMG}
                alt="Retrato profesional de la especialista en experiencias inmersivas para espacios culturales"
                className="aspect-[4/5] w-full object-cover object-top"
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const el = e.currentTarget as HTMLImageElement;
                  el.style.display = "none";
                  el.parentElement?.classList.add("img-placeholder");
                }}
              />
            </div>
            <div className="float-soft absolute -bottom-5 left-1/2 w-[90%] -translate-x-1/2 rounded-2xl border border-accent/50 bg-background/95 px-4 py-3 text-center shadow-[var(--shadow-card)] backdrop-blur-md">
              <div className="flex items-center justify-center gap-2">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <p className="font-display text-sm font-semibold leading-tight text-primary">
                  Educadora social colegiada · +26 años en el sector público
                </p>
              </div>
            </div>
          </div>

          {/* Texto + puntos + CTA */}
          <div className="space-y-5">
            {ABOUT_PARAGRAPHS.map((p, i) => (
              <p
                key={i}
                className="reveal text-sm leading-relaxed text-muted-foreground sm:text-base"
              >
                {p}
              </p>
            ))}

            <div className="reveal-stagger reveal grid gap-3 sm:grid-cols-3">
              {ABOUT_HIGHLIGHTS.map(({ icon: Icon, label, hint }) => (
                <div
                  key={label}
                  className="reveal card-lift flex flex-col gap-2 rounded-2xl border border-border bg-card p-4"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-accent/15 text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="font-display text-sm font-semibold leading-snug text-primary">
                    {label}
                  </p>
                  <p className="text-xs leading-snug text-muted-foreground">{hint}</p>
                </div>
              ))}
            </div>

            <div className="reveal pt-1">
              <a
                href="#contacto"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-7 py-3.5 font-display text-sm font-semibold text-accent-foreground shadow-[var(--shadow-soft)] transition-transform hover:scale-[1.04]"
              >
                Hablemos de tu espacio
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhyMeSection() {
  const ref = useReveal();

  return (
    <section ref={ref} className="bg-background">
      {/* 1. HERO A PANTALLA COMPLETA */}
      <div className="relative flex min-h-[88vh] items-center overflow-hidden">
        <img
          src={POSITIONING_HERO_IMG}
          alt="Sala de museo con luz inmersiva envolvente donde familias y jóvenes interactúan con las obras"
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            const el = e.currentTarget as HTMLImageElement;
            el.style.display = "none";
            el.parentElement?.classList.add("img-placeholder");
          }}
        />
        <div className="absolute inset-0 img-fallback" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, color-mix(in oklab, var(--navy-deep) 86%, transparent) 0%, color-mix(in oklab, var(--navy-deep) 72%, transparent) 48%, color-mix(in oklab, var(--navy-deep) 90%, transparent) 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{ background: "var(--gradient-hero-vignette)" }}
        />
        <div className="relative mx-auto w-full max-w-4xl px-5 py-24 text-center">
          <p className="reveal eyebrow text-accent">Posicionamiento</p>
          <h2 className="reveal mt-3 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-primary-foreground drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)] sm:text-5xl lg:text-6xl">
            Experiencias que la gente vive, no solo mira
          </h2>
          <p className="reveal mt-5 font-display text-lg text-gold-soft drop-shadow-[0_1px_12px_rgba(0,0,0,0.5)] sm:text-xl">
            Gamificación, IA y accesibilidad para museos, bodegas y espacios públicos.
          </p>
          <div className="reveal mt-8">
            <a
              href="#contacto"
              className="shimmer pulse-glow inline-flex items-center gap-2 rounded-xl bg-accent px-7 py-3.5 font-display text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.04]"
            >
              Hablemos de tu espacio
            </a>
          </div>
        </div>
      </div>

      {/* 2. FRANJA DE 3 IMÁGENES GRANDES (carrusel en móvil) */}
      <div className="section-pad !py-16">
        <div className="mx-auto max-w-6xl px-5">
          <div className="reveal-stagger no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
            {POSITIONING_CARDS.map((c) => (
              <figure
                key={c.label}
                className="reveal card-lift tilt-card group relative aspect-[3/4] w-[78%] shrink-0 snap-center overflow-hidden rounded-2xl sm:w-auto"
              >
                <img
                  src={c.img}
                  alt={c.alt}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const el = e.currentTarget as HTMLImageElement;
                    el.style.display = "none";
                    el.parentElement?.classList.add("img-placeholder");
                  }}
                />
                {/* Overlay base — siempre presente para legibilidad del título */}
                <div
                  className="absolute inset-0 transition-colors duration-300"
                  style={{
                    background:
                      "linear-gradient(to top, color-mix(in oklab, var(--navy-deep) 85%, transparent), color-mix(in oklab, var(--navy-deep) 10%, transparent) 60%)",
                  }}
                />
                {/* Overlay hover — se intensifica al pasar el ratón (solo escritorio) */}
                <div className="pointer-events-none absolute inset-0 bg-navy-deep/0 transition-colors duration-300 sm:group-hover:bg-navy-deep/55" />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-center">
                  <p className="font-display text-lg font-semibold text-primary-foreground sm:text-xl">
                    {c.label}
                  </p>
                  {/* Descripción: visible siempre en móvil, oculta hasta hover en escritorio */}
                  <p className="mt-2 text-sm leading-snug text-primary-foreground/85 sm:translate-y-3 sm:opacity-0 sm:transition-all sm:duration-300 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                    {c.desc}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      {/* 3. CUATRO ICONOS CON ETIQUETA CORTA */}
      <div className="section-pad !pt-0 !pb-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="reveal-stagger grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-6">
            {POSITIONING_ICONS.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="reveal card-lift flex flex-col items-center gap-3 rounded-2xl border border-border bg-card px-3 py-7 text-center"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-accent/15 text-accent">
                  <Icon className="h-6 w-6" />
                </span>
                <p className="font-display text-sm font-semibold leading-snug text-primary sm:text-base">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3b. BANDA DE RUTAS TEMÁTICAS */}
      <div className="section-pad !pt-0 !pb-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="reveal mb-6 text-center eyebrow text-accent">
            Rutas temáticas que diseño para tu espacio
          </p>
          <div className="reveal-stagger grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-6">
            {ROUTES.map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="reveal card-lift group relative flex flex-col items-center gap-2 overflow-hidden rounded-2xl border border-border bg-card px-3 py-6 text-center"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-forest/15 text-forest transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="font-display text-sm font-semibold text-primary">{label}</p>
                <p className="text-xs text-muted-foreground transition-all duration-300 sm:absolute sm:inset-x-0 sm:bottom-0 sm:translate-y-full sm:bg-navy-deep/82 sm:px-3 sm:py-2 text-center text-primary-foreground/90 backdrop-blur-sm sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                  {desc}
                </p>
              </div>
            ))}
          </div>

          <p className="reveal mt-8 text-center text-sm text-muted-foreground">
            <span className="font-semibold text-primary">Modalidades:</span> Ruta gamificada ·
            Experiencia de espacio · Experiencia informativa QR/Web · Experiencia multirruta
          </p>
          <p className="reveal mt-3 text-center text-xs text-muted-foreground">
            Idiomas: español, inglés y francés · Versión inclusiva en lectura fácil · Mapa de
            paradas · Audio
          </p>
        </div>
      </div>

      {/* 4. CIERRE */}
      <div className="relative overflow-hidden">
        <img
          src={POSITIONING_CLOSING_IMG}
          alt="Visitante de un espacio cultural interactuando con una pantalla táctil inmersiva"
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            const el = e.currentTarget as HTMLImageElement;
            el.style.display = "none";
            el.parentElement?.classList.add("img-placeholder");
          }}
        />
        <div className="absolute inset-0 img-fallback" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, color-mix(in oklab, var(--navy-deep) 88%, transparent) 0%, color-mix(in oklab, var(--navy-deep) 55%, transparent) 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{ background: "var(--gradient-hero-vignette)" }}
        />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-5 py-28 text-center">
          <h2 className="reveal font-display text-3xl font-semibold text-primary-foreground drop-shadow-[0_2px_14px_rgba(0,0,0,0.5)] sm:text-4xl lg:text-5xl">
            Conozco tu sector por dentro.
          </h2>
          <div className="reveal mt-8">
            <a
              href="#contacto"
              className="shimmer pulse-glow inline-flex items-center gap-2 rounded-xl bg-accent px-7 py-3.5 font-display text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.04]"
            >
              Hablemos de tu espacio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CasesSection() {
  return (
    <section id="casos" className="relative overflow-hidden bg-primary text-primary-foreground">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{ background: "var(--gradient-hero-vignette)" }}
      />
      <div className="relative mx-auto max-w-5xl px-5 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-accent">Antes de hablar, prueba</p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
            Ejemplos y demostración
          </h2>
          <p className="mt-3 text-accent">
            Antes de hablar, prueba cómo se vive una experiencia inmersiva y accesible.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Tarjeta 1 — imagen completa visible, texto bajo la imagen */}
          <div className="card-lift tilt-card group flex flex-col overflow-hidden rounded-2xl border border-primary-foreground/15 bg-navy-deep/30">
            <div className="flex items-center justify-center bg-background p-4">
              <img
                src={DELIVERABLE_ILLUSTRATED_MAP}
                alt="Mapa ilustrado de la ruta de referencia por los Dólmenes de Antequera"
                className="max-h-[30rem] w-full object-contain"
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const el = e.currentTarget as HTMLImageElement;
                  el.style.display = "none";
                  el.parentElement?.classList.add("img-placeholder");
                }}
              />
            </div>
            <div className="p-7">
              <span className="eyebrow text-accent">Ruta de referencia</span>
              <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-accent">
                Dólmenes de Antequera · Patrimonio Mundial UNESCO
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/85">
                Una misma experiencia en varios formatos: ruta de misterio para adultos, aventura
                familiar y versión inclusiva en lectura fácil. Disponible en español, inglés y
                francés, con mapa de las paradas, retos por parada y narración en audio.
              </p>
            </div>
          </div>

          {/* Tarjeta 2 — imagen completa visible, texto bajo la imagen */}
          <div className="card-lift tilt-card group flex flex-col overflow-hidden rounded-2xl border border-primary-foreground/15 bg-navy-deep/30">
            <div className="flex items-center justify-center bg-background p-4">
              <img
                src={DELIVERABLE_QR_STAND}
                alt="Cartelería QR en un centro educativo para una actividad gamificada accesible"
                className="max-h-[30rem] w-full object-contain"
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const el = e.currentTarget as HTMLImageElement;
                  el.style.display = "none";
                  el.parentElement?.classList.add("img-placeholder");
                }}
              />
            </div>
            <div className="p-7">
              <span className="eyebrow text-accent">Actividad gamificada</span>
              <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-accent">
                Centro educativo y juvenil
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/85">
                Exploración física del espacio combinada con retos en el móvil, en homenaje a
                mujeres que lucharon por los derechos humanos. Una actividad que hace participar, no
                solo mirar, pensada para todo el público.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
