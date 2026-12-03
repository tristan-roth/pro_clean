"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import SplitTitle from "./SplitTitle";

type Props = {
  title: ReactNode;
  /** Numéro de section, ex. "02" */
  index?: string;
  /** Total, ex. "08" */
  total?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** Paragraphe d'intro optionnel sous le titre */
  children?: ReactNode;
};

/** H2 révélé mot à mot, filet qui se trace, index « 02 / 08 » discret. */
export default function SectionHeading({ title, index, total, tone = "light", align = "left", as = "h2", className = "", children }: Props) {
  const reduce = useReducedMotion();
  const dark = tone === "dark";
  const center = align === "center";
  return (
    <div className={`${center ? "text-center" : ""} ${className}`}>
      <div className={`flex items-end gap-6 ${center ? "justify-center" : "justify-between"}`}>
        <SplitTitle as={as} className={dark ? "text-paper" : "text-ink"}>
          {title}
        </SplitTitle>
      </div>
      <motion.span
        aria-hidden="true"
        className={`mt-5 block h-px w-full ${center ? "origin-center" : "origin-left"} ${dark ? "bg-paper/25" : "bg-ink/20"}`}
        initial={{ scaleX: reduce ? 1 : 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: reduce ? 0.01 : 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      />
      {children && <div className={`mt-6 max-w-2xl text-base leading-relaxed lg:text-lg ${center ? "mx-auto" : ""} ${dark ? "text-paper/75" : "text-ink-soft"}`}>{children}</div>}
    </div>
  );
}
