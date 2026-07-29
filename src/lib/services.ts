import type { PetHairLevel, QuoteCategory, Service, ServiceCategory } from "./types";

/**
 * Catalogue des prestations ProClean Auto & Textil.
 * Source unique de vérité pour la section Services ET le module de réservation.
 */
export const SERVICES: Service[] = [
  {
    id: "vehicule-confort",
    category: "vehicule",
    name: "Pack Confort",
    description:
      "Détailing intérieur complet : aspiration, dépoussiérage, nettoyage des surfaces et des vitres, désodorisation. L'essentiel, avec soin.",
    price: "dès 60 €",
    duration: "≈ 1 h 30",
    highlights: ["Aspiration & dépoussiérage complets", "Nettoyage plastiques & vitres", "Désodorisation intérieure"],
  },
  {
    id: "vehicule-premium",
    category: "vehicule",
    name: "Pack Premium",
    description:
      "Détailing intérieur haut de gamme : shampooing sièges & tapis en extraction, désinfection complète de l'habitacle, soins protecteurs et finition parfumée. Le meilleur, sans compromis.",
    price: "dès 130 €",
    duration: "≈ 2 h 30",
    highlights: ["Shampooing sièges & tapis (extraction)", "Désinfection & soins protecteurs", "Finition premium parfumée"],
  },
  {
    id: "canape-2-3-places",
    category: "canape",
    name: "Canapé 2-3 places",
    description:
      "Nettoyage par injection-extraction de votre canapé tissu : taches, auréoles et odeurs éliminées en profondeur.",
    price: "dès 79 €",
    duration: "≈ 1 h 30",
    highlights: ["Détachage ciblé", "Injection-extraction", "Séchage rapide"],
  },
  {
    id: "canape-angle",
    category: "canape",
    name: "Canapé d'angle / 4 places et +",
    description:
      "Traitement complet des grands canapés et canapés d'angle, coussins et accoudoirs compris.",
    price: "dès 109 €",
    duration: "≈ 2 h",
    highlights: ["Coussins & accoudoirs inclus", "Anti-acariens en option", "Résultat garanti"],
  },
  {
    id: "tapis-moquette",
    category: "tapis",
    name: "Tapis & Moquettes",
    description:
      "Vos tapis et moquettes retrouvent couleurs et fraîcheur : brossage, injection-extraction et neutralisation des odeurs.",
    price: "dès 39 €",
    duration: "≈ 1 h",
    highlights: ["Ravivage des couleurs", "Élimination des taches", "Désodorisation"],
  },
  {
    id: "textiles-matelas",
    category: "textiles",
    name: "Matelas & Textiles",
    description:
      "Matelas, chaises, têtes de lit, sièges de bureau… un traitement hygiénique complet pour tous vos textiles.",
    price: "dès 59 €",
    duration: "≈ 1 h 30",
    highlights: ["Hygiène en profondeur", "Anti-acariens", "Adapté à tous les tissus"],
  },
];

export function getServiceById(id: string): Service | undefined {
  return SERVICES.find((s) => s.id === id);
}

export const CATEGORY_LABELS: Record<ServiceCategory, string> = {
  vehicule: "Véhicule",
  canape: "Canapé",
  tapis: "Tapis",
  textiles: "Textiles",
};

/** Extrait la valeur numérique d'un prix du catalogue, ex. "dès 89 €" → 89. */
export function parsePrice(price: string): number {
  const match = price.match(/\d+/);
  return match ? Number(match[0]) : Number.POSITIVE_INFINITY;
}

/** Prix plancher d'une catégorie, déduit du service le moins cher du catalogue. */
export function minPriceFor(category: ServiceCategory): number {
  return Math.min(
    ...SERVICES.filter((service) => service.category === category).map((service) =>
      parsePrice(service.price),
    ),
  );
}

/**
 * Les 3 familles proposées au questionnaire de réservation — regroupement
 * volontairement simplifié des 4 catégories du catalogue ("tapis" et
 * "textiles" fusionnées sous "Autre textile").
 */
export const QUOTE_CATEGORIES: {
  id: QuoteCategory;
  label: string;
  description: string;
  categories: ServiceCategory[];
}[] = [
  {
    id: "vehicule",
    label: "Véhicule",
    description: "Habitacle, sièges, moquettes, plastiques.",
    categories: ["vehicule"],
  },
  {
    id: "canape",
    label: "Canapé",
    description: "Canapés 2-3 places, angles, grands formats.",
    categories: ["canape"],
  },
  {
    id: "autre-textile",
    label: "Autre textile",
    description: "Tapis, moquettes, matelas, chaises…",
    categories: ["tapis", "textiles"],
  },
];

export function getQuoteCategory(id: QuoteCategory) {
  return QUOTE_CATEGORIES.find((c) => c.id === id)!;
}

/** Prix plancher d'une famille du questionnaire (min. des catégories regroupées). */
export function minPriceForQuoteCategory(id: QuoteCategory): number {
  return Math.min(...getQuoteCategory(id).categories.map((category) => minPriceFor(category)));
}

export function servicesForQuoteCategory(id: QuoteCategory): Service[] {
  const categories = getQuoteCategory(id).categories;
  return SERVICES.filter((service) => categories.includes(service.category));
}

/** Niveaux de poils d'animaux — chacun porte son propre supplément. */
export const PET_HAIR_LEVELS: { id: PetHairLevel; label: string; supplement: number }[] = [
  { id: "aucun", label: "Aucun poil", supplement: 0 },
  { id: "peu", label: "Pas beaucoup", supplement: 3 },
  { id: "moyen", label: "Moyennement", supplement: 6 },
  { id: "beaucoup", label: "Beaucoup", supplement: 10 },
];

export function getPetHairLevel(id: PetHairLevel) {
  return PET_HAIR_LEVELS.find((l) => l.id === id) ?? PET_HAIR_LEVELS[0];
}

/** Supplément fixe appliqué en présence de taches incrustées. */
export const STAIN_SUPPLEMENT = 5;

/** Total des suppléments (poils + taches), à ajouter au prix plancher de la prestation. */
export function supplementTotal(petHairLevel: PetHairLevel, incrustedStains: boolean): number {
  return getPetHairLevel(petHairLevel).supplement + (incrustedStains ? STAIN_SUPPLEMENT : 0);
}

/** Coordonnées de l'entreprise — source unique pour header, contact et footer. */
export const COMPANY = {
  name: "ProClean Auto & Textil",
  founder: "Riccetti Romaric",
  phone: "07 86 76 24 48",
  phoneHref: "tel:+33786762448",
  email: "procleanauto01@gmail.com",
  area: "Vosges & Haute-Marne",
  slogan:
    "Nettoyage & detailing intérieur. Redonnez une seconde vie à vos textiles et à l'intérieur de votre véhicule !",
  socials: {
    facebook: "https://www.facebook.com/profile.php?id=61558XXXXXXXX",
    instagram: "https://www.instagram.com/procleanautoettextil",
    google: "https://g.page/r/proclean-auto-textil",
    youtube: "https://www.youtube.com/@ProCleanAutoTextil",
  },
} as const;
