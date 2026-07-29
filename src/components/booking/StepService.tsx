"use client";

import { Armchair, Car, Check, Layers } from "lucide-react";
import {
  CATEGORY_LABELS,
  PET_HAIR_LEVELS,
  QUOTE_CATEGORIES,
  STAIN_SUPPLEMENT,
  getServiceById,
  minPriceForQuoteCategory,
  parsePrice,
  servicesForQuoteCategory,
  supplementTotal,
} from "@/lib/services";
import type { PetHairLevel, QuoteCategory } from "@/lib/types";

interface StepServiceProps {
  quoteCategory: QuoteCategory | null;
  onSelectCategory: (id: QuoteCategory) => void;
  selectedId: string | null;
  onSelectService: (id: string) => void;
  petHairLevel: PetHairLevel;
  onSelectPetHair: (level: PetHairLevel) => void;
  incrustedStains: boolean;
  onToggleStains: (value: boolean) => void;
}

const CATEGORY_ICONS: Record<QuoteCategory, JSX.Element> = {
  vehicule: <Car strokeWidth={1.1} className="h-7 w-7" aria-hidden="true" />,
  canape: <Armchair strokeWidth={1.1} className="h-7 w-7" aria-hidden="true" />,
  "autre-textile": <Layers strokeWidth={1.1} className="h-7 w-7" aria-hidden="true" />,
};

export default function StepService({
  quoteCategory,
  onSelectCategory,
  selectedId,
  onSelectService,
  petHairLevel,
  onSelectPetHair,
  incrustedStains,
  onToggleStains,
}: StepServiceProps) {
  const service = selectedId ? getServiceById(selectedId) : undefined;
  const basePrice = service ? parsePrice(service.price) : null;
  const supplements = supplementTotal(petHairLevel, incrustedStains);
  const estimatedTotal = basePrice !== null ? basePrice + supplements : null;

  return (
    <div className="space-y-9">
      {/* ------------------------------------------------------ 1. Type de prestation */}
      <div>
        <p className="mb-5 text-sm font-light text-silver-400">
          Quel type de prestation souhaitez-vous&nbsp;?
        </p>
        <div
          role="radiogroup"
          aria-label="Type de prestation"
          className="grid gap-4 sm:grid-cols-3"
        >
          {QUOTE_CATEGORIES.map((category) => {
            const selected = category.id === quoteCategory;
            return (
              <div
                key={category.id}
                role="radio"
                aria-checked={selected}
                tabIndex={0}
                onClick={() => onSelectCategory(category.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onSelectCategory(category.id);
                  }
                }}
                className={`group relative cursor-pointer rounded-2xl border p-5 text-center transition-all duration-500 ease-out-expo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vapor-400 ${
                  selected
                    ? "border-vapor-400/60 bg-vapor-500/[0.08] shadow-vapor-edge"
                    : "border-white/[0.08] bg-obsidian-900/60 hover:-translate-y-0.5 hover:border-white/20 hover:bg-obsidian-800/80"
                }`}
              >
                {selected && (
                  <span
                    className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-porcelain text-obsidian-950"
                    aria-hidden="true"
                  >
                    <Check strokeWidth={2.25} className="h-3 w-3" />
                  </span>
                )}
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-white/10 text-silver-300 transition-colors duration-500 group-hover:border-vapor-400/40 group-hover:text-vapor-300">
                  {CATEGORY_ICONS[category.id]}
                </div>
                <h3 className="mt-3.5 font-serif text-base font-medium text-porcelain">
                  {category.label}
                </h3>
                <p className="mt-1 font-serif text-sm italic text-vapor-300">
                  dès {minPriceForQuoteCategory(category.id)} €
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* ------------------------------------------------------ 2. Prestation précise */}
      {quoteCategory && (
        <div>
          <p className="mb-5 text-sm font-light text-silver-400">
            Précisez la prestation souhaitée.
          </p>
          <div
            role="radiogroup"
            aria-label="Choix de la prestation"
            className="grid gap-4 sm:grid-cols-2"
          >
            {servicesForQuoteCategory(quoteCategory).map((svc) => {
              const selected = svc.id === selectedId;
              return (
                <div
                  key={svc.id}
                  role="radio"
                  aria-checked={selected}
                  tabIndex={0}
                  onClick={() => onSelectService(svc.id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onSelectService(svc.id);
                    }
                  }}
                  className={`group relative cursor-pointer rounded-2xl border p-5 transition-all duration-500 ease-out-expo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vapor-400 ${
                    selected
                      ? "border-vapor-400/60 bg-vapor-500/[0.08] shadow-vapor-edge"
                      : "border-white/[0.08] bg-obsidian-900/60 hover:-translate-y-0.5 hover:border-white/20 hover:bg-obsidian-800/80"
                  }`}
                >
                  {selected && (
                    <span
                      className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-porcelain text-obsidian-950"
                      aria-hidden="true"
                    >
                      <Check strokeWidth={2.25} className="h-3.5 w-3.5" />
                    </span>
                  )}

                  <span className="text-[10px] font-semibold uppercase tracking-caps text-vapor-300/90">
                    {CATEGORY_LABELS[svc.category]}
                  </span>
                  <h3 className="mt-2.5 pr-8 font-serif text-lg font-medium leading-snug text-porcelain">
                    {svc.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm font-light leading-relaxed text-silver-500">
                    {svc.description}
                  </p>
                  <div className="mt-4 flex items-baseline justify-between gap-2">
                    <span className="font-serif text-base italic text-porcelain">
                      {svc.price}
                    </span>
                    <span className="text-xs text-silver-500">{svc.duration}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------ 3. Poils d'animaux */}
      {selectedId && (
        <div>
          <p className="mb-5 text-sm font-light text-silver-400">
            Y a-t-il des poils d&apos;animaux&nbsp;?
          </p>
          <div
            role="radiogroup"
            aria-label="Quantité de poils d'animaux"
            className="grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {PET_HAIR_LEVELS.map((level) => {
              const selected = level.id === petHairLevel;
              return (
                <button
                  key={level.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => onSelectPetHair(level.id)}
                  className={`rounded-xl border px-3 py-3 text-center text-sm transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vapor-400 ${
                    selected
                      ? "border-vapor-400/60 bg-vapor-500/[0.08] text-porcelain"
                      : "border-white/[0.08] bg-obsidian-900/60 text-silver-300 hover:border-white/20"
                  }`}
                >
                  <span className="block font-medium">{level.label}</span>
                  <span className="mt-1 block text-xs text-silver-500">
                    {level.supplement > 0 ? `+${level.supplement} €` : "inclus"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------ 4. Taches incrustées */}
      {selectedId && (
        <div>
          <p className="mb-5 text-sm font-light text-silver-400">
            Des taches incrustées à traiter&nbsp;?
          </p>
          <div role="radiogroup" aria-label="Taches incrustées" className="grid grid-cols-2 gap-3">
            {[
              { value: false, label: "Non" },
              { value: true, label: "Oui" },
            ].map((option) => {
              const selected = option.value === incrustedStains;
              return (
                <button
                  key={String(option.value)}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => onToggleStains(option.value)}
                  className={`rounded-xl border px-3 py-3 text-center text-sm transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vapor-400 ${
                    selected
                      ? "border-vapor-400/60 bg-vapor-500/[0.08] text-porcelain"
                      : "border-white/[0.08] bg-obsidian-900/60 text-silver-300 hover:border-white/20"
                  }`}
                >
                  <span className="block font-medium">{option.label}</span>
                  {option.value && (
                    <span className="mt-1 block text-xs text-silver-500">
                      +{STAIN_SUPPLEMENT} €
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------ Estimation live */}
      {estimatedTotal !== null && (
        <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-obsidian-900/70 px-5 py-4">
          <span className="text-[11px] font-semibold uppercase tracking-caps text-silver-500">
            Estimation
          </span>
          <span className="font-serif text-xl font-medium text-porcelain">
            dès {estimatedTotal}
            <span className="ml-1 text-sm text-silver-400">€</span>
          </span>
        </div>
      )}
    </div>
  );
}
