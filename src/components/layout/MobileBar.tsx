"use client";

import { useEffect, useState } from "react";
import { COMPANY } from "@/lib/services";

/** Barre fixe en bas (< md) : Appeler | Réserver. Masquée quand #reserver est visible. */
export default function MobileBar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = document.getElementById("reserver");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setHidden(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-chrome/60 bg-paper/90 p-3 backdrop-blur-md transition-transform duration-[450ms] ease-out md:hidden ${
        hidden ? "translate-y-full" : "translate-y-0"
      }`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      aria-hidden={hidden}
    >
      <a
        href={COMPANY.phoneHref}
        tabIndex={hidden ? -1 : 0}
        className="flex min-h-[48px] flex-1 items-center justify-center rounded-full border border-ink/20 font-semibold text-ink"
      >
        Appeler
      </a>
      <a
        href="/#reserver"
        tabIndex={hidden ? -1 : 0}
        className="flex min-h-[48px] flex-1 items-center justify-center rounded-full bg-blue font-semibold text-white"
      >
        Réserver
      </a>
    </div>
  );
}
