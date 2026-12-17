import { useEffect, useMemo, useState } from "react";
import { Calendar, Check, ChevronLeft, ChevronRight, Clock, Loader2, X } from "lucide-react";
import {
  CALENDAR_ID,
  CALENDAR_LOCATION_ID,
  fetchCalendarFreeSlots,
  getBrowserTimezone,
  submitCalendarBooking,
  type FreeSlotsResponse,
} from "@/lib/calendar-booking";

const WEEKDAYS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
const MONTHS = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

function startOfMonth(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}
function addMonths(d: Date, n: number) {
  return new Date(d.getFullYear(), d.getMonth() + n, 1);
}
function ymd(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;
}
function sameDay(a: Date, b: Date) {
  return ymd(a) === ymd(b);
}

export function BookingModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [viewMonth, setViewMonth] = useState(startOfMonth(new Date()));
  const [slots, setSlots] = useState<FreeSlotsResponse>({});
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  // Build calendar grid (Mon-first)
  const grid = useMemo(() => {
    const first = startOfMonth(viewMonth);
    const startDow = (first.getDay() + 6) % 7; // Monday=0
    const daysInMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 0).getDate();
    const cells: (Date | null)[] = [];
    for (let i = 0; i < startDow; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(new Date(viewMonth.getFullYear(), viewMonth.getMonth(), d));
    }
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
  }, [viewMonth]);

  useEffect(() => {
    if (!open) return;
    const start = startOfMonth(viewMonth).getTime();
    const end = new Date(
      viewMonth.getFullYear(),
      viewMonth.getMonth() + 1,
      0,
      23,
      59,
      59,
    ).getTime();
    setLoadingSlots(true);
    fetchCalendarFreeSlots(CALENDAR_ID, start, end)
      .then((s) => setSlots(s))
      .catch(() => setSlots({}))
      .finally(() => setLoadingSlots(false));
  }, [open, viewMonth]);

  if (!open) return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const slotTimes = selectedDay ? (slots[ymd(selectedDay)]?.slots ?? []) : [];

  const book = async () => {
    if (!selectedSlot || !firstName || !lastName || !email || !phone) return;
    setStatus("loading");
    try {
      await submitCalendarBooking({
        locationId: CALENDAR_LOCATION_ID,
        calendarId: CALENDAR_ID,
        firstName,
        lastName,
        email,
        phone,
        selectedSlot,
        selectedTimezone: getBrowserTimezone(),
        notes,
      });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-primary/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-background p-6 shadow-2xl sm:p-8">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
        >
          <X className="h-4 w-4" />
        </button>

        {status === "done" ? (
          <div className="py-10 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-forest text-background">
              <Check className="h-7 w-7" />
            </div>
            <h3 className="mt-5 font-display text-2xl font-semibold text-primary">
              ¡Llamada agendada!
            </h3>
            <p className="mx-auto mt-3 max-w-sm text-sm text-muted-foreground">
              Recibirás una confirmación por email. Analizaremos tu espacio, tu situación y qué
              fondos puedes solicitar. Sin presión.
            </p>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 text-accent">
              <Calendar className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase tracking-widest">
                Llamada estratégica gratuita · 30 min
              </span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-semibold text-primary">
              Elige día y hora
            </h3>

            <div className="mt-5 rounded-2xl border border-border bg-card p-4">
              <div className="mb-3 flex items-center justify-between">
                <button
                  onClick={() => setViewMonth((m) => addMonths(m, -1))}
                  className="grid h-8 w-8 place-items-center rounded-lg border border-border text-muted-foreground hover:bg-muted"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="font-display text-sm font-semibold text-foreground">
                  {MONTHS[viewMonth.getMonth()]} {viewMonth.getFullYear()}
                </span>
                <button
                  onClick={() => setViewMonth((m) => addMonths(m, 1))}
                  className="grid h-8 w-8 place-items-center rounded-lg border border-border text-muted-foreground hover:bg-muted"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-medium uppercase text-muted-foreground">
                {WEEKDAYS.map((d) => (
                  <div key={d} className="py-1">
                    {d}
                  </div>
                ))}
              </div>

              <div className="mt-1 grid grid-cols-7 gap-1">
                {grid.map((d, i) => {
                  if (!d) return <div key={i} />;
                  const past = d < today;
                  const hasSlots = !!slots[ymd(d)]?.slots.length;
                  const isSelected = selectedDay && sameDay(d, selectedDay);
                  return (
                    <button
                      key={i}
                      disabled={past || !hasSlots}
                      onClick={() => {
                        setSelectedDay(d);
                        setSelectedSlot(null);
                      }}
                      className={`aspect-square rounded-lg text-xs font-medium transition-all ${
                        isSelected
                          ? "bg-accent text-accent-foreground"
                          : past || !hasSlots
                            ? "text-muted-foreground/30"
                            : hasSlots
                              ? "bg-accent/10 text-accent-foreground hover:bg-accent/25"
                              : "text-muted-foreground"
                      }`}
                    >
                      {d.getDate()}
                    </button>
                  );
                })}
              </div>
              {loadingSlots && (
                <p className="mt-3 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <Loader2 className="h-3 w-3 animate-spin" /> Cargando disponibilidad…
                </p>
              )}
            </div>

            {selectedDay && slotTimes.length > 0 && (
              <div className="mt-4">
                <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" /> Horas disponibles
                </p>
                <div className="flex flex-wrap gap-2">
                  {slotTimes.map((s) => {
                    const time = new Date(s).toLocaleTimeString("es-ES", {
                      hour: "2-digit",
                      minute: "2-digit",
                    });
                    return (
                      <button
                        key={s}
                        onClick={() => setSelectedSlot(s)}
                        className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-all ${
                          selectedSlot === s
                            ? "border-accent bg-accent text-accent-foreground"
                            : "border-border text-foreground hover:border-accent/60"
                        }`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {selectedSlot && (
              <div className="mt-5 space-y-3 border-t border-border pt-5">
                <div className="grid grid-cols-2 gap-3">
                  <input
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Nombre"
                    className="rounded-lg border border-input bg-background px-3 py-2 text-sm focus:border-accent focus:outline-none"
                  />
                  <input
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Apellidos"
                    className="rounded-lg border border-input bg-background px-3 py-2 text-sm focus:border-accent focus:outline-none"
                  />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:border-accent focus:outline-none"
                />
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Teléfono"
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:border-accent focus:outline-none"
                />
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Cuéntame brevemente sobre tu espacio (opcional)"
                  rows={2}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:border-accent focus:outline-none"
                />
                <button
                  onClick={book}
                  disabled={status === "loading" || !firstName || !lastName || !email || !phone}
                  className="w-full rounded-lg bg-accent py-3 text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.02] disabled:opacity-50"
                >
                  {status === "loading" ? (
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" /> Confirmando…
                    </span>
                  ) : (
                    "Confirmar llamada estratégica"
                  )}
                </button>
                {status === "error" && (
                  <p className="text-center text-xs text-destructive">
                    No se pudo completar. Inténtalo de nuevo.
                  </p>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
