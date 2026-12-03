"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useInView } from "framer-motion";
import SectionHeading from "@/components/fx/SectionHeading";
import Reveal from "@/components/fx/Reveal";
import { CITIES, COMPANY } from "@/lib/services";

const ZoneMap = dynamic(() => import("./ZoneMap"), { ssr: false });

const GROUPS = [
  { dept: "88" as const, label: "Vosges (88)" },
  { dept: "52" as const, label: "Haute-Marne (52)" },
  { dept: "54" as const, label: "Meurthe-et-Moselle (54)" },
];

export default function Zone() {
  const mapRef = useRef<HTMLDivElement>(null);
  const show = useInView(mapRef, { once: true, margin: "200px 0px" });

  return (
    <section id="zone" aria-label="Zone d'intervention" className="section-card bg-foam px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="05"
          total="08"
          title={
            <>
              Là où nous venons <em>à vous</em>.
            </>
          }
        />
      </div>
      <div className="mx-auto mt-10 grid max-w-6xl gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <Reveal className="max-w-md text-ink-soft">
            <p>Nous nous déplaçons à domicile dans les {COMPANY.area}, au départ de Liffol-le-Grand.</p>
          </Reveal>

          <div className="mt-8 space-y-6">
            {GROUPS.map((g) => (
              <div key={g.dept}>
                <h3 className="mb-3 font-sans text-sm font-semibold uppercase tracking-widest text-ink-soft">{g.label}</h3>
                <ul className="flex flex-wrap items-center gap-2">
                  {CITIES.filter((c) => c.dept === g.dept).map((c) => (
                    <li key={c.name} className="rounded-full border border-chrome bg-paper px-4 py-2 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-blue hover:text-blue">
                      {c.name}
                    </li>
                  ))}
                  <li className="px-2 text-sm italic text-ink-soft">et alentours</li>
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-8 text-ink">
            Hors zone ? Appelez, on en parle.{" "}
            <a href={COMPANY.phoneHref} className="font-semibold text-blue underline underline-offset-4 hover:text-blue-deep">
              {COMPANY.phone}
            </a>
          </p>
        </div>

        <div ref={mapRef} className="relative h-[360px] overflow-hidden rounded-card bg-paper shadow-card md:h-[480px] lg:h-full lg:min-h-[480px]">
          {show ? (
            <ZoneMap />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_40%_45%,#fff_0,#DCE9F7_70%)] text-sm font-medium text-ink-soft" role="img" aria-label="Carte de la zone en cours de chargement">
              Carte de la zone
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
