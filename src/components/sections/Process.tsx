"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Bubbles } from "@/components/fx/Ambient";
import SectionHeading from "@/components/fx/SectionHeading";

const STEPS = [
  { t: "Réservation en ligne", d: "Vous choisissez la prestation, la date et le créneau en quelques minutes. Le prix plancher est affiché avant de confirmer." },
  { t: "Arrivée & diagnostic", d: "Je viens chez vous avec le matériel. On regarde ensemble l'état du textile ou de l'habitacle, les taches et les zones sensibles." },
  { t: "Aspiration & détachage", d: "Aspiration en profondeur de la poussière et des poils, puis traitement ciblé des taches avant le lavage." },
  { t: "Injection-extraction", d: "Une solution nettoyante est injectée dans le tissu pour décoller la saleté, puis aussitôt aspirée avec elle. L'eau sale ressort, le textile reste peu humide." },
  { t: "Séchage, contrôle & finition", d: "Séchage rapide, contrôle du résultat avec vous et finition. Vous retrouvez un intérieur sain, prêt à servir." },
];

function Step({ i, t, d, onActive }: { i: number; t: string; d: string; onActive: (i: number) => void }) {
  const ref = useRef<HTMLLIElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && onActive(i), { rootMargin: "-45% 0px -45% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [i, onActive]);
  return (
    <li ref={ref} className="relative pl-12 lg:min-h-[60vh] lg:pl-0 lg:pt-[18vh]">
      <span aria-hidden="true" className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-white font-display text-sm font-bold tabular-nums text-blue lg:hidden">
        {i + 1}
      </span>
      <h3 className="text-2xl font-bold text-white md:text-3xl">{t}</h3>
      <p className="mt-3 max-w-md text-base leading-relaxed text-white/90 lg:text-lg">{d}</p>
    </li>
  );
}

export default function Process() {
  const reduce = useReducedMotion();
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 70%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 400, damping: 30 });
  const level = reduce ? scrollYProgress : fill;

  return (
    <section id="methode" className="section-card bg-gradient-to-b from-blue to-blue-deep px-5 pb-28 pt-24 text-white md:px-10 lg:pb-36 lg:pt-32">
      {/* pas d overflow sur la section : le sticky de la colonne gauche reste actif */}
      <Bubbles tone="white" variant="outline" count={7} className="rounded-t-[32px]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          index="03"
          total="08"
          tone="dark"
          title={
            <>
              Une méthode <em>éprouvée.</em>
            </>
          }
        />
        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="hidden lg:block" aria-hidden="true">
            <div className="sticky top-28 flex h-[70vh] gap-8">
              <div className="relative w-1.5 overflow-hidden rounded-full bg-white/20">
                <motion.div className="absolute inset-x-0 bottom-0 origin-bottom rounded-full bg-white" style={{ scaleY: level, height: "100%" }} />
              </div>
              <div className="flex flex-col justify-center">
                <span className="font-display text-[12rem] font-bold leading-none tabular-nums text-white/90">0{active + 1}</span>
                <span className="mt-2 text-lg text-foam">sur 05</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div aria-hidden="true" className="absolute bottom-0 left-4 top-0 w-0.5 -translate-x-1/2 bg-white/20 lg:hidden">
              <motion.div className="h-full origin-top bg-white" style={{ scaleY: level }} />
            </div>
            <ol ref={list} className="space-y-10 lg:space-y-0">
              {STEPS.map((s, i) => (
                <Step key={s.t} i={i} t={s.t} d={s.d} onActive={setActive} />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
