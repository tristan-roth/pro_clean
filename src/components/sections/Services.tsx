"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { Bubbles } from "@/components/fx/Ambient";
import Reveal from "@/components/fx/Reveal";
import SectionHeading from "@/components/fx/SectionHeading";
import RollPrice from "./s1/RollPrice";
import { PET_HAIR_LEVELS, QUOTE_CATEGORIES, STAIN_SUPPLEMENT, parsePrice, servicesForQuoteCategory } from "@/lib/services";
import { selectService } from "@/lib/booking-bus";

const OUT = [0.16, 1, 0.3, 1] as const;
const SWIPE = [0.65, 0, 0.35, 1] as const;

/* Toutes les valeurs de clip-path sont en % (interpolation fiable) ; marge négative = l'ombre reste visible. */
const CLOSED_TOP = "inset(-12% -6% 100% -6%)";
const CLOSED_BOTTOM = "inset(100% -6% -12% -6%)";
const OPEN = "inset(-12% -6% -12% -6%)";

export default function Services() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const cat = QUOTE_CATEGORIES[active];
  const list = servicesForQuoteCategory(cat.id);

  const onKey = (e: KeyboardEvent) => {
    const n = QUOTE_CATEGORIES.length;
    let next = active;
    if (e.key === "ArrowRight") next = (active + 1) % n;
    else if (e.key === "ArrowLeft") next = (active - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  const listV: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.07 } },
    exit: { transition: { staggerChildren: reduce ? 0 : 0.06 } },
  };
  const cardV: Variants = reduce
    ? { hidden: { opacity: 0 }, show: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        hidden: { clipPath: CLOSED_BOTTOM, rotate: 2, y: 30, opacity: 1 },
        show: { clipPath: OPEN, rotate: 0, y: 0, opacity: 1, transition: { duration: 0.8, ease: OUT } },
        exit: { clipPath: CLOSED_TOP, rotate: -1, y: -16, transition: { duration: 0.38, ease: SWIPE } },
      };

  const supplements = PET_HAIR_LEVELS.filter((l) => l.supplement > 0);

  return (
    <section id="prestations" className="relative overflow-hidden px-5 pb-32 pt-20 md:px-10 lg:pb-40 lg:pt-28">
      <Bubbles tone="light" variant="outline" count={6} />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          total="08"
          title={
            <>
              Des tarifs <em>clairs.</em>
            </>
          }
        >
          Choisissez votre famille de soins. Prix plancher, estimation finale sur place.
        </SectionHeading>

        <Reveal delay={0.1} className="mt-10">
          <div role="tablist" aria-label="Familles de prestations" onKeyDown={onKey} className="relative inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-ink/10 bg-white/70 p-1.5 backdrop-blur-sm">
            {QUOTE_CATEGORIES.map((c, i) => (
              <button
                key={c.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`tab-${c.id}`}
                aria-selected={i === active}
                aria-controls={`panel-${c.id}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                className={`relative min-h-[56px] whitespace-nowrap rounded-full px-6 font-display text-lg font-semibold tracking-tight transition-colors duration-300 md:min-h-[68px] md:px-9 md:text-2xl ${
                  i === active ? "text-white" : "text-ink hover:text-blue"
                }`}
              >
                {i === active && (
                  <motion.span
                    layoutId="services-pill"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative">{c.label}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div role="tabpanel" id={`panel-${cat.id}`} aria-labelledby={`tab-${cat.id}`} tabIndex={0} className="mt-8 md:min-h-[19rem]">
          <AnimatePresence mode="wait">
            <motion.ul
              key={cat.id}
              variants={listV}
              initial="hidden"
              whileInView="show"
              exit="exit"
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              className="grid gap-5 md:grid-cols-2"
            >
              {list.map((s, idx) => (
                <motion.li key={s.id} variants={cardV} style={{ transformOrigin: idx % 2 ? "100% 100%" : "0% 100%" }} className="group relative flex flex-col overflow-hidden rounded-card border border-chrome bg-white p-6 shadow-card transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_24px_44px_-18px_rgb(29_95_214/0.35)] md:p-7">
                  <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-foam/70 transition-transform duration-500 ease-out group-hover:scale-y-100" />
                  <div className="relative flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-2xl font-bold leading-tight">{s.name}</h3>
                      <RollPrice value={parsePrice(s.price)} delay={0.25 + idx * 0.07} className="shrink-0 font-display text-3xl font-bold text-blue-deep" />
                    </div>
                    <p className="mt-1 text-sm font-medium text-ink-soft">{s.duration}</p>
                    <p className="mt-4 text-ink-soft">{s.description}</p>
                    <ul className="mt-4 space-y-1.5 text-sm">
                      {s.highlights.map((h) => (
                        <li key={h} className="flex gap-2">
                          <span aria-hidden="true" className="mt-0.5 text-blue">✓</span>
                          {h}
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => selectService(s.id)}
                      className="group/btn relative mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 self-start overflow-hidden rounded-full bg-blue px-6 font-semibold text-white"
                    >
                      <span aria-hidden="true" className="absolute inset-0 translate-y-full bg-ink transition-transform duration-300 ease-out group-hover/btn:translate-y-0" />
                      <span className="relative">Réserver ce soin</span>
                      <span aria-hidden="true" className="relative transition-transform duration-300 group-hover/btn:translate-x-1">→</span>
                    </button>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <Reveal className="h-full">
            <section aria-labelledby="supp-poils" className="group relative h-full overflow-hidden rounded-card border border-chrome bg-paper-2 px-5 py-4 transition-transform duration-300 ease-out hover:-translate-y-1 md:px-6 md:py-5">
              <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-foam transition-transform duration-500 ease-out group-hover:scale-y-100" />
              <div className="relative">
                <h3 id="supp-poils" className="text-xl font-bold">Poils d&apos;animaux</h3>
                <p className="mt-1 text-sm text-ink-soft">Supplément selon la quantité</p>
                <ul className="mt-3 grid grid-cols-3 gap-2">
                  {supplements.map((l) => (
                    <li key={l.id} className="flex flex-col rounded-xl bg-white/70 px-3 py-2">
                      <span className="text-sm text-ink-soft">{l.label}</span>
                      <span className="font-display text-xl font-bold tabular-nums md:text-2xl">+ {l.supplement} €</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </Reveal>
          <Reveal delay={0.1} className="h-full">
            <section aria-labelledby="supp-taches" className="group relative flex h-full items-end justify-between gap-4 overflow-hidden rounded-card bg-ink px-5 py-4 text-white transition-transform duration-300 ease-out hover:-translate-y-1 md:px-6 md:py-5">
              <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-blue transition-transform duration-500 ease-out group-hover:scale-y-100" />
              <div className="relative">
                <h3 id="supp-taches" className="text-xl font-bold">Taches incrustées</h3>
                <p className="mt-1 text-sm text-white/75">Supplément fixe</p>
              </div>
              <p className="relative shrink-0 font-display text-5xl font-bold tabular-nums leading-none md:text-6xl">+ {STAIN_SUPPLEMENT} €</p>
            </section>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
