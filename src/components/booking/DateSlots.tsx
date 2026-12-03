"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MAX_BOOKING_DAYS_AHEAD, OPEN_SLOTS, isBookableDate, toDateKey } from "@/lib/slots";

const WEEK = ["L", "M", "M", "J", "V", "S", "D"];
const MONTH_FMT = new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric" });
const LABEL_FMT = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

interface Props {
  date: string | null;
  time: string | null;
  booked: string[];
  loading: boolean;
  error: string | null;
  conflictTime: string | null;
  onDate: (key: string) => void;
  onTime: (t: string) => void;
  onRetry: () => void;
}

const parseKey = (k: string) => new Date(`${k}T00:00:00`);
const monthIndex = (d: Date) => d.getFullYear() * 12 + d.getMonth();

export default function DateSlots({ date, time, booked, loading, error, conflictTime, onDate, onTime, onRetry }: Props) {
  const { today, first, last } = useMemo(() => {
    const n = new Date();
    const t = new Date(n.getFullYear(), n.getMonth(), n.getDate());
    const l = new Date(t);
    l.setDate(l.getDate() + MAX_BOOKING_DAYS_AHEAD);
    const f = new Date(t);
    f.setDate(f.getDate() + 1);
    return { today: t, first: f, last: l };
  }, []);
  const todayKey = toDateKey(today);

  const [view, setView] = useState(() => {
    const d = date ? parseKey(date) : first;
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const [focusKey, setFocusKey] = useState<string>(date ?? toDateKey(first));
  const gridRef = useRef<HTMLDivElement>(null);
  const wantFocus = useRef(false);

  const canPrev = monthIndex(view) > monthIndex(first);
  const canNext = monthIndex(view) < monthIndex(last);

  const cells = useMemo(() => {
    const start = (view.getDay() + 6) % 7;
    const count = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    const out: (Date | null)[] = Array(start).fill(null);
    for (let i = 1; i <= count; i++) out.push(new Date(view.getFullYear(), view.getMonth(), i));
    while (out.length % 7) out.push(null);
    return out;
  }, [view]);

  const inRange = (d: Date) => d.getTime() >= first.getTime() && d.getTime() <= last.getTime();
  const tabKey = useMemo(() => {
    const days = cells.filter((c): c is Date => !!c).map((c) => toDateKey(c));
    if (days.includes(focusKey)) return focusKey;
    return days.find((k) => isBookableDate(k) && inRange(parseKey(k))) ?? days[0];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cells, focusKey]);

  useEffect(() => {
    if (!wantFocus.current) return;
    wantFocus.current = false;
    gridRef.current?.querySelector<HTMLElement>(`[data-key="${focusKey}"]`)?.focus();
  }, [focusKey, view]);

  const moveFocus = (d: Date, dir = 1) => {
    let c = d.getTime() < first.getTime() ? first : d.getTime() > last.getTime() ? last : d;
    for (let i = 0; i < 7 && !isBookableDate(toDateKey(c)); i++) {
      const n = new Date(c.getFullYear(), c.getMonth(), c.getDate() + dir);
      if (!inRange(n)) break;
      c = n;
    }
    wantFocus.current = true;
    setFocusKey(toDateKey(c));
    if (monthIndex(c) !== monthIndex(view)) setView(new Date(c.getFullYear(), c.getMonth(), 1));
  };

  const onKey = (e: React.KeyboardEvent, d: Date) => {
    const step: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (e.key in step) {
      e.preventDefault();
      moveFocus(new Date(d.getFullYear(), d.getMonth(), d.getDate() + step[e.key]), step[e.key] < 0 ? -1 : 1);
    } else if (e.key === "PageDown" || e.key === "PageUp") {
      e.preventDefault();
      moveFocus(new Date(d.getFullYear(), d.getMonth() + (e.key === "PageDown" ? 1 : -1), d.getDate()));
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      const off = (d.getDay() + 6) % 7;
      moveFocus(new Date(d.getFullYear(), d.getMonth(), d.getDate() + (e.key === "Home" ? -off : 6 - off)));
    }
  };

  const shift = (n: number) => setView((v) => new Date(v.getFullYear(), v.getMonth() + n, 1));
  const navCls =
    "flex h-11 w-11 items-center justify-center rounded-full border border-chrome bg-white text-ink transition-all duration-200 hover:border-blue hover:bg-foam hover:text-blue active:scale-95 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-chrome disabled:hover:bg-white disabled:hover:text-ink";

  return (
    <div>
      <div className="mx-auto w-full max-w-md rounded-card border border-chrome bg-white p-3 shadow-card sm:p-4">
        <div className="mb-3 flex items-center justify-between">
          <button type="button" className={navCls} disabled={!canPrev} onClick={() => shift(-1)} aria-label="Mois précédent">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
          </button>
          <p className="font-display text-lg font-semibold capitalize text-ink" aria-live="polite">{MONTH_FMT.format(view)}</p>
          <button type="button" className={navCls} disabled={!canNext} onClick={() => shift(1)} aria-label="Mois suivant">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
          </button>
        </div>
        <div role="grid" aria-label="Choisir une date" ref={gridRef}>
          <div role="row" className="mb-1 grid grid-cols-7">
            {WEEK.map((w, i) => (
              <span key={i} role="columnheader" className="py-1 text-center text-xs font-semibold uppercase text-ink-soft">{w}</span>
            ))}
          </div>
          {Array.from({ length: cells.length / 7 }, (_, r) => (
            <div role="row" key={r} className="grid grid-cols-7">
              {cells.slice(r * 7, r * 7 + 7).map((d, i) => {
                if (!d) return <span key={i} role="gridcell" aria-hidden="true" />;
                const key = toDateKey(d);
                const ok = inRange(d) && isBookableDate(key);
                const sel = key === date;
                const isToday = key === todayKey;
                                return (
                  <span key={i} role="gridcell" aria-selected={sel} className="flex justify-center p-0.5">
                    <button
                      type="button"
                      data-key={key}
                      disabled={!ok}
                      tabIndex={key === tabKey ? 0 : -1}
                      aria-pressed={sel}
                      aria-current={isToday ? "date" : undefined}
                      aria-label={LABEL_FMT.format(d) + (isToday ? " (aujourd'hui)" : "") + (!ok ? " (indisponible)" : "")}
                      onClick={() => {
                        setFocusKey(key);
                        onDate(key);
                      }}
                      onKeyDown={(e) => onKey(e, d)}
                      className={`relative flex h-11 w-full max-w-[48px] items-center justify-center rounded-full text-[15px] font-semibold tabular-nums transition-all duration-200 ${
                        !ok
                          ? `cursor-not-allowed ${isToday ? "ring-1 ring-blue/50" : ""} text-chrome`
                          : sel
                            ? "bg-blue text-white shadow-card"
                            : "text-ink hover:scale-110 hover:bg-foam hover:text-blue active:scale-95"
                      } ${isToday && !sel ? "ring-1 ring-blue/50" : ""}`}
                    >
                      {d.getDate()}
                      {isToday && <span aria-hidden="true" className={`absolute bottom-1 h-1 w-1 rounded-full ${sel ? "bg-white" : "bg-blue"}`} />}
                    </button>
                  </span>
                );
              })}
            </div>
          ))}
        </div>
        <p className="mt-2 text-center text-xs text-ink-soft">Du lundi au samedi, à partir de demain. Fermé le dimanche.</p>
      </div>

      <div className="mt-5" aria-live="polite">
        {!date && <p className="text-ink-soft">Choisissez un jour pour voir les créneaux. Fermé le dimanche.</p>}
        {date && loading && <p className="text-ink-soft">Chargement des disponibilités…</p>}
        {date && error && (
          <div role="alert" className="rounded-card border border-err/40 bg-white p-4 text-err">
            <p>{error}</p>
            <button type="button" onClick={onRetry} className="mt-2 min-h-[44px] font-semibold underline">
              Réessayer
            </button>
          </div>
        )}
        {date && !loading && !error && (
          <>
            {conflictTime && (
              <p role="alert" className="mb-3 rounded-card border border-err/40 bg-white p-3 text-err">
                Le créneau de {conflictTime.replace(":", "h")} vient d&apos;être réservé par quelqu&apos;un d&apos;autre. Choisissez-en un autre.
              </p>
            )}
            <div className="mx-auto grid max-w-md grid-cols-3 gap-2 sm:gap-3">
              {OPEN_SLOTS.map((s) => {
                const taken = booked.includes(s);
                const sel = s === time && !taken;
                return (
                  <button
                    key={s}
                    type="button"
                    disabled={taken}
                    aria-pressed={sel}
                    onClick={() => onTime(s)}
                    className={`min-h-[52px] rounded-card border font-display text-base font-semibold tabular-nums transition-all duration-200 sm:text-lg ${!taken ? "hover:-translate-y-0.5 hover:shadow-card active:scale-95" : ""} ${
                      taken
                        ? "cursor-not-allowed border-transparent bg-paper-2/60 text-chrome line-through"
                        : sel
                          ? "border-blue bg-blue text-white"
                          : "border-chrome bg-white text-ink hover:border-blue"
                    }`}
                  >
                    {s.replace(":", "h")}
                    {taken && <span className="sr-only"> (déjà réservé)</span>}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
