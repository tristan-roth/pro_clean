"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { COMPANY } from "@/lib/services";

const NAV = [
  { href: "/#avant-apres", label: "Avant/Après" },
  { href: "/#prestations", label: "Tarifs" },
  { href: "/#methode", label: "Méthode" },
  { href: "/#zone", label: "Zone" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const [mobile, setMobile] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const menu = menuRef.current;
    const focusables = () =>
      Array.from(menu?.querySelectorAll<HTMLElement>("a[href], button") ?? []).concat(toggleRef.current ? [toggleRef.current] : []);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      } else if (e.key === "Tab") {
        const f = focusables();
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const compact = scrolled || open;
  const t = { duration: reduce ? 0.01 : 0.5, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center">
      <motion.div
        className="flex w-full items-center justify-between border"
        initial={false}
        animate={{
          maxWidth: compact ? 1024 : 1536,
          marginTop: compact ? 12 : 0,
          paddingTop: compact ? 6 : mobile ? 18 : 22,
          paddingBottom: compact ? 6 : mobile ? 18 : 22,
          paddingLeft: compact ? 20 : mobile ? 16 : 28,
          paddingRight: compact ? 20 : mobile ? 16 : 28,
          borderRadius: compact ? 9999 : 0,
          backgroundColor: compact ? "rgba(245,243,238,0.8)" : "rgba(245,243,238,0)",
          borderColor: compact ? "rgba(201,209,218,0.6)" : "rgba(201,209,218,0)",
          boxShadow: compact ? "0 10px 30px -12px rgba(11,27,51,0.25)" : "0 0 0 0 rgba(11,27,51,0)",
        }}
        transition={t}
        style={{ backdropFilter: compact ? "blur(12px)" : "none", WebkitBackdropFilter: compact ? "blur(12px)" : "none", marginLeft: compact ? 12 : 0, marginRight: compact ? 12 : 0 }}
      >
        <a href="/#top" className="flex flex-col leading-none" aria-label="ProClean Auto & Textil, retour en haut">
          <motion.span className="font-display font-bold tracking-tight" animate={{ fontSize: compact ? 20 : mobile ? 26 : 30 }} transition={t}>
            Pro<span className="text-blue">Clean</span>
          </motion.span>
          <motion.span
            className="overflow-hidden whitespace-nowrap font-medium uppercase tracking-[0.22em] text-ink-soft"
            initial={false}
            animate={{ height: compact ? 0 : 16, opacity: compact ? 0 : 1, marginTop: compact ? 0 : 4 }}
            style={{ fontSize: 12 }}
            transition={t}
          >
            Auto &amp; Textil
          </motion.span>
        </a>
        <nav aria-label="Navigation principale" className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <motion.a
              key={n.href}
              href={n.href}
              className="rounded-full font-medium text-ink-soft transition-colors hover:text-ink"
              animate={{ fontSize: compact ? 14 : 17, paddingLeft: compact ? 16 : 20, paddingRight: compact ? 16 : 20, paddingTop: 8, paddingBottom: 8 }}
              transition={t}
            >
              {n.label}
            </motion.a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <motion.a
            href="/#reserver"
            className="inline-flex items-center rounded-full bg-blue font-semibold text-white transition-colors duration-[180ms] hover:bg-blue-deep"
            animate={{ fontSize: compact ? 14 : 16, paddingLeft: compact ? 20 : 28, paddingRight: compact ? 20 : 28, minHeight: compact ? 44 : mobile ? 48 : 52 }}
            transition={t}
          >
            Réserver
          </motion.a>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-5" aria-hidden="true">
              <span className={`absolute left-0 h-0.5 w-5 bg-ink transition-all duration-[180ms] ${open ? "top-1/2 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-0.5 w-5 bg-ink transition-all duration-[180ms] ${open ? "top-1/2 -rotate-45" : "bottom-0"}`} />
            </span>
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 -z-10 flex flex-col justify-center gap-2 bg-ink px-8 text-paper md:hidden"
            initial={{ clipPath: reduce ? "inset(0 0 0 0)" : "inset(0 100% 0 0)" }}
            animate={{ clipPath: "inset(0 0% 0 0)" }}
            exit={{ clipPath: reduce ? "inset(0 0 0 0)" : "inset(0 0 0 100%)" }}
            transition={{ duration: reduce ? 0.01 : 0.45, ease: [0.65, 0, 0.35, 1] }}
          >
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="font-display text-4xl font-bold tracking-tight">
                {n.label}
              </a>
            ))}
            <a href="/#reserver" onClick={() => setOpen(false)} className="mt-4 font-display text-4xl font-bold tracking-tight text-blue-light">
              Réserver
            </a>
            <a href={COMPANY.phoneHref} className="mt-6 text-lg text-paper/80">
              {COMPANY.phone}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
