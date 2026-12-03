"use client";

import type { ReactNode } from "react";

interface TileProps {
  title: string;
  hint?: string;
  right?: ReactNode;
  selected?: boolean;
  onClick: () => void;
}

/** Grande tuile de choix (≥ 56 px de haut). */
export default function Tile({ title, hint, right, selected, onClick }: TileProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={!!selected}
      className={`group flex min-h-[64px] w-full items-center justify-between gap-4 rounded-card border px-5 py-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card active:scale-[0.99] ${
        selected
          ? "border-blue bg-foam shadow-card"
          : "border-chrome bg-white hover:border-blue hover:bg-foam/60"
      }`}
    >
      <span className="min-w-0 transition-transform duration-200 group-hover:translate-x-1">
        <span className="block font-display text-lg font-semibold leading-tight text-ink">{title}</span>
        {hint && <span className="mt-1 block text-sm text-ink-soft">{hint}</span>}
      </span>
      {right && <span className="shrink-0 font-display font-bold tabular-nums text-blue">{right}</span>}
    </button>
  );
}
