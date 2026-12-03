"use client";

import { useState } from "react";
import Reveal from "@/components/fx/Reveal";
import SectionHeading from "@/components/fx/SectionHeading";

const FAQ = [
  { q: "Intervenez-vous à domicile ?", a: "Oui. Nous nous déplaçons chez vous, dans les Vosges et en Haute-Marne, pour nettoyer votre véhicule ou vos textiles sur place." },
  { q: "Faut-il prévoir de l'eau ou de l'électricité sur place ?", a: "Si vous avez un point d'eau et une prise à proximité, c'est un plus. Dites-nous dans les précisions de votre réservation ce dont vous disposez, nous nous adaptons." },
  { q: "Combien de temps faut-il pour que ce soit sec ?", a: "Le séchage dépend du textile, de son épaisseur et de l'aération de la pièce. À titre indicatif, comptez quelques heures pour un siège ou un canapé fin, plus pour un matelas ou un tissu épais. Nous vous donnons une estimation sur place." },
  { q: "Les poils d'animaux sont-ils un problème ?", a: "Non, mais ils demandent plus de travail. Le questionnaire de réservation prévoit un petit supplément selon la quantité de poils." },
  { q: "Comment le prix est-il fixé ?", a: "Chaque prestation a un prix plancher (« dès X € »). Des suppléments peuvent s'ajouter, par exemple pour les poils d'animaux ou les taches incrustées. L'estimation finale est confirmée sur place, avant l'intervention." },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <section id="faq" className="bg-paper px-5 py-20 md:px-10 md:py-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-3xl">
        <SectionHeading index="07" total="08" title={<>Vos <em>questions</em>.</>} />

        <Reveal className="mt-10 divide-y divide-chrome border-y border-chrome">
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <h3 className="font-sans text-base font-semibold tracking-normal leading-snug">
                  <button
                    type="button"
                    id={`faq-b-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-p-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left text-lg"
                  >
                    {f.q}
                    <span aria-hidden="true" className={`shrink-0 text-3xl leading-none text-blue transition-transform duration-300 ease-out ${isOpen ? "rotate-45" : ""}`}>+</span>
                  </button>
                </h3>
                <div
                  id={`faq-p-${i}`}
                  role="region"
                  aria-labelledby={`faq-b-${i}`}
                  className={`grid transition-[grid-template-rows] duration-[450ms] ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pr-8 text-ink-soft" {...(!isOpen ? { "aria-hidden": true } : {})}>{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
