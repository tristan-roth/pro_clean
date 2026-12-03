import Marquee from "@/components/fx/Marquee";
import Reveal from "@/components/fx/Reveal";
import { CITIES, SERVICES } from "@/lib/services";
import { OPEN_SLOTS } from "@/lib/slots";

const FACTS = ["Injection-extraction", "Désinfection", "Produits pros", "Séchage rapide", "Particuliers & pros", "Lun → Sam"];

export default function TrustStrip() {
  const stats = [
    { n: SERVICES.length, label: "prestations" },
    { n: CITIES.length, label: "communes desservies" },
    { n: OPEN_SLOTS.length, label: "créneaux par jour" },
  ];
  return (
    <section aria-label="Nos points forts" className="section-card bg-blue pb-10 pt-14 text-white">
      <Marquee className="text-white" duration={36}>
        {FACTS.map((f) => (
          <span key={f} className="flex items-center whitespace-nowrap font-display text-2xl font-semibold tracking-tight md:text-3xl">
            <span className="px-6">{f}</span>
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-white/70" />
          </span>
        ))}
      </Marquee>
      <Reveal>
        <dl className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-4 px-5 text-center">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="text-sm text-white/80">{s.label}</dt>
              <dd className="font-display text-4xl font-bold tabular-nums md:text-5xl">{s.n}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
