"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  PET_HAIR_LEVELS, QUOTE_CATEGORIES, STAIN_SUPPLEMENT, getServiceById, minPriceForQuoteCategory,
  parsePrice, servicesForQuoteCategory,
} from "@/lib/services";
import { onSelectService } from "@/lib/booking-bus";
import type { AvailabilityResponse, BookingRequest, BookingResponse, PetHairLevel, QuoteCategory } from "@/lib/types";
import Tile from "./Tile";
import DateSlots from "./DateSlots";
import DetailsForm, { EMPTY_DETAILS, validateDetails, type Details } from "./DetailsForm";
import { SummaryBody, SummaryCard, type SummaryData } from "./Summary";
import Confirmation, { CheckMark } from "./Confirmation";
import { computeTotal, euro } from "./lib";

const TITLES = [
  "",
  "Que faut-il nettoyer ?",
  "Quelle prestation ?",
  "Y a-t-il des poils d'animaux ?",
  "Des taches incrustées ?",
  "Quand passer ?",
  "Vos coordonnées",
  "Réservation confirmée",
];
const LABELS = ["", "Famille", "Prestation", "Poils", "Taches", "Date", "Coordonnées", "Confirmation"];
const EASE = [0.65, 0, 0.35, 1] as const;
const FORM_ID = "booking-details";

export default function BookingFlow() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(1);
  const [dir, setDir] = useState(1);
  const [family, setFamily] = useState<QuoteCategory | null>(null);
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [pet, setPet] = useState<PetHairLevel | null>(null);
  const [stains, setStains] = useState<boolean | null>(null);
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [details, setDetails] = useState<Details>(EMPTY_DETAILS);
  const [booked, setBooked] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [availError, setAvailError] = useState<string | null>(null);
  const [conflictTime, setConflictTime] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  const total = computeTotal(serviceId, pet ?? "aucun", stains);
  const summary: SummaryData = { serviceId, pet, stains, date, time, total };

  const go = useCallback((n: number) => {
    setStep((cur) => {
      setDir(n >= cur ? 1 : -1);
      return n;
    });
    setExpanded(false);
  }, []);

  // Focus sur le titre dès que la nouvelle étape est montée (ref stable : appelé au montage seulement).
  const firstTitle = useRef(true);
  const titleRef = useCallback(
    (el: HTMLHeadingElement | null) => {
      if (!el) return;
      if (firstTitle.current) {
        firstTitle.current = false;
        return;
      }
      el.focus({ preventScroll: true });
      const sec = document.getElementById("reserver");
      if (sec && sec.getBoundingClientRect().top < 0) sec.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
    },
    [reduce],
  );

  // Pré-sélection depuis la section Services.
  useEffect(
    () =>
      onSelectService((id) => {
        const s = getServiceById(id);
        if (!s) return;
        const fam = QUOTE_CATEGORIES.find((c) => c.categories.includes(s.category));
        if (!fam) return;
        setFamily(fam.id);
        setServiceId(id);
        setDate(null);
        setTime(null);
        go(3);
      }),
    [go],
  );

  useEffect(() => () => clearTimeout(timer.current), []);

  const auto = (n: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => go(n), reduce ? 0 : 220);
  };

  const loadAvail = useCallback(async (d: string) => {
    setLoading(true);
    setAvailError(null);
    try {
      const res = await fetch(`/api/availability?date=${d}`, { cache: "no-store" });
      if (!res.ok) throw new Error();
      const data: AvailabilityResponse = await res.json();
      setBooked(data.booked);
      setTime((t) => (t && data.booked.includes(t) ? null : t));
    } catch {
      setAvailError("Impossible de charger les disponibilités. Vérifiez votre connexion.");
    } finally {
      setLoading(false);
    }
  }, []);

  const pickDate = (d: string) => {
    setDate(d);
    setTime(null);
    setConflictTime(null);
    setBooked([]);
    void loadAvail(d);
  };

  const fullAddress = `${details.address.trim()}, ${details.postal.trim()} ${details.city.trim()}`;

  const submit = async () => {
    if (!serviceId || !date || !time) return;
    setSubmitting(true);
    setSubmitError(null);
    const body: BookingRequest = {
      serviceId, date, time,
      firstName: details.firstName.trim(),
      lastName: details.lastName.trim(),
      phone: details.phone.trim(),
      email: details.email.trim(),
      address: fullAddress,
      notes: details.notes.trim() || undefined,
      petHairLevel: pet ?? "aucun",
      incrustedStains: stains === true,
    };
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data: BookingResponse = await res.json().catch(() => ({ ok: false }));
      if (res.status === 409) {
        setConflictTime(time);
        setTime(null);
        go(5);
        void loadAvail(date);
      } else if (res.ok && data.ok) {
        go(7);
      } else {
        setSubmitError(data.error ?? "Une erreur est survenue. Réessayez ou appelez-nous.");
      }
    } catch {
      setSubmitError("Connexion impossible. Vérifiez votre réseau puis réessayez.");
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setFamily(null); setServiceId(null); setPet(null); setStains(null);
    setDate(null); setTime(null); setDetails(EMPTY_DETAILS); setBooked([]);
    setConflictTime(null); setSubmitError(null);
    go(1);
  };

  const canContinue = step === 5 ? !!date && !!time : step === 6 ? Object.keys(validateDetails(details)).length === 0 : false;
  const variants = {
    enter: (d: number) => ({ opacity: 0, x: reduce ? 0 : 40 * d }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: reduce ? 0 : -40 * d }),
  };
  const progress = ((step - 1) / (LABELS.length - 2)) * 100;

  const content = () => {
    switch (step) {
      case 1:
        return (
          <div className="grid gap-3">
            {QUOTE_CATEGORIES.map((c) => (
              <Tile key={c.id} title={c.label} hint={c.description} selected={family === c.id}
                right={`dès ${euro(minPriceForQuoteCategory(c.id))}`}
                onClick={() => {
                  if (family !== c.id) setServiceId(null);
                  setFamily(c.id);
                  auto(2);
                }} />
            ))}
          </div>
        );
      case 2:
        return (
          <div className="grid gap-3">
            {servicesForQuoteCategory(family ?? "vehicule").map((s) => (
              <Tile key={s.id} title={s.name} hint={s.duration} selected={serviceId === s.id}
                right={`dès ${euro(parsePrice(s.price))}`}
                onClick={() => { setServiceId(s.id); auto(3); }} />
            ))}
          </div>
        );
      case 3:
        return (
          <div className="grid gap-3 sm:grid-cols-2">
            {PET_HAIR_LEVELS.map((l) => (
              <Tile key={l.id} title={l.label} selected={pet === l.id}
                right={l.supplement ? `+ ${euro(l.supplement)}` : "inclus"}
                onClick={() => { setPet(l.id); auto(4); }} />
            ))}
          </div>
        );
      case 4:
        return (
          <div className="grid gap-3 sm:grid-cols-2">
            <Tile title="Non" hint="Salissures ordinaires" selected={stains === false}
              onClick={() => { setStains(false); auto(5); }} />
            <Tile title="Oui" hint="Taches anciennes, auréoles, traces séchées" selected={stains === true}
              right={`+ ${euro(STAIN_SUPPLEMENT)}`}
              onClick={() => { setStains(true); auto(5); }} />
          </div>
        );
      case 5:
        return (
          <DateSlots date={date} time={time} booked={booked} loading={loading} error={availError}
            conflictTime={conflictTime} onDate={pickDate} onTime={(t) => { setTime(t); setConflictTime(null); }}
            onRetry={() => date && loadAvail(date)} />
        );
      case 6:
        return (
          <DetailsForm formId={FORM_ID} value={details} onChange={setDetails} onSubmit={submit}
            submitting={submitting} serverError={submitError} />
        );
      default:
        return serviceId && date && time && total !== null ? (
          <Confirmation serviceId={serviceId} date={date} time={time} address={fullAddress}
            email={details.email.trim()} total={total} onReset={reset} />
        ) : null;
    }
  };

  const showSummary = step < 7 && !!serviceId;

  return (
    <div className="mx-auto max-w-6xl">
      {/* Ligne d'eau */}
      <div className="mb-8" role="progressbar" aria-valuemin={1} aria-valuemax={7} aria-valuenow={step}
        aria-label={`Étape ${step} sur 7 : ${LABELS[step]}`}>
        <div className="relative h-[6px] overflow-hidden rounded-full bg-chrome/60">
          <motion.div className="absolute inset-y-0 left-0 rounded-full bg-blue"
            initial={false} animate={{ width: `${Math.max(progress, 4)}%` }}
            transition={{ duration: reduce ? 0 : 0.45, ease: EASE }} />
        </div>
        <p className="mt-2 text-sm text-ink-soft">Étape {step} sur 7 · {LABELS[step]}</p>
      </div>

      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_340px] md:gap-12">
        <div className="min-w-0">
          <div className="overflow-hidden">
            <AnimatePresence mode="wait" custom={dir} initial={false}>
              <motion.div key={step} custom={dir} variants={variants} initial="enter" animate="center" exit="exit"
                transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}>
                <h3 ref={titleRef} tabIndex={-1} aria-live="polite"
                  className="mb-6 flex items-center gap-3 font-display text-3xl font-semibold leading-tight tracking-tight text-ink outline-none md:gap-4 md:text-4xl">
                  {step === 7 && <CheckMark />}
                  {TITLES[step]}
                </h3>
                {content()}
              </motion.div>
            </AnimatePresence>
          </div>

          {step > 1 && step < 7 && (
            <button type="button" onClick={() => go(step - 1)}
              className="mt-6 inline-flex min-h-[48px] items-center gap-2 font-semibold text-ink-soft hover:text-ink">
              <span aria-hidden="true">←</span> Retour
            </button>
          )}
          {step === 5 && (
            <button type="button" disabled={!canContinue} onClick={() => go(6)}
              className="mt-6 hidden min-h-[56px] rounded-full bg-blue px-8 font-display text-lg font-semibold text-white transition-colors hover:bg-blue-deep disabled:opacity-40 md:ml-6 md:inline-block">
              Continuer
            </button>
          )}
        </div>

        {showSummary && <SummaryCard d={summary} />}
      </div>

      {/* Barre mobile */}
      {showSummary && (
        <div className="sticky bottom-0 z-20 -mx-5 mt-8 border-t border-chrome bg-paper/95 px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur md:hidden">
          {expanded && (
            <div className="mb-3 max-h-[40vh] overflow-y-auto">
              <SummaryBody d={summary} />
            </div>
          )}
          <div className="flex items-center gap-3">
            <button type="button" aria-expanded={expanded} onClick={() => setExpanded((v) => !v)}
              className="min-h-[48px] flex-1 text-left">
              <span className="block text-xs text-ink-soft">Estimation {expanded ? "▾" : "▴"}</span>
              <span className="font-display text-xl font-bold tabular-nums text-ink">
                {total !== null ? `dès ${euro(total)}` : "—"}
              </span>
            </button>
            {(step === 5 || step === 6) && (
              step === 6 ? (
                <button type="submit" form={FORM_ID} disabled={submitting}
                  className="min-h-[52px] rounded-full bg-blue px-6 font-display font-semibold text-white disabled:opacity-60">
                  {submitting ? "Envoi…" : "Confirmer"}
                </button>
              ) : (
                <button type="button" disabled={!canContinue} onClick={() => go(6)}
                  className="min-h-[52px] rounded-full bg-blue px-6 font-display font-semibold text-white disabled:opacity-40">
                  Continuer
                </button>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}
