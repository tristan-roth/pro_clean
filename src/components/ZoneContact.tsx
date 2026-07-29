import type { ReactNode } from "react";
import dynamic from "next/dynamic";
import { Clock, Mail, Phone } from "lucide-react";
import { COMPANY } from "@/lib/services";
import { FacebookIcon, GoogleIcon, InstagramIcon, YoutubeIcon } from "@/components/SocialIcons";
import FadeIn from "@/components/fx/FadeIn";
import RevealText from "@/components/fx/RevealText";

const MapEmbed = dynamic(() => import("@/components/MapEmbed"), {
  ssr: false,
  loading: () => (
    <div className="h-[320px] w-full animate-pulse rounded-2xl border border-white/[0.06] bg-obsidian-900/80 sm:h-[380px]" />
  ),
});

const VOSGES_CITIES = [
  "Liffol-le-Grand",
  "Épinal",
  "Vittel",
  "Contrexéville",
  "Neufchâteau",
  "Mirecourt",
  "Remiremont",
];

const HAUTE_MARNE_CITIES = [
  "Chaumont",
  "Saint-Dizier",
  "Langres",
  "Bourbonne-les-Bains",
  "Nogent",
  "Joinville",
];

const SOCIAL_LINKS: { label: string; href: string; icon: ReactNode }[] = [
  {
    label: "Facebook",
    href: COMPANY.socials.facebook,
    icon: <FacebookIcon className="h-5 w-5" />,
  },
  {
    label: "Instagram",
    href: COMPANY.socials.instagram,
    icon: <InstagramIcon className="h-5 w-5" />,
  },
  {
    label: "Google",
    href: COMPANY.socials.google,
    icon: <GoogleIcon className="h-5 w-5" />,
  },
  {
    label: "YouTube",
    href: COMPANY.socials.youtube,
    icon: <YoutubeIcon className="h-5 w-5" />,
  },
];

export default function ZoneContact() {
  return (
    <section id="contact" className="relative scroll-mt-24 py-28">
      <div className="section-container">
        {/* En-tête */}
        <div className="flex flex-col items-start">
          <FadeIn>
            <span className="section-eyebrow">Zone d&apos;intervention</span>
          </FadeIn>
          <h2 className="section-title">
            <RevealText text="Nous venons" as="span" className="block" />
            <RevealText text="jusqu'à vous." as="span" className="text-gesture block" delay={0.3} />
          </h2>
          <FadeIn delay={0.2}>
            <p className="section-lead">
              Intervention à domicile dans les Vosges (88) et la Haute-Marne (52)
              — sans frais cachés.
            </p>
          </FadeIn>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          {/* Colonne gauche — carte + villes desservies */}
          <FadeIn>
            <div className="material-card h-full p-6 sm:p-7">
              <MapEmbed />

              {/* Villes desservies */}
              <div className="mt-8 grid grid-cols-2 gap-8">
                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-caps text-porcelain">
                    Vosges <span className="text-vapor-300">88</span>
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {VOSGES_CITIES.map((city) => (
                      <li
                        key={city}
                        className="flex items-center gap-3 text-sm font-light text-silver-400"
                      >
                        <span className="h-px w-3 shrink-0 bg-vapor-400/50" aria-hidden="true" />
                        {city}
                        {city === "Liffol-le-Grand" && (
                          <span className="text-[10px] font-semibold uppercase tracking-caps text-vapor-300">
                            base
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-caps text-porcelain">
                    Haute-Marne <span className="text-vapor-300">52</span>
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {HAUTE_MARNE_CITIES.map((city) => (
                      <li
                        key={city}
                        className="flex items-center gap-3 text-sm font-light text-silver-400"
                      >
                        <span className="h-px w-3 shrink-0 bg-vapor-400/50" aria-hidden="true" />
                        {city}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="mt-7 font-serif text-sm italic text-silver-500">
                …et toutes les communes alentour, jusqu&apos;à Nancy —{" "}
                <span className="text-vapor-300">demandez&nbsp;!</span>
              </p>
            </div>
          </FadeIn>

          {/* Colonne droite — contact direct */}
          <FadeIn delay={0.12}>
            <div className="material-card flex h-full flex-col gap-7 p-8 sm:p-9">
              <div>
                <h3 className="font-serif text-2xl font-medium text-porcelain sm:text-[1.7rem]">
                  Parlons de votre projet
                </h3>
                <p className="mt-2.5 text-sm font-light leading-relaxed text-silver-400">
                  Devis gratuit et sans engagement — nous vous répondons
                  rapidement pour organiser votre intervention à domicile.
                </p>
              </div>

              {/* Téléphone */}
              <a
                href={COMPANY.phoneHref}
                className="group flex items-center gap-5 rounded-2xl border border-white/[0.07] bg-obsidian-900/60 p-5 transition-all duration-500 ease-out-expo hover:border-vapor-400/40 hover:bg-obsidian-800/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vapor-400"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 text-silver-300 transition-colors duration-500 group-hover:border-vapor-400/40 group-hover:text-vapor-300">
                  <Phone strokeWidth={1.25} className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-[10px] font-semibold uppercase tracking-caps text-silver-500">
                    Appelez-nous
                  </span>
                  <span className="font-serif text-2xl font-medium text-porcelain">
                    {COMPANY.phone}
                  </span>
                </span>
              </a>

              {/* E-mail */}
              <a
                href={`mailto:${COMPANY.email}`}
                className="group flex items-center gap-5 rounded-2xl border border-white/[0.07] bg-obsidian-900/60 p-5 transition-all duration-500 ease-out-expo hover:border-vapor-400/40 hover:bg-obsidian-800/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vapor-400"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 text-silver-300 transition-colors duration-500 group-hover:border-vapor-400/40 group-hover:text-vapor-300">
                  <Mail strokeWidth={1.25} className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-[10px] font-semibold uppercase tracking-caps text-silver-500">
                    Écrivez-nous
                  </span>
                  <span className="break-all text-base font-medium text-porcelain sm:text-lg">
                    {COMPANY.email}
                  </span>
                </span>
              </a>

              {/* Fondateur */}
              <div className="flex items-center gap-4">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-obsidian-700 font-serif text-sm italic text-porcelain"
                  aria-hidden="true"
                >
                  RR
                </span>
                <div>
                  <p className="font-medium text-porcelain">{COMPANY.founder}</p>
                  <p className="text-sm font-light text-silver-500">Fondateur</p>
                </div>
              </div>

              <div className="hairline-divider" aria-hidden="true" />

              {/* Réseaux sociaux */}
              <div>
                <p className="text-sm font-medium text-silver-300">
                  Suivez nos transformations&nbsp;:
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} — ${COMPANY.name} (nouvel onglet)`}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-silver-400 transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:border-vapor-400/50 hover:text-vapor-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vapor-400"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* Disponibilités */}
              <div className="mt-auto flex items-center gap-3 rounded-xl border border-white/[0.07] bg-obsidian-900/60 px-4 py-3.5 text-sm font-light text-silver-300">
                <Clock strokeWidth={1.25} className="h-5 w-5 shrink-0 text-vapor-300" aria-hidden="true" />
                <span>
                  Disponible du lundi au samedi,{" "}
                  <span className="font-medium text-porcelain">9&nbsp;h – 18&nbsp;h</span>
                </span>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
