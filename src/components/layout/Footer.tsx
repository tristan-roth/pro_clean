import Link from "next/link";
import { COMPANY, HOURS } from "@/lib/services";

export default function Footer() {
  return (
    <footer className="bg-ink px-5 pb-28 pt-16 text-paper md:px-10 md:pb-10">
      <div className="mx-auto max-w-6xl">
        <p className="font-display text-[clamp(3.5rem,16vw,13rem)] font-bold leading-[0.85] tracking-[-0.045em]" aria-hidden="true">
          ProClean
        </p>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-lg font-bold">{COMPANY.name}</p>
            <p className="mt-2 text-paper/70">Liffol-le-Grand (88350)<br />{COMPANY.area}</p>
            <p className="mt-2 text-paper/70">{HOURS.days}, {HOURS.open.replace(":", "h")} – {HOURS.close.replace(":", "h")}</p>
          </div>
          <div className="flex flex-col gap-2">
            <a href={COMPANY.phoneHref} className="inline-flex min-h-[44px] items-center text-lg hover:text-blue-light">{COMPANY.phone}</a>
            <a href={`mailto:${COMPANY.email}`} className="inline-flex min-h-[44px] items-center hover:text-blue-light">{COMPANY.email}</a>
          </div>
          <nav aria-label="Liens du pied de page" className="flex flex-col gap-1">
            <a href="/#prestations" className="inline-flex min-h-[44px] items-center hover:text-blue-light">Tarifs</a>
            <a href="/#reserver" className="inline-flex min-h-[44px] items-center hover:text-blue-light">Réserver</a>
            <a href={COMPANY.socials.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center hover:text-blue-light">Facebook</a>
            <a href={COMPANY.socials.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center hover:text-blue-light">Instagram</a>
          </nav>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-paper/15 pt-6 text-sm text-paper/60">
          <p>© {new Date().getFullYear()} {COMPANY.name}. Tous droits réservés.</p>
          <Link href="/mentions-legales" className="inline-flex min-h-[44px] items-center underline-offset-4 hover:text-paper hover:underline">Mentions légales</Link>
        </div>
      </div>
    </footer>
  );
}
