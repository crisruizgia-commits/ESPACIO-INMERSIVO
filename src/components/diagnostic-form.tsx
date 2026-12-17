import { useState } from "react";
import { Check, ChevronRight, Loader2, Sparkles } from "lucide-react";
import { trackDiagnosticSubmission, type DiagnosticAnswers } from "@/lib/form-tracking";

const STEPS = [
  {
    key: "spaceType",
    question: "¿Qué tipo de espacio gestionas?",
    options: [
      "Museo",
      "Centro cultural",
      "Galería",
      "Bodega",
      "Iglesia o espacio religioso",
      "Castillo o monumento",
      "Ayuntamiento",
      "Otro",
    ],
  },
  {
    key: "visitors",
    question: "¿Cuántos visitantes recibís al mes aproximadamente?",
    options: ["Menos de 500", "500-2.000", "2.000-10.000", "Más de 10.000"],
  },
  {
    key: "tech",
    question: "¿Qué tecnologías inmersivas usáis actualmente?",
    options: [
      "Ninguna",
      "Audioguías digitales",
      "Pantallas táctiles",
      "Contenidos generados con IA",
    ],
  },
  {
    key: "obstacle",
    question: "¿Cuál es tu mayor obstáculo ahora mismo?",
    options: [
      "Falta de presupuesto",
      "No sé por dónde empezar",
      "Burocracia administrativa",
      "Falta de tiempo para diseñar",
    ],
  },
  {
    key: "funding",
    question: "¿Tienes acceso o interés en fondos europeos para financiar esto?",
    options: [
      "Sí, ya estoy tramitando",
      "Me interesa pero no sé cómo",
      "No, tengo presupuesto propio",
    ],
  },
] as const;

type StepKey = (typeof STEPS)[number]["key"];

export function DiagnosticForm() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<Record<StepKey, string>>>({});
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  const current = STEPS[step]!;
  const isContactStep = step === STEPS.length;

  const choose = (value: string) => {
    setAnswers((a) => ({ ...a, [current.key]: value }));
    setTimeout(() => setStep((s) => s + 1), 180);
  };

  const submit = async () => {
    if (!firstName.trim() || !email.trim()) return;
    setStatus("loading");
    const payload: DiagnosticAnswers = {
      firstName: firstName.trim(),
      email: email.trim(),
      spaceType: answers.spaceType ?? "",
      visitors: answers.visitors ?? "",
      tech: answers.tech ?? "",
      obstacle: answers.obstacle ?? "",
      funding: answers.funding ?? "",
    };
    try {
      trackDiagnosticSubmission(payload);
      await new Promise((r) => setTimeout(r, 700));
      setStatus("done");
    } catch {
      setStatus("done");
    }
  };

  const progress = Math.round((step / (STEPS.length + 1)) * 100);

  return (
    <div className="rounded-3xl border border-accent/25 bg-primary p-6 text-primary-foreground shadow-[var(--shadow-elevated)] sm:p-8">
      <div className="flex items-center gap-2 text-accent">
        <Sparkles className="h-4 w-4" />
        <span className="eyebrow">Diagnóstico de Madurez Inmersiva · 5 min</span>
      </div>

      {status === "done" ? (
        <div className="py-10 text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent text-primary shadow-[var(--shadow-gold-glow)]">
            <Check className="h-7 w-7" />
          </div>
          <h3 className="mt-5 font-display text-2xl font-semibold text-accent">
            ¡Diagnóstico enviado!
          </h3>
          <p className="mx-auto mt-3 max-w-sm text-sm text-primary-foreground/80">
            Tu informe personalizado llega en menos de 2 minutos a tu correo. Sin spam. Sin llamadas
            no solicitadas.
          </p>
          <a
            href="#contacto"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.04]"
          >
            Quiero agendar una llamada <ChevronRight className="h-4 w-4" />
          </a>
        </div>
      ) : (
        <>
          <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-primary-foreground/15">
            <div
              className="h-full rounded-full bg-gradient-to-r from-accent to-gold-soft transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-6 min-h-[180px]">
            {isContactStep ? (
              <div className="space-y-4">
                <h3 className="font-display text-xl font-semibold">
                  ¿A dónde enviamos tu informe?
                </h3>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-primary-foreground/70">
                    Nombre
                  </label>
                  <input
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Tu nombre"
                    className="w-full rounded-xl border border-primary-foreground/20 bg-primary-foreground/5 px-4 py-2.5 text-sm text-primary-foreground placeholder:text-primary-foreground/40 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-primary-foreground/70">
                    Email profesional
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@ayuntamiento.es"
                    className="w-full rounded-xl border border-primary-foreground/20 bg-primary-foreground/5 px-4 py-2.5 text-sm text-primary-foreground placeholder:text-primary-foreground/40 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                  />
                </div>
              </div>
            ) : (
              <>
                <p className="text-xs font-medium uppercase tracking-wide text-primary-foreground/55">
                  Pregunta {step + 1} de {STEPS.length}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold leading-snug">
                  {current.question}
                </h3>
                <div className="mt-4 grid gap-2.5">
                  {current.options.map((opt) => {
                    const active = answers[current.key] === opt;
                    return (
                      <button
                        key={opt}
                        onClick={() => choose(opt)}
                        className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                          active
                            ? "border-accent bg-accent/15 text-accent shadow-[var(--shadow-soft)]"
                            : "border-primary-foreground/15 text-primary-foreground/85 hover:border-accent/60 hover:bg-primary-foreground/5"
                        }`}
                      >
                        {opt}
                        <ChevronRight className="h-4 w-4 opacity-50" />
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          <div className="mt-6 flex items-center justify-between">
            <button
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0 || status === "loading"}
              className="text-sm font-medium text-primary-foreground/60 transition-colors hover:text-primary-foreground disabled:opacity-30"
            >
              ← Atrás
            </button>

            {isContactStep ? (
              <button
                onClick={submit}
                disabled={status === "loading" || !firstName.trim() || !email.trim()}
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground shadow-[var(--shadow-soft)] transition-transform hover:scale-[1.04] disabled:opacity-50"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Generando…
                  </>
                ) : (
                  <>🎯 Obtener mi diagnóstico gratis</>
                )}
              </button>
            ) : (
              <span className="text-xs text-primary-foreground/45">
                Selecciona una opción para continuar
              </span>
            )}
          </div>
        </>
      )}
    </div>
  );
}
