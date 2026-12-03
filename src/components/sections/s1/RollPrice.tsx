"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

function Digit({ d, delay, go, reduce }: { d: number; delay: number; go: boolean; reduce: boolean | null }) {
  return (
    <span aria-hidden="true" className="relative inline-block overflow-hidden" style={{ height: "1.1em", lineHeight: "1.1em" }}>
      <motion.span
        className="block"
        initial={{ y: "0%" }}
        animate={{ y: go || reduce ? `${-d * 10}%` : "0%" }}
        transition={{ duration: reduce ? 0.01 : 1.1, delay: reduce ? 0 : delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {DIGITS.map((n) => (
          <span key={n} className="block text-center" style={{ height: "1.1em" }}>
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/** Prix qui défile comme un compteur (roll de chaque chiffre). */
export default function RollPrice({ value, className = "", delay = 0 }: { value: number; className?: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const reduce = useReducedMotion();
  const digits = String(value).split("").map(Number);
  return (
    <span ref={ref} className={`inline-flex items-baseline gap-[0.3em] tabular-nums ${className}`} aria-label={`dès ${value} €`}>
      <span aria-hidden="true" className="text-[0.5em] font-semibold">dès</span>
      <span className="inline-flex">
        {digits.map((d, i) => (
          <Digit key={i} d={d} go={inView} delay={delay + i * 0.08} reduce={reduce} />
        ))}
      </span>
      <span aria-hidden="true">€</span>
    </span>
  );
}
