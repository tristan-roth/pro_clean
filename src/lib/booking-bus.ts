const EVENT = "proclean:select";

type LenisLike = { scrollTo: (target: Element | number | string, opts?: Record<string, unknown>) => void };

/** Scroll vers un élément par id, en douceur (Lenis si actif, sinon natif). */
export function scrollToId(id: string) {
  if (typeof window === "undefined") return;
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
  if (lenis) lenis.scrollTo(el, { offset: -80 });
  else {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }
}

/** Pré-sélectionne une prestation dans le questionnaire et y fait défiler la page. */
export function selectService(id: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: id }));
  scrollToId("reserver");
}

/** Écoute les pré-sélections. Retourne la fonction de désinscription. */
export function onSelectService(cb: (id: string) => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = (e: Event) => cb((e as CustomEvent<string>).detail);
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}
