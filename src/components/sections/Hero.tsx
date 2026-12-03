"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { MeshGlow } from "@/components/fx/Ambient";
import Magnetic from "@/components/fx/Magnetic";
import { CASES } from "@/lib/cases";
import { COMPANY, SERVICES, parsePrice } from "@/lib/services";
import { scrollToId } from "@/lib/booking-bus";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const MIN_PRICE = Math.min(...SERVICES.map((s) => parsePrice(s.price)));
const OUT = [0.16, 1, 0.3, 1] as const;
const SWIPE = [0.65, 0, 0.35, 1] as const;
const PHOTOS = CASES.map((c) => c.apres);
const HIDDEN = "inset(100% 0 0 0)";
const SHOWN = "inset(0% 0 0 0)";

/**
 * Mot du titre. Le <h1> découpe son dégradé chrome à la forme du texte (background-clip: text) : Chrome
 * n'y dessine que le texte « à plat ». Un enfant déplacé par `transform` ou positionné (`relative`) devient
 * invisible ou se dessine au mauvais endroit — d'où les lignes qui sautaient. Dans le titre, les
 * déplacements passent donc par des marges, et l'apparition se fait sur le <h1> lui-même.
 */
function Word({ children }: { children: ReactNode }) {
  return <span className="inline-block">{children}</span>;
}

/** Capsule : défilé des photos « après », balayage vertical comme un rinçage. */
function Capsule({ reduce }: { reduce: boolean | null }) {
  const [cur, setCur] = useState(0);
  const [prev, setPrev] = useState(-1);
  const curRef = useRef(0);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      const p = curRef.current;
      curRef.current = (p + 1) % PHOTOS.length;
      setPrev(p);
      setCur(curRef.current);
    }, 2600);
    return () => window.clearInterval(id);
  }, [reduce]);

  return (
    <motion.span
      aria-hidden="true"
      data-cursor="Avant / Après"
      className="relative inline-block overflow-hidden rounded-full bg-foam align-middle shadow-card"
      style={{ height: ".74em", margin: "0 .2em", verticalAlign: "-.04em" }}
      initial={{ width: reduce ? "1.5em" : "0em" }}
      animate={{ width: "1.5em" }}
      transition={{ duration: reduce ? 0.01 : 0.85, delay: reduce ? 0 : 0.45, ease: SWIPE }}
    >
      <span className="absolute left-0 top-0 block h-full" style={{ width: "1.5em" }}>
        {PHOTOS.map((src, i) => {
          const visible = i === cur || i === prev;
          return (
            <motion.span
              key={src}
              className="absolute inset-0 block"
              style={{ zIndex: i === cur ? 2 : i === prev ? 1 : 0, clipPath: i === 0 ? SHOWN : HIDDEN }}
              animate={{ clipPath: visible ? SHOWN : HIDDEN }}
              transition={i === cur ? { duration: 0.95, ease: SWIPE } : { duration: 0 }}
            >
              <Image
                src={src}
                alt=""
                fill
                priority={i === 0}
                sizes="(min-width: 768px) 280px, 120px"
                className="object-cover"
              />
            </motion.span>
          );
        })}
      </span>
    </motion.span>
  );
}

function ScrollHint() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
      <span className="text-xs font-medium uppercase tracking-[0.2em] text-ink/60">Défiler</span>
      <span className="relative block h-12 w-px overflow-hidden bg-ink/15">
        <motion.span
          className="absolute left-1/2 block h-3 w-2 -translate-x-1/2 bg-blue"
          style={{ borderRadius: "50% 50% 50% 50% / 62% 62% 38% 38%" }}
          animate={{ y: [-14, 52], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.7, repeat: Infinity, ease: "easeIn", repeatDelay: 0.3 }}
        />
      </span>
    </div>
  );
}

/**
 * true au-dessus du breakpoint md (768 px), mis à jour au redimensionnement.
 * null avant le montage : l'alignement est alors géré en CSS (pas d'écart d'hydratation, pas d'animation au chargement).
 */
function useWide() {
  const [wide, setWide] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return wide;
}

export default function Hero() {
  const reduce = useReducedMotion();
  const wide = useWide();

  /* « chez vous. » : glissement animé quand l'alignement change (FLIP manuel ; le `layout` de framer est
     neutralisé pendant un redimensionnement de fenêtre, d'où le saut constaté). */
  const line3 = useRef<HTMLSpanElement>(null);
  const line3Inner = useRef<HTMLSpanElement>(null);
  const flipX = useMotionValue(0);
  const prevWide = useRef<boolean | null>(null);
  useIsoLayoutEffect(() => {
    const was = prevWide.current;
    prevWide.current = wide;
    if (was === null || wide === null || was === wide || reduce) return;
    const line = line3.current, inner = line3Inner.current;
    if (!line || !inner) return;
    const span = line.clientWidth - inner.offsetWidth; // écart entre calage gauche et calage droit
    flipX.set(wide ? -span : span); // repart visuellement de l'ancienne position…
    animate(flipX, 0, { duration: 0.6, ease: SWIPE }); // …et glisse vers la nouvelle
  }, [wide, reduce, flipX]);
  const badges = ["À domicile", "Vosges, Haute-Marne & Nancy", `dès ${MIN_PRICE} €`];
  const section = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  /* Parallaxe au scroll */
  const { scrollYProgress: rawProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  /* Ressort court : le déplacement suit le scroll en glissant au lieu de sauter à chaque cran de molette */
  const scrollYProgress = useSpring(rawProgress, { stiffness: 260, damping: 32, mass: 0.4, restDelta: 0.0005 });
  const x1 = useTransform(scrollYProgress, [0, 1], [0, -8]); // en vw
  const x3 = useTransform(scrollYProgress, [0, 1], [0, 8]); // en vw
  const x1Left = useMotionTemplate`${x1}vw`;
  const x1Right = useTransform(x1, (v) => `${-v}vw`);
  const x3Left = useMotionTemplate`${x3}vw`;
  const x3Right = useTransform(x3, (v) => `${-v}vw`);
  const flipRight = useTransform(flipX, (v) => -v);
  const capScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const lift = useTransform(scrollYProgress, [0, 1], [0, 70]);

  /* Reflet chrome : balayage périodique + lueur qui suit le curseur */
  const pos = useMotionValue(-40);
  const hov = useSpring(0, { stiffness: 120, damping: 20 });
  const cx = useSpring(50, { stiffness: 90, damping: 18 });
  const ang = useSpring(100, { stiffness: 90, damping: 18 });

  useEffect(() => {
    if (reduce) return;
    let t: number;
    const run = () => {
      pos.set(-40);
      animate(pos, 140, { duration: 1.6, ease: [0.45, 0, 0.2, 1] });
      t = window.setTimeout(run, 7000);
    };
    t = window.setTimeout(run, 350);
    return () => window.clearTimeout(t);
  }, [reduce, pos]);

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !title.current) return;
    const r = title.current.getBoundingClientRect();
    cx.set(((e.clientX - r.left) / r.width) * 100);
    ang.set(100 + ((e.clientY - r.top) / r.height - 0.5) * 36);
    hov.set(1);
  };

  const steel = "143,163,191";
  const sheen = useMotionTemplate`linear-gradient(${ang}deg, rgba(${steel},0) calc(${cx}% - 15%), rgba(${steel},${hov}) calc(${cx}% - 6%), rgba(255,255,255,${hov}) ${cx}%, rgba(${steel},${hov}) calc(${cx}% + 6%), rgba(${steel},0) calc(${cx}% + 15%))`;
  const sweep = useMotionTemplate`linear-gradient(100deg, rgba(${steel},0) calc(${pos}% - 18%), rgba(${steel},1) calc(${pos}% - 7%), #ffffff ${pos}%, rgba(${steel},1) calc(${pos}% + 7%), rgba(${steel},0) calc(${pos}% + 18%))`;
  const chrome = useMotionTemplate`${sheen}, ${sweep}, linear-gradient(#0B1B33, #0B1B33)`;

  const lineStyle = { whiteSpace: "nowrap" as const };

  return (
    <section
      id="top"
      ref={section}
      onPointerMove={onMove}
      onPointerLeave={() => hov.set(0)}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-5 pb-28 pt-28 md:px-10 md:pt-36"
    >
      <MeshGlow />
      <motion.div className="relative mx-auto w-full max-w-[88rem]" style={reduce ? undefined : { opacity: fade, y: lift }}>
        <motion.h1
          ref={title}
          aria-label="L'exigence du propre, chez vous."
          initial={reduce ? false : { opacity: 0, y: "0.35em", clipPath: "inset(0% 0% 100% 0%)" }}
          animate={{ opacity: 1, y: "0em", clipPath: "inset(-20% -20% -20% -20%)" }}
          transition={{ duration: 1, ease: OUT }}
          className={`relative ${reduce ? "text-ink" : "bg-clip-text text-transparent"}`}
          style={{
            fontSize: "clamp(2.5rem, 13vw, 10rem)",
            lineHeight: 0.98,
            letterSpacing: "-0.04em",
            // Le dégradé n'est peint que dans la boîte du titre : on l'élargit (padding compensé par une
            // marge négative, mise en page inchangée) pour couvrir les lignes qui glissent au scroll.
            paddingInline: "12vw",
            marginInline: "-12vw",
            ...(reduce ? {} : { backgroundImage: chrome }),
          }}
        >
          <motion.span aria-hidden="true" className="block" style={{ ...lineStyle, ...(reduce ? {} : { marginLeft: x1Left, marginRight: x1Right }) }}>
            <Word>L&apos;exigence</Word>
          </motion.span>
          <span aria-hidden="true" className="block" style={lineStyle}>
            <Word>du</Word>
            <motion.span className="inline-block" style={{ scale: reduce ? 1 : capScale }}>
              <Capsule reduce={reduce} />
            </motion.span>
            <Word>propre,</Word>
          </span>
          <motion.span
            aria-hidden="true"
            ref={line3}
            className={`flex ${wide === null ? "justify-start md:justify-end" : wide ? "justify-end" : "justify-start"}`}
            style={{ ...lineStyle, ...(reduce ? {} : { marginLeft: x3Left, marginRight: x3Right }) }}
          >
            <motion.span ref={line3Inner} style={{ marginLeft: flipX, marginRight: flipRight }} className="inline-block">
              <Word>chez</Word>{" "}
              <Word>
                <em>vous.</em>
              </Word>
            </motion.span>
          </motion.span>
        </motion.h1>

        <div className="mt-10 grid gap-8 md:mt-12 md:grid-cols-[minmax(0,26rem)_1fr] md:items-end md:gap-12">
          <motion.p
            className="text-base leading-relaxed text-ink-soft lg:text-lg"
            initial={{ opacity: 0, y: reduce ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0.01 : 0.8, delay: reduce ? 0 : 0.7, ease: OUT }}
          >
            {COMPANY.slogan}
          </motion.p>
          <motion.div
            className="flex flex-col gap-6 md:items-end"
            initial={{ opacity: 0, y: reduce ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0.01 : 0.8, delay: reduce ? 0 : 0.85, ease: OUT }}
          >
            <div className="flex flex-wrap items-center gap-4">
              <Magnetic>
                <button
                  type="button"
                  onClick={() => scrollToId("reserver")}
                  className="group relative inline-flex min-h-[52px] items-center gap-2 overflow-hidden rounded-full bg-blue px-8 text-base font-semibold text-white"
                >
                  <span aria-hidden="true" className="absolute inset-0 translate-y-full bg-blue-deep transition-transform duration-300 ease-out group-hover:translate-y-0" />
                  <span className="relative">Réserver</span>
                  <span aria-hidden="true" className="relative transition-transform duration-300 group-hover:translate-x-1">→</span>
                </button>
              </Magnetic>
              <a
                href={COMPANY.phoneHref}
                className="group relative inline-flex min-h-[52px] items-center overflow-hidden rounded-full border border-ink/25 px-7 text-base font-semibold text-ink transition-colors duration-300 hover:border-ink hover:text-white"
              >
                <span aria-hidden="true" className="absolute inset-0 translate-y-full bg-ink transition-transform duration-300 ease-out group-hover:translate-y-0" />
                <span className="relative">{COMPANY.phone}</span>
              </a>
            </div>
            <ul className="flex flex-wrap gap-2 text-sm font-medium text-ink md:justify-end">
              {badges.map((b) => (
                <li key={b} className="rounded-full border border-ink/10 bg-white/60 px-4 py-2 backdrop-blur-sm">
                  {b}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.div>
      <ScrollHint />
    </section>
  );
}
