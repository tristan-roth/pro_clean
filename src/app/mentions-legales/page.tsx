import type { Metadata } from "next";
import { COMPANY } from "@/lib/services";

export const metadata: Metadata = {
  title: "Mentions légales",
  robots: { index: false, follow: true },
};

export default function MentionsLegales() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-32 md:pt-40">
      <h1 className="text-[clamp(2.4rem,7vw,4.5rem)]">Mentions légales</h1>
      <div className="mt-10 space-y-10 leading-relaxed text-ink-soft">
        <section>
          <h2 className="!text-2xl text-ink">Éditeur du site</h2>
          <p className="mt-3">
            {COMPANY.name}, entreprise individuelle exploitée par {COMPANY.founder}.<br />
            Siège : Liffol-le-Grand (88350), France.<br />
            SIRET : à compléter.<br />
            Téléphone : <a className="text-blue underline" href={COMPANY.phoneHref}>{COMPANY.phone}</a><br />
            Email : <a className="text-blue underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          </p>
        </section>
        <section>
          <h2 className="!text-2xl text-ink">Hébergeur</h2>
          <p className="mt-3">À compléter.</p>
        </section>
        <section>
          <h2 className="!text-2xl text-ink">Données personnelles</h2>
          <p className="mt-3">
            Lors d&apos;une réservation, nous collectons vos nom, téléphone, email et adresse d&apos;intervention.
            Finalité : traiter votre demande, planifier et réaliser la prestation, vous envoyer la confirmation.
            Ces données ne sont ni vendues ni cédées à des tiers, hors prestataires techniques nécessaires au fonctionnement du service (hébergement, envoi d&apos;emails).
          </p>
          <p className="mt-3">
            Durée de conservation : le temps nécessaire à la prestation, puis au plus 3 ans après le dernier contact.
          </p>
          <p className="mt-3">
            Droits : vous pouvez accéder à vos données, les rectifier, les faire effacer, ou vous opposer à leur traitement
            en écrivant à <a className="text-blue underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
            Vous pouvez aussi saisir la CNIL (cnil.fr).
          </p>
        </section>
      </div>
    </div>
  );
}
