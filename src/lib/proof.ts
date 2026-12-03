import { COMPANY } from "@/lib/services";

export type Review = {
  author: string;
  /** Note de 1 à 5 */
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  /** Date ISO, ex. "2026-03-14" */
  date: string;
  source: "google" | "facebook";
};

/**
 * Avis clients RÉELS uniquement. Vide tant qu'aucun avis n'est collecté : aucun faux avis.
 * Pour en ajouter : copier l'avis tel quel (auteur, texte) depuis Google ou Facebook, puis ajouter
 * un objet ci-dessous, par ex.
 *   { author: "Marie D.", rating: 5, text: "Canapé comme neuf, merci !", date: "2026-03-14", source: "google" },
 * La section « Avis & réseaux », la note moyenne et le JSON-LD AggregateRating se mettent à jour seuls.
 */
export const REVIEWS: Review[] = [];

export const reviewCount = (reviews: Review[] = REVIEWS) => reviews.length;

/** Moyenne arrondie à 0,1 (0 s'il n'y a aucun avis). */
export const averageRating = (reviews: Review[] = REVIEWS) =>
  reviews.length ? Math.round((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length) * 10) / 10 : 0;

/** URL pour laisser un avis : Google si renseigné, sinon Facebook. */
export function reviewUrl() {
  return COMPANY.reviews.google ? { href: COMPANY.reviews.google as string, source: "google" as const } : { href: COMPANY.reviews.facebook, source: "facebook" as const };
}
