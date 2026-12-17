import { useState } from "react";
import {
  Coins,
  FileText,
  CheckCircle,
  Sparkles,
  MapPin,
  QrCode,
  Smartphone,
  ZoomIn,
} from "lucide-react";
import {
  FUNDING,
  PHASES,
  DELIVERABLE_QR_STAND,
  DELIVERABLE_ILLUSTRATED_MAP,
  DELIVERABLE_MOBILE_APP,
} from "@/lib/landing-content";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

type Deliverable = {
  src: string;
  alt: string;
  caption: string;
};

const DELIVERABLES: Record<string, Deliverable> = {
  map: {
    src: DELIVERABLE_ILLUSTRATED_MAP,
    alt: "Entregable de mapa ilustrado del recorrido inmersivo",
    caption: "Mapa ilustrado y guion interactivo del espacio",
  },
  qr: {
    src: DELIVERABLE_QR_STAND,
    alt: "Totem o cartela con código QR para activar la experiencia interactiva",
    caption: "Totem / Cartelería con código QR",
  },
  app: {
    src: DELIVERABLE_MOBILE_APP,
    alt: "Captura de la app web accesible y gamificada en teléfono móvil",
    caption: "App web interactiva y accesible",
  },
};

export function FundingSection() {
  return (
    <section id="fondos" className="section-pad bg-background">
      <div className="mx-auto max-w-5xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto gold-rule" />
          <p className="mt-5 eyebrow text-accent">Financiación</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-primary sm:text-4xl">
            Tu proyecto inmersivo puede financiarse con fondos públicos
          </h2>
          <p className="mt-3 text-muted-foreground">
            Los fondos europeos y los programas regionales de digitalización cultural cambian según
            el momento. Te ayudo a identificar la línea vigente en tu comunidad y a documentar el
            proyecto según sus requisitos.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {FUNDING.map((f, i) => (
            <div
              key={i}
              className="card-lift tilt-card rounded-2xl border border-border bg-card p-6"
              style={{ borderLeft: "4px solid var(--gold)" }}
            >
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent/15 text-accent">
                  <Coins className="h-5 w-5" />
                </span>
                <h3 className="font-display text-base font-semibold text-primary">{f.name}</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border-2 border-forest bg-forest/5 p-6 shadow-[var(--shadow-soft)]">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-forest/15 text-forest">
              <FileText className="h-5 w-5" />
            </span>
            <h3 className="font-display text-lg font-semibold text-forest">
              Todo mi trabajo incluye documentación técnica lista para convocatorias
            </h3>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            No recibes solo el diseño de la experiencia. Recibes la memoria técnica, la ficha de
            indicadores de impacto y el resumen ejecutivo en el formato que exigen las convocatorias
            de fondos europeos y regionales. Tu gestión administrativa se simplifica desde el primer
            día.
          </p>
          <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-forest">
            <CheckCircle className="h-3.5 w-3.5" />
            Consulta siempre las convocatorias vigentes.
          </p>
        </div>

        <div className="mt-8 text-center">
          <a
            href="#diagnostico"
            className="shimmer pulse-glow inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.04]"
          >
            🎯 Hacer el diagnóstico ahora — es gratis y tarda 5 min
          </a>
        </div>
      </div>
    </section>
  );
}

function ZoomableImage({
  deliverableKey,
  className,
  imgClassName,
}: {
  deliverableKey: keyof typeof DELIVERABLES;
  className?: string;
  imgClassName?: string;
}) {
  const [zoomed, setZoomed] = useState(false);
  const d = DELIVERABLES[deliverableKey]!;

  return (
    <>
      <button
        type="button"
        onClick={() => setZoomed(true)}
        className={`group relative block w-full overflow-hidden rounded-xl ${className ?? ""}`}
        aria-label={`Ampliar imagen: ${d.caption}`}
      >
        <img
          src={d.src}
          alt={d.alt}
          className={imgClassName}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            const el = e.currentTarget as HTMLImageElement;
            el.style.display = "none";
            el.parentElement?.classList.add("img-placeholder");
          }}
        />
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-primary/0 opacity-0 transition-all duration-200 group-hover:bg-primary/30 group-hover:opacity-100">
          <span className="flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1.5 text-xs font-semibold text-primary shadow-[var(--shadow-soft)]">
            <ZoomIn className="h-3.5 w-3.5" />
            Ampliar
          </span>
        </span>
      </button>

      <Dialog open={zoomed} onOpenChange={setZoomed}>
        <DialogContent className="max-w-3xl border-border bg-background p-4 sm:p-6">
          <DialogTitle className="sr-only">{d.caption}</DialogTitle>
          <div className="flex items-center justify-center rounded-xl bg-muted/40 p-3">
            <img
              src={d.src}
              alt={d.alt}
              className="max-h-[75vh] w-auto max-w-full object-contain"
              referrerPolicy="no-referrer"
              onError={(e) => {
                const el = e.currentTarget as HTMLImageElement;
                el.style.display = "none";
                el.parentElement?.classList.add("img-placeholder");
              }}
            />
          </div>
          <p className="mt-3 text-center font-display text-sm font-semibold text-primary">
            {d.caption}
          </p>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function ProcessSection() {
  return (
    <section id="proceso" className="section-pad bg-background">
      <div className="mx-auto max-w-5xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto gold-rule" />
          <p className="mt-5 eyebrow text-accent">El Sistema InclusIA</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-primary sm:text-4xl">
            Así funciona el Sistema InclusIA: de la idea a la puesta en marcha en unas 11 semanas,
            con seguimiento hasta la semana 24
          </h2>
          <p className="mt-3 text-forest">
            No hay improvisación. No hay sorpresas. Sabes exactamente qué ocurre en cada fase.
          </p>
        </div>

        <div className="mt-12 space-y-6">
          {PHASES.map((p, i) => (
            <div
              key={i}
              className="card-lift tilt-card overflow-hidden rounded-2xl border border-border bg-card"
            >
              <div className="grid gap-4 p-6 md:grid-cols-[auto_1fr_1fr]">
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl font-display text-lg font-semibold text-background"
                    style={{ backgroundColor: p.color }}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      Fase {i + 1}
                    </p>
                    <h3 className="font-display text-base font-semibold text-primary">{p.name}</h3>
                    <p className="text-xs font-medium text-accent">{p.weeks}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    ¿Qué hacemos?
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.do}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    ¿Qué recibes?
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.receive}</p>
                </div>
              </div>

              {/* FASE 2: Muestra el entregable del Mapa Ilustrado de la experiencia */}
              {i === 1 && (
                <div className="border-t border-border/70 bg-muted/30 p-5 sm:p-6">
                  <div className="grid items-center gap-5 sm:grid-cols-[1.1fr_1fr]">
                    <div className="order-2 sm:order-1">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">
                        <MapPin className="h-3.5 w-3.5" />
                        Entregable real · Diseño del recorrido
                      </div>
                      <h4 className="mt-2.5 font-display text-base font-semibold text-primary">
                        Mapa ilustrado y guion interactivo del espacio
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                        Diseñamos el recorrido visual con sus hitos clave y puntos de interés,
                        creando una narrativa inmersiva y accesible adaptada a la identidad de tu
                        museo o municipio.
                      </p>
                    </div>
                    <div className="order-1 flex items-center justify-center overflow-hidden rounded-xl border border-border bg-muted/40 p-3 shadow-[var(--shadow-soft)] sm:order-2">
                      <ZoomableImage
                        deliverableKey="map"
                        imgClassName="max-h-72 w-full object-contain sm:max-h-64"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* FASE 3: Muestra los entregables de Cartelería QR y App Web Accesible */}
              {i === 2 && (
                <div className="border-t border-border/70 bg-muted/30 p-5 sm:p-6">
                  <div className="mb-3 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-forest/15 px-3 py-1 text-xs font-semibold text-forest">
                      <Sparkles className="h-3.5 w-3.5" />
                      Entregables reales · Puesta en marcha Done-For-You
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-4">
                    Todo listo para que el visitante interactúe sin descargas complejas: cartelería
                    física de sala y app interactiva accesible.
                  </p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {/* Cartelería QR */}
                    <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-soft)]">
                      <div className="h-48 overflow-hidden bg-muted sm:h-52">
                        <ZoomableImage
                          deliverableKey="qr"
                          className="h-full w-full"
                          imgClassName="h-full w-full object-contain p-2"
                        />
                      </div>
                      <div className="p-3.5">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                          <QrCode className="h-3.5 w-3.5 text-accent" />
                          Totem / Cartelería con código QR
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Soportes físicos elegantes listos para sala, con llamadas claras y diseño
                          universal.
                        </p>
                      </div>
                    </div>

                    {/* App Móvil Accesible */}
                    <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-soft)]">
                      <div className="h-48 overflow-hidden bg-muted sm:h-52">
                        <ZoomableImage
                          deliverableKey="app"
                          className="h-full w-full"
                          imgClassName="h-full w-full object-contain p-2"
                        />
                      </div>
                      <div className="p-3.5">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                          <Smartphone className="h-3.5 w-3.5 text-forest" />
                          App web interactiva y accesible
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Funciona directamente en el navegador del móvil, sin instalar nada, con
                          lectura fácil y adaptable a otros idiomas.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
