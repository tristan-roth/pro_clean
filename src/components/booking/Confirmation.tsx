"use client";

import { motion, useReducedMotion } from "framer-motion";
import { COMPANY, getServiceById } from "@/lib/services";
import { formatDateTimeFr } from "@/lib/slots";
import { buildIcs, downloadIcs, durationMinutes, euro } from "./lib";

interface Props {
  serviceId: string;
  date: string;
  time: string;
  address: string;
  email: string;
  total: number;
  onReset: () => void;
}

export default function Confirmation({ serviceId, date, time, address, email, total, onReset }: Props) {
  const reduce = useReducedMotion();
  const s = getServiceById(serviceId)!;
  const addIcs = () =>
    downloadIcs(
      buildIcs({
        title: `${s.name} — ${COMPANY.name}`,
        dateKey: date,
        time,
        minutes: durationMinutes(s.duration),
        location: address,
        description: `Estimation : dès ${total} €. Contact : ${COMPANY.phone}`,
      }),
      `proclean-${date}.ics`,
    );
  return (
    <div>
      <dl className="mt-2 divide-y divide-chrome/70 rounded-card border border-chrome bg-white px-5 text-left">
        {[
          ["Prestation", s.name],
          ["Rendez-vous", formatDateTimeFr(date, time)],
          ["Adresse", address],
          ["Estimation", `dès ${euro(total)} (estimation, prix final sur place)`],
        ].map(([a, b]) => (
          <div key={a} className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-6">
            <dt className="text-sm text-ink-soft">{a}</dt>
            <dd className="font-semibold text-ink sm:text-right">{b}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 text-ink-soft">
        Un email de confirmation vous a été envoyé à <strong className="text-ink">{email}</strong>.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={addIcs} className="min-h-[56px] rounded-full bg-blue px-8 font-display text-lg font-semibold text-white transition-colors hover:bg-blue-deep">
          Ajouter au calendrier
        </button>
        <a href={COMPANY.phoneHref} className="flex min-h-[56px] items-center justify-center rounded-full border border-ink px-8 font-display text-lg font-semibold text-ink transition-colors hover:bg-ink hover:text-paper">
          Appeler {COMPANY.phone}
        </a>
      </div>
      <button type="button" onClick={onReset} className="mt-6 min-h-[44px] text-sm font-semibold text-ink-soft underline">
        Faire une autre réservation
      </button>
    </div>
  );
}

/** Coche animée affichée devant le titre « Réservation confirmée ». */
export function CheckMark() {
  const reduce = useReducedMotion();
  return (
  <svg width="44" height="44" viewBox="0 0 72 72" fill="none" aria-hidden="true" className="shrink-0">
    <motion.circle
      cx="36" cy="36" r="32" stroke="#1F8A5B" strokeWidth="4"
      initial={(reduce ? false : { pathLength: 0 }) as never} animate={{ pathLength: 1 } as never}
      transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
    />
    <motion.path
      d="M22 37l10 10 18-21" stroke="#1F8A5B" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"
      initial={(reduce ? false : { pathLength: 0 }) as never} animate={{ pathLength: 1 } as never}
      transition={{ duration: 0.45, delay: 0.5, ease: [0.65, 0, 0.35, 1] }}
    />
  </svg>
  );
}
