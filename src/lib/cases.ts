export type Case = {
  id: string;
  label: string;
  avant: string;
  apres: string;
  width: number;
  height: number;
  altAvant: string;
  altApres: string;
};

const base = "/media/before-after";

export type CategoryId = "vehicule" | "canape" | "tapis";

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "vehicule", label: "Véhicule" },
  { id: "canape", label: "Canapé & fauteuil" },
  { id: "tapis", label: "Tapis & matelas" },
];

/*
 * Ajouter une photo : déposer cas-N-avant.jpg / cas-N-apres.jpg dans public/media/before-after/,
 * puis ajouter une entrée dans BY_CATEGORY ci-dessous, par exemple :
 *   { id: "tapis-1", label: "Tapis salon", avant: `${base}/cas-5-avant.jpg`, apres: `${base}/cas-5-apres.jpg`,
 *     width: 800, height: 600, altAvant: "...", altApres: "..." }
 * Une catégorie vide est masquée automatiquement.
 */
const ALL: Case[] = [
  {
    id: "vehicule",
    label: "Véhicule",
    avant: `${base}/cas-1-avant.jpg`,
    apres: `${base}/cas-1-apres.jpg`,
    width: 695,
    height: 934,
    altAvant: "Banquette arrière de véhicule sale, avant nettoyage",
    altApres: "Banquette arrière de véhicule propre, après nettoyage",
  },
  {
    id: "canape",
    label: "Canapé",
    avant: `${base}/cas-2-avant.jpg`,
    apres: `${base}/cas-2-apres.jpg`,
    width: 416,
    height: 561,
    altAvant: "Canapé 3 places en tissu avec tache d'eau sur l'assise et l'accoudoir, avant nettoyage",
    altApres: "Même canapé 3 places sans tache, après injection-extraction",
  },
  {
    id: "fauteuil",
    label: "Fauteuil",
    avant: `${base}/cas-3-avant.jpg`,
    apres: `${base}/cas-3-apres.jpg`,
    width: 508,
    height: 683,
    altAvant: "Fauteuil relax en velours taché et terne, avant nettoyage",
    altApres: "Fauteuil relax en velours propre et uniforme, après nettoyage",
  },
  {
    id: "siege-auto",
    label: "Siège auto",
    avant: `${base}/cas-4-avant.jpg`,
    apres: `${base}/cas-4-apres.jpg`,
    width: 576,
    height: 706,
    altAvant: "Siège avant de véhicule poussiéreux et terne, avant nettoyage",
    altApres: "Siège avant de véhicule net aux couleurs avivées, après nettoyage",
  },
];

const find = (id: string) => ALL.find((c) => c.id === id)!;

export const BY_CATEGORY: Record<CategoryId, Case[]> = {
  vehicule: [find("vehicule"), find("siege-auto")],
  canape: [find("canape"), find("fauteuil")],
  tapis: [],
};

/** Liste plate (rétrocompatible) */
export const CASES: Case[] = ALL;
