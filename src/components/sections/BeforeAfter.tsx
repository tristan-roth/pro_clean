"use client";

import Image from "next/image";
import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import CompareSlider from "@/components/ui/CompareSlider";
import SectionHeading from "@/components/fx/SectionHeading";
import WipeReveal from "@/components/fx/WipeReveal";
import { BY_CATEGORY, CATEGORIES, type CategoryId } from "@/lib/cases";

const pad = (n: number) => String(n).padStart(2, "0");

export default function BeforeAfter() {
  const reduce = useReducedMotion();
  const cats = useMemo(() => CATEGORIES.filter((c) => BY_CATEGORY[c.id].length > 0), []);
  const [cat, setCat] = useState<CategoryId>(cats[0].id);
  const [idx, setIdx] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const section = useRef<HTMLElement>(null);
  const list = BY_CATEGORY[cat];
  const c = list[idx] ?? list[0];

  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["8%", "-30%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-30%", "8%"]);

  const pick = (id: CategoryId) => { setCat(id); setIdx(0); };
  const onKey = (e: KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (cats.findIndex((k) => k.id === cat) + d + cats.length) % cats.length;
    pick(cats[n].id);
    tabs.current[n]?.focus();
  };

  const outline = { WebkitTextStroke: "1.5px rgb(255 255 255 / 0.07)", color: "transparent" } as const;

  return (
    <section ref={section} id="avant-apres" className="section-card relative overflow-hidden bg-ink px-5 pb-24 pt-20 text-paper md:px-10 md:pb-32 md:pt-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
        <motion.div style={{ x: x1, ...outline }} className="absolute left-0 top-[8%] whitespace-nowrap font-display text-[26vw] font-bold leading-none">AVANT / APRÈS</motion.div>
        <motion.div style={{ x: x2, ...outline }} className="absolute left-0 top-[52%] whitespace-nowrap font-display text-[26vw] font-bold leading-none">AVANT / APRÈS</motion.div>
        <div className="absolute left-1/2 top-[55%] h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(closest-side, rgb(29 95 214 / 0.38), transparent)" }} />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          tone="dark"
          index="01"
          total="08"
          title={<>La différence <em>se voit</em>.</>}
        >
          <p>Des interventions réelles, réalisées chez nos clients. Faites glisser pour comparer.</p>
        </SectionHeading>

        <div role="tablist" aria-label="Catégories" className="mt-10 flex flex-wrap gap-3" onKeyDown={onKey}>
          {cats.map((k, i) => {
            const on = k.id === cat;
            return (
              <button
                key={k.id}
                ref={(el) => { tabs.current[i] = el; }}
                role="tab"
                id={`ba-tab-${k.id}`}
                aria-selected={on}
                aria-controls="ba-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => pick(k.id)}
                className={`relative min-h-[56px] rounded-full border-2 px-6 font-display text-lg font-semibold tracking-tight transition-colors duration-200 md:min-h-[68px] md:px-9 md:text-2xl ${on ? "border-transparent text-ink" : "border-paper/30 text-paper hover:border-paper"}`}
              >
                {on && <motion.span layoutId="ba-pill" className="absolute inset-0 rounded-full bg-paper" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="relative">{k.label}</span>
              </button>
            );
          })}
        </div>

        <div id="ba-panel" role="tabpanel" aria-labelledby={`ba-tab-${cat}`} className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-start lg:gap-12">
          <div className="mx-auto w-full max-w-xl lg:max-w-none">
            <WipeReveal key={`${cat}-${c.id}`} duration={0.7}>
              <CompareSlider
                avant={c.avant}
                apres={c.apres}
                width={c.width}
                height={c.height}
                altAvant={c.altAvant}
                altApres={c.altApres}
                sizes="(min-width: 1024px) 640px, 92vw"
                className="lg:max-h-[78vh]"
              />
            </WipeReveal>
          </div>

          <div>
            <div className="mb-4 flex items-baseline justify-between text-sm text-paper/70">
              <span className="font-semibold">{c.label}</span>
              <span className="tabular-nums" aria-live="polite">{pad(idx + 1)} / {pad(list.length)}</span>
            </div>
            <ul aria-label="Vignettes des cas" className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 lg:mx-0 lg:grid lg:grid-cols-2 lg:overflow-visible lg:px-0">
              {list.map((k, i) => {
                const on = i === idx;
                return (
                  <li key={k.id} className="w-[42%] shrink-0 snap-start sm:w-[30%] lg:w-auto">
                    <button
                      onClick={() => setIdx(i)}
                      data-cursor="Voir"
                      aria-label={`Afficher le cas : ${k.label}`}
                      aria-current={on}
                      className={`group relative block aspect-[3/4] w-full overflow-hidden rounded-xl text-left transition-opacity duration-200 ${on ? "" : "opacity-65 hover:opacity-100"}`}
                    >
                      <Image src={k.apres} alt="" width={k.width} height={k.height} sizes="(min-width: 1024px) 176px, 42vw" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
                      <span className="absolute inset-x-3 bottom-2.5 flex items-end justify-between text-xs font-semibold text-paper">
                        <span>{k.label}</span>
                        <span className="tabular-nums opacity-70">{pad(i + 1)}</span>
                      </span>
                      <AnimatePresence>
                        {on && (
                          <motion.span
                            layoutId={`ba-ring-${cat}`}
                            className="pointer-events-none absolute inset-0 rounded-xl border-[3px] border-blue-light"
                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          />
                        )}
                      </AnimatePresence>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
