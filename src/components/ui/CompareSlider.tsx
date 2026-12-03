"use client";

import Image from "next/image";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

type Props = {
  avant: string;
  apres: string;
  width: number;
  height: number;
  altAvant: string;
  altApres: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/** Slider avant/après : clip-path sur « après », drag pointer, input range pour clavier et lecteurs d'écran. */
export default function CompareSlider({
  avant, apres, width, height, altAvant, altApres,
  sizes = "(min-width: 1024px) 560px, 92vw", priority = false, className = "",
}: Props) {
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const afterRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap, { once: true, margin: "0px 0px -15% 0px" });
  const [value, setValue] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [touched, setTouched] = useState(false);
  const played = useRef(false);
  const anim = useRef<{ stop: () => void } | null>(null);

  const apply = useCallback((v: number) => {
    if (afterRef.current) afterRef.current.style.clipPath = `inset(0 0 0 ${v}%)`;
    if (handleRef.current) handleRef.current.style.left = `${v}%`;
  }, []);

  useEffect(() => {
    apply(value);
  }, [value, apply]);

  // Balayage d'introduction 85 % -> 50 %
  useEffect(() => {
    if (!inView || played.current) return;
    played.current = true;
    if (reduce) return;
    anim.current = animate(85, 50, {
      duration: 1.4,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => {
        apply(v);
      },
      onComplete: () => setValue(50),
    });
    apply(85);
    return () => anim.current?.stop();
  }, [inView, reduce, apply]);

  const setFromX = (clientX: number) => {
    anim.current?.stop();
    const r = wrap.current?.getBoundingClientRect();
    if (!r) return;
    const v = Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100));
    setValue(Math.round(v * 10) / 10);
  };

  return (
    <div
      ref={wrap}
      className={`relative select-none overflow-hidden rounded-card bg-paper-2 shadow-[0_30px_80px_-20px_rgb(29_95_214/.55)] ${className}`}
      style={{ aspectRatio: `${width} / ${height}`, touchAction: "pan-y" }}
      data-cursor="Glisser"
    >
      <Image src={avant} alt={altAvant} width={width} height={height} sizes={sizes} priority={priority} loading={priority ? undefined : "lazy"} className="pointer-events-none absolute inset-0 h-full w-full object-cover" draggable={false} />
      <div ref={afterRef} className="absolute inset-0" style={{ clipPath: "inset(0 0 0 50%)" }}>
        <Image src={apres} alt={altApres} width={width} height={height} sizes={sizes} loading={priority ? undefined : "lazy"} className="pointer-events-none h-full w-full object-cover" draggable={false} />
      </div>

      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold tracking-widest text-paper">AVANT</span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-blue px-3 py-1 text-xs font-semibold tracking-widest text-white">APRÈS</span>

      <div ref={handleRef} className="pointer-events-none absolute inset-y-0 z-10 w-0" style={{ left: "50%" }}>
        <div className="absolute inset-y-0 -left-px w-0.5 bg-white shadow-[0_0_0_1px_rgb(11_27_51/.15)]" />
        {!reduce && !touched && (
          <span className="absolute left-0 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-white/50" />
        )}
        <div
          className={`${!reduce && !touched ? "animate-pulse " : ""}absolute left-0 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-[0_0_0_6px_rgb(255_255_255/.25),0_8px_24px_rgb(11_27_51/.4)] transition-transform duration-200 ${dragging ? "scale-110" : ""}`}
          aria-hidden="true"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg>
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={Math.round(value)}
        onChange={(e) => { anim.current?.stop(); setTouched(true); setValue(Number(e.target.value)); }}
        aria-label="Comparer avant et après"
        aria-valuetext={`${Math.round(value)} % après`}
        className="absolute inset-0 z-20 h-full w-full cursor-[inherit] opacity-0"
        style={{ touchAction: "pan-y" }}
        onPointerDown={(e) => {
          setDragging(true);
          setTouched(true);
          (e.currentTarget as HTMLInputElement).setPointerCapture?.(e.pointerId);
          setFromX(e.clientX);
        }}
        onPointerMove={(e) => dragging && setFromX(e.clientX)}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        onFocus={(e) => e.currentTarget.parentElement?.setAttribute("data-focus", "1")}
        onBlur={(e) => e.currentTarget.parentElement?.removeAttribute("data-focus")}
      />
      <div className="pointer-events-none absolute inset-0 z-30 rounded-card ring-blue [div[data-focus]>&]:ring-2" aria-hidden="true" />

    </div>
  );
}
