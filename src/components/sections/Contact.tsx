"use client";

import type { ReactNode } from "react";
import Reveal from "@/components/fx/Reveal";
import SectionHeading from "@/components/fx/SectionHeading";
import Magnetic from "@/components/fx/Magnetic";
import { scrollToId } from "@/lib/booking-bus";
import { COMPANY, HOURS } from "@/lib/services";

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

const ROW = "group relative flex items-center gap-4 overflow-hidden px-2 py-6 text-paper md:gap-10 md:px-6 md:py-8";
const FILL = "pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-blue transition-transform duration-500 ease-out group-hover:scale-y-100 group-focus-visible:scale-y-100";
const FIELD = "relative flex min-w-0 flex-1 flex-col gap-1.5 md:flex-row md:items-center md:gap-10";
const LABEL = "relative shrink-0 text-xs md:text-sm font-semibold uppercase tracking-widest text-paper/70 md:w-40";
const VALUE = "relative min-w-0 flex-1 break-words font-display text-[1.65rem] font-bold leading-tight transition-transform duration-500 ease-out group-hover:translate-x-3 group-focus-visible:translate-x-3 md:text-4xl lg:text-[2.5rem]";
const ARROW = "relative shrink-0 transition-transform duration-500 ease-out group-hover:-rotate-45 group-focus-visible:-rotate-45";

function Row({ label, href, children, wrap }: { label: string; href?: string; children: ReactNode; wrap?: boolean }) {
  const inner = (
    <>
      <span aria-hidden="true" className={FILL} />
      {/* Mobile : libellé au-dessus de la valeur ; desktop : côte à côte */}
      <span className={FIELD}>
        <span className={LABEL}>{label}</span>
        <span className={`${VALUE} ${wrap ? "[overflow-wrap:anywhere] !text-[1.35rem] md:!text-3xl lg:!text-4xl" : ""}`}>{children}</span>
      </span>
      <span className={ARROW}><Arrow /></span>
    </>
  );
  return href ? (
    <a href={href} className={`${ROW} focus-visible:outline-offset-[-2px]`}>{inner}</a>
  ) : (
    <div className={ROW}>{inner}</div>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="section-card relative overflow-hidden bg-ink px-5 pb-20 pt-24 text-paper md:px-10 md:pb-28 md:pt-32">
      <div aria-hidden="true" className="pointer-events-none absolute -right-[10%] top-0 h-[60vmax] max-h-[800px] w-[60vmax] max-w-[800px]" style={{ background: "radial-gradient(closest-side, rgba(125,176,255,0.16), rgba(125,176,255,0))" }} />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading tone="dark" index="08" total="08" title={<>Parlons de <em>votre projet</em>.</>} />

        <Reveal className="mt-10 divide-y divide-paper/25 border-y border-paper/25">
          <Row label="Téléphone" href={COMPANY.phoneHref}><span className="tabular-nums">{COMPANY.phone}</span></Row>
          <Row label="Email" href={`mailto:${COMPANY.email}`} wrap>{COMPANY.email}</Row>
          <Row label="Zone">Vosges, Haute-Marne &amp; Nancy</Row>
          <Row label="Horaires"><span className="tabular-nums">{HOURS.days}, {HOURS.open.replace(":", " h ")} – {HOURS.close.replace(":", " h ")}</span></Row>
        </Reveal>

        <Reveal className="mt-12 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-3xl font-bold leading-tight md:text-4xl">Prêt à retrouver un intérieur <em>net</em> ?</p>
          <Magnetic>
            <button
              type="button"
              onClick={() => scrollToId("reserver")}
              className="min-h-[56px] rounded-full bg-blue px-10 text-lg font-semibold text-white transition-colors duration-200 hover:bg-blue-deep"
            >
              Réserver
            </button>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}
