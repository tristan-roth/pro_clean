"use client";

import { motion, useReducedMotion } from "framer-motion";
import Reveal from "@/components/fx/Reveal";
import SectionHeading from "@/components/fx/SectionHeading";
import { MeshGlow } from "@/components/fx/Ambient";
import { COMPANY } from "@/lib/services";
import { REVIEWS, averageRating, reviewCount, reviewUrl } from "@/lib/proof";

const EASE = [0.16, 1, 0.3, 1] as const;

function Star({ filled, className = "" }: { filled: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" className={className} fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2 6.3 20.3l1.2-6.4L2.8 9.5l6.4-.8z" />
    </svg>
  );
}

function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex gap-0.5 text-xl text-blue" role="img" aria-label={`${value} sur 5`}>
      {[1, 2, 3, 4, 5].map((n) => <Star key={n} filled={n <= Math.round(value)} />)}
    </span>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true" fill="currentColor">
      <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const NETWORKS = [
  { key: "facebook", name: "Facebook", handle: "ProClean Auto & Textil", href: COMPANY.socials.facebook, color: "#1877F2", Icon: FacebookIcon },
  { key: "instagram", name: "Instagram", handle: "@procleanauto01", href: COMPANY.socials.instagram, color: "#C13584", Icon: InstagramIcon },
] as const;

function NetworkTile({ n }: { n: (typeof NETWORKS)[number] }) {
  return (
    <a
      href={n.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex flex-col justify-between gap-4 overflow-hidden rounded-card border border-ink/15 bg-paper p-5 text-ink transition-colors duration-500 hover:text-white focus-visible:text-white md:min-h-[280px] md:gap-0 md:p-9"
    >
      <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-out group-hover:scale-y-100 group-focus-visible:scale-y-100" style={{ background: n.color }} />
      <span className="relative flex items-center justify-between gap-3 md:items-start">
        <span className="flex items-center gap-3">
          <span className="[&>svg]:h-8 [&>svg]:w-8 md:[&>svg]:h-10 md:[&>svg]:w-10"><n.Icon /></span>
          {/* Mobile : nom sur la même ligne que l'icône */}
          <span className="font-display text-3xl font-bold leading-none md:hidden">{n.name}</span>
        </span>
        <span className="transition-transform duration-500 ease-out group-hover:-rotate-45 group-focus-visible:-rotate-45"><Arrow /></span>
      </span>
      <span className="relative">
        <span className="hidden font-display text-6xl font-bold leading-none md:block">{n.name}</span>
        <span className="block break-words text-base opacity-80 md:mt-3 md:text-lg">{n.handle}</span>
        <span className="mt-3 inline-block border-b border-current pb-0.5 font-semibold md:mt-5">
          Suivre<span className="sr-only"> sur {n.name} (nouvel onglet)</span>
        </span>
      </span>
    </a>
  );
}

function ReviewCta({ className = "" }: { className?: string }) {
  const r = reviewUrl();
  return (
    <a
      href={r.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative inline-flex min-h-[52px] items-center gap-3 overflow-hidden rounded-full bg-blue px-8 font-semibold text-white ${className}`}
    >
      <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-blue-deep transition-transform duration-300 ease-out group-hover:scale-y-100" />
      <span className="relative">{r.source === "google" ? "Laisser un avis Google" : "Laisser un avis sur Facebook"}<span className="sr-only"> (nouvel onglet)</span></span>
      <span className="relative transition-transform duration-300 group-hover:translate-x-1"><Arrow /></span>
    </a>
  );
}

function EmptyReviews() {
  const reduce = useReducedMotion();
  return (
    <div className="rounded-card border border-ink/15 bg-paper-2 p-8 text-center shadow-card md:p-14">
      <div className="flex justify-center gap-2 text-4xl text-blue md:text-5xl" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 14, scale: 0.7 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: reduce ? 0.01 : 0.6, delay: reduce ? 0 : 0.2 + i * 0.09, ease: EASE }}
          >
            <motion.span
              className="block"
              animate={reduce ? undefined : { y: [0, -5, 0] }}
              transition={{ duration: 2.8, delay: i * 0.25, repeat: Infinity, ease: "easeInOut" }}
            >
              <Star filled={false} />
            </motion.span>
          </motion.span>
        ))}
      </div>
      <h3 className="mt-6 font-display text-3xl font-bold md:text-4xl">Soyez le premier à donner votre <em>avis</em>.</h3>
      <p className="mx-auto mt-3 max-w-xl text-ink-soft">Vous avez fait appel à ProClean ? Quelques mots de votre part aident d&apos;autres clients à nous choisir.</p>
      <div className="mt-8 flex justify-center"><ReviewCta /></div>
    </div>
  );
}

function ReviewList() {
  const avg = averageRating();
  const count = reviewCount();
  // Contenu dupliqué pour une boucle sans saut (uniquement s'il y a de quoi défiler).
  const loop = REVIEWS.length > 2;
  const items = loop ? [...REVIEWS, ...REVIEWS] : REVIEWS;
  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <span className="font-display text-6xl font-bold tabular-nums leading-none">{avg.toLocaleString("fr-FR")}</span>
        <div>
          <Stars value={avg} />
          <p className="text-ink-soft">{count} avis</p>
        </div>
        <ReviewCta className="sm:ml-auto" />
      </div>
      <div className="relative mt-8 overflow-hidden" style={{ maskImage: "linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent)", WebkitMaskImage: "linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent)" }}>
        <ul className={`flex w-max gap-5 ${loop ? "animate-[reviews-scroll_40s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none" : ""}`}>
          {items.map((r, i) => (
            <li key={`${r.author}-${i}`} aria-hidden={loop && i >= REVIEWS.length ? true : undefined} className="w-[300px] shrink-0 rounded-card bg-paper-2 p-6 shadow-card md:w-[360px]">
              <Stars value={r.rating} />
              <blockquote className="mt-3 text-ink">« {r.text} »</blockquote>
              <p className="mt-4 text-sm font-semibold">{r.author} <span className="font-normal text-ink-soft">· {r.source === "google" ? "Google" : "Facebook"}</span></p>
            </li>
          ))}
        </ul>
      </div>
      <style>{`@keyframes reviews-scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
    </div>
  );
}

export default function Proof() {
  const has = REVIEWS.length > 0;
  const jsonLd = has
    ? {
        "@context": "https://schema.org",
        "@type": "AutoRepair",
        name: COMPANY.name,
        aggregateRating: { "@type": "AggregateRating", ratingValue: averageRating(), reviewCount: reviewCount(), bestRating: 5, worstRating: 1 },
      }
    : null;

  return (
    <section id="avis" className="relative overflow-hidden bg-paper px-5 py-20 md:px-10 md:py-28">
      <MeshGlow intensity={0.5} />
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading index="06" total="08" title={<>Avis &amp; <em>réseaux</em>.</>} />

        <Reveal className="mt-10">{has ? <ReviewList /> : <EmptyReviews />}</Reveal>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {NETWORKS.map((n, i) => (
            <Reveal key={n.key} delay={i * 0.06}><NetworkTile n={n} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
