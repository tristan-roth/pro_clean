"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = { children: ReactNode; className?: string; duration?: number };

/**
 * Défilement infini sans saut : le contenu est mesuré puis répété pour que
 * chaque groupe couvre au moins la largeur visible. La piste contient 2 groupes
 * identiques et translate de 0 à -50 % (= exactement un groupe).
 */
export default function Marquee({ children, className = "", duration = 40 }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const itemRef = useRef<HTMLDivElement>(null);
  const [copies, setCopies] = useState(2);

  useEffect(() => {
    const root = rootRef.current;
    const item = itemRef.current;
    if (!root || !item) return;
    const measure = () => {
      const w = item.getBoundingClientRect().width;
      if (w < 1) return;
      setCopies(Math.max(1, Math.ceil(root.clientWidth / w)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    ro.observe(item);
    return () => ro.disconnect();
  }, []);

  const group = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" data-marquee-group aria-hidden={hidden || undefined}>
      {Array.from({ length: copies }, (_, i) => (
        <div
          key={i}
          ref={!hidden && i === 0 ? itemRef : undefined}
          className="flex shrink-0 items-center"
          aria-hidden={i > 0 || undefined}
        >
          {children}
        </div>
      ))}
    </div>
  );

  return (
    <div ref={rootRef} className={`marquee overflow-hidden ${className}`}>
      <div className="marquee-track flex w-max animate-marquee" style={{ animationDuration: `${duration}s` }}>
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
