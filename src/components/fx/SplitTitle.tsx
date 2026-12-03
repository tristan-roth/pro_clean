"use client";

import { Children, Fragment, isValidElement, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Props = { children: ReactNode; as?: "h1" | "h2" | "h3"; className?: string; delay?: number };

/**
 * Titre dont les mots, masqués, montent un à un. Accepte du texte et des <em>.
 * Le texte complet reste lisible par les lecteurs d'écran (aria-label).
 */
export default function SplitTitle({ children, as = "h2", className, delay = 0 }: Props) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  let i = 0;

  const label = (nodes: ReactNode): string =>
    Children.toArray(nodes)
      .map((n) =>
        typeof n === "string" || typeof n === "number"
          ? String(n)
          : isValidElement(n)
            ? label((n.props as { children?: ReactNode }).children)
            : "",
      )
      .join("");

  const GLUE = /^[.,!?;:…»)]+/;

  const mask = (w: string, em: boolean) => {
    const idx = i++;
    const m = (
      <motion.span
        style={{ display: "inline-block" }}
        variants={{
          hidden: { y: reduce ? 0 : "110%", opacity: reduce ? 0 : 1 },
          show: { y: 0, opacity: 1, transition: { duration: reduce ? 0.01 : 0.8, delay: delay + idx * 0.06, ease: [0.16, 1, 0.3, 1] } },
        }}
      >
        {w}
      </motion.span>
    );
    return (
      <span style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", paddingBottom: "0.1em", marginBottom: "-0.1em" }}>
        {em ? <em>{m}</em> : m}
      </span>
    );
  };

  // Mots à plat ; une ponctuation en tête de nœud se rattache au mot précédent.
  const tokens: { w: string; em: boolean; trail: string }[] = [];
  const push = (text: string, em: boolean) => {
    text
      .split(/\s+/)
      .filter(Boolean)
      .forEach((w, k) => {
        const m = k === 0 && !/^\s/.test(text) && tokens.length ? w.match(GLUE) : null;
        if (m) {
          tokens[tokens.length - 1].trail += m[0];
          w = w.slice(m[0].length);
        }
        if (w) tokens.push({ w, em, trail: "" });
      });
  };
  Children.toArray(children).forEach((child) => {
    if (typeof child === "string" || typeof child === "number") push(String(child), false);
    else if (isValidElement(child)) push(label((child.props as { children?: ReactNode }).children), true);
  });

  const parts: ReactNode[] = tokens.map((t, k) => (
    <span key={k} aria-hidden="true" style={t.trail ? { whiteSpace: "nowrap" } : undefined}>
      {mask(t.w, t.em)}
      {t.trail}
      {" "}
    </span>
  ));

  return (
    <Tag
      className={className}
      aria-label={label(children).replace(/\s+/g, " ").trim()}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      {parts.map((p, k) => (
        <Fragment key={k}>{p}</Fragment>
      ))}
    </Tag>
  );
}
