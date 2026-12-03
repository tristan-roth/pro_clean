"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

/* Décors : aria-hidden, pointer-events none, transform/opacity uniquement, statiques en reduced-motion. */

const BASE = "pointer-events-none absolute inset-0 overflow-hidden";

type GlowColors = { a?: string; b?: string; c?: string };

/**
 * 3 halos (foam, blue, chrome par défaut) qui dérivent lentement.
 * `intensity` multiplie l'opacité (1 = nominal ; 0.5 = discret).
 */
export function MeshGlow({
  colors,
  intensity = 1,
  className = "",
}: {
  colors?: GlowColors;
  intensity?: number;
  className?: string;
}) {
  const c = { a: "#DCE9F7", b: "#1D5FD6", c: "#C9D1DA", ...colors };
  const halo = (color: string, alpha: string) => `radial-gradient(closest-side, ${color}${alpha}, ${color}00)`;
  const hex = (n: number) => Math.round(Math.min(255, Math.max(0, n * intensity * 255))).toString(16).padStart(2, "0");
  return (
    <div aria-hidden="true" className={`${BASE} ${className}`}>
      <div className="mesh-drift-a absolute -left-[15%] -top-[20%] h-[70vmax] w-[70vmax] max-h-[900px] max-w-[900px]" style={{ background: halo(c.a, hex(0.9)) }} />
      <div className="mesh-drift-b absolute -right-[20%] top-[5%] h-[60vmax] w-[60vmax] max-h-[800px] max-w-[800px]" style={{ background: halo(c.b, hex(0.12)) }} />
      <div className="mesh-drift-c absolute -bottom-[25%] left-[20%] h-[55vmax] w-[55vmax] max-h-[760px] max-w-[760px]" style={{ background: halo(c.c, hex(0.6)) }} />
    </div>
  );
}

const BUBBLES = [
  { x: 6, y: 12, s: 120, sp: 40, d: 0 },
  { x: 82, y: 8, s: 70, sp: -30, d: 1.2 },
  { x: 90, y: 55, s: 160, sp: 50, d: 2.4 },
  { x: 18, y: 62, s: 90, sp: -40, d: 0.6 },
  { x: 48, y: 82, s: 60, sp: 30, d: 1.8 },
  { x: 64, y: 28, s: 44, sp: -25, d: 3 },
  { x: 33, y: 30, s: 36, sp: 20, d: 2 },
];

function Bubble({
  b,
  progress,
  reduce,
  look,
}: {
  b: (typeof BUBBLES)[number];
  progress: MotionValue<number>;
  reduce: boolean | null;
  look: { border: string; bg: string };
}) {
  const y = useTransform(progress, [0, 1], [-b.sp, b.sp]);
  return (
    <motion.span className="absolute" style={{ left: `${b.x}%`, top: `${b.y}%`, y: reduce ? 0 : y }}>
      <span
        className="bubble-float block rounded-full"
        style={{
          width: b.s,
          height: b.s,
          border: `1px solid ${look.border}`,
          background: look.bg,
          animationDelay: `${b.d}s`,
        }}
      />
    </motion.span>
  );
}

/**
 * Cercles fins qui flottent en parallaxe.
 * tone: "light" (sur fond clair : contour bleu léger), "dark" (sur fond ink), "white" (sur bleu : blanc à 8 %).
 * variant: "outline" | "filled" (rempli foam / couleur du ton). `count` : 1 à 7.
 */
export function Bubbles({
  tone = "light",
  variant = "outline",
  count = 6,
  className = "",
}: {
  tone?: "light" | "dark" | "white";
  variant?: "outline" | "filled";
  count?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const col = tone === "white" ? "255,255,255" : tone === "dark" ? "125,176,255" : "29,95,214";
  const a = tone === "white" ? 0.08 : tone === "dark" ? 0.18 : 0.16;
  const look =
    variant === "filled"
      ? { border: "transparent", bg: tone === "light" ? "rgba(220,233,247,0.7)" : `rgba(${col},${a})` }
      : { border: `rgba(${col},${tone === "white" ? 0.22 : a + 0.06})`, bg: "transparent" };
  return (
    <div ref={ref} aria-hidden="true" className={`${BASE} ${className}`}>
      {BUBBLES.slice(0, Math.max(1, Math.min(7, count))).map((b, i) => (
        <Bubble key={i} b={b} progress={scrollYProgress} reduce={reduce} look={look} />
      ))}
    </div>
  );
}

/** Grille de points très légère. tone: "light" (sur paper) | "dark" (sur ink). */
export function DotGrid({
  tone = "light",
  opacity = 0.35,
  gap = 28,
  className = "",
}: {
  tone?: "light" | "dark";
  opacity?: number;
  gap?: number;
  className?: string;
}) {
  const color = tone === "dark" ? "rgba(245,243,238,0.5)" : "rgba(11,27,51,0.28)";
  return (
    <div
      aria-hidden="true"
      className={`${BASE} ${className}`}
      style={{
        opacity,
        backgroundImage: `radial-gradient(circle, ${color} 1px, transparent 1.5px)`,
        backgroundSize: `${gap}px ${gap}px`,
        maskImage: "radial-gradient(ellipse at center, #000 40%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(ellipse at center, #000 40%, transparent 100%)",
      }}
    />
  );
}
