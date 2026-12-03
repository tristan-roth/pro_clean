"use client";

import { motion, useReducedMotion } from "framer-motion";
import { getServiceById, getPetHairLevel, STAIN_SUPPLEMENT, parsePrice } from "@/lib/services";
import { formatDateTimeFr } from "@/lib/slots";
import type { PetHairLevel } from "@/lib/types";
import { euro } from "./lib";

export interface SummaryData {
  serviceId: string | null;
  pet: PetHairLevel | null;
  stains: boolean | null;
  date: string | null;
  time: string | null;
  total: number | null;
}

export function SummaryBody({ d }: { d: SummaryData }) {
  const s = d.serviceId ? getServiceById(d.serviceId) : undefined;
  const pet = d.pet ? getPetHairLevel(d.pet) : null;
  const Row = ({ a, b }: { a: string; b: string }) => (
    <div className="flex justify-between gap-4 py-2 text-sm">
      <dt className="text-ink-soft">{a}</dt>
      <dd className="text-right font-semibold tabular-nums text-ink">{b}</dd>
    </div>
  );
  if (!s) return <p className="text-sm text-ink-soft">Votre sélection apparaîtra ici.</p>;
  return (
    <dl className="divide-y divide-chrome/70">
      <Row a={s.name} b={euro(parsePrice(s.price))} />
      {pet && pet.supplement > 0 && <Row a={`Poils : ${pet.label.toLowerCase()}`} b={`+ ${euro(pet.supplement)}`} />}
      {d.stains && <Row a="Taches incrustées" b={`+ ${euro(STAIN_SUPPLEMENT)}`} />}
      {d.date && d.time && <Row a="Rendez-vous" b={formatDateTimeFr(d.date, d.time)} />}
    </dl>
  );
}

export function SummaryCard({ d }: { d: SummaryData }) {
  const reduce = useReducedMotion();
  return (
    <motion.aside
      aria-label="Récapitulatif"
      className="sticky top-28 hidden self-start overflow-hidden rounded-card border border-chrome bg-white p-6 shadow-card md:block"
      initial={reduce ? false : { opacity: 0, y: 28, scale: 0.96, clipPath: "inset(0% 0% 100% 0% round 14px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, clipPath: "inset(0% 0% 0% 0% round 14px)" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <h3 className="font-display text-lg font-semibold text-ink">Votre sélection</h3>
      <div className="mt-2">
        <SummaryBody d={d} />
      </div>
      {d.total !== null && (
        <div className="mt-4 border-t border-chrome pt-4">
          <p className="text-sm text-ink-soft">Estimation</p>
          <p className="font-display text-3xl font-bold tabular-nums text-ink">dès {euro(d.total)}</p>
          <p className="mt-1 text-xs text-ink-soft">Prix plancher, estimation finale sur place.</p>
        </div>
      )}
    </motion.aside>
  );
}
