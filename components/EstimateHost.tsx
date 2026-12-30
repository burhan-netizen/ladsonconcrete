"use client";
import { lazy, Suspense, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { TEL } from "@/lib/site";
import { track } from "@/lib/track";

const load = () => import("./EstimateBuilder");
const Builder = lazy(load);
export type Preset = { source: string; type?: string; size?: string; n: number };

/** One listener for every estimate button on the site, plus call and text tracking and the phone action bar. */
export default function EstimateHost() {
  const [preset, setPreset] = useState<Preset | null>(null);
  const path = usePathname();
  useEffect(() => {
    const find = (e: Event, q: string) => (e.target as Element | null)?.closest?.<HTMLAnchorElement>(q);
    const click = (e: MouseEvent) => {
      const ev = find(e, "[data-ev]");
      if (ev) track(ev.dataset.ev!, { page: location.pathname });
      const a = find(e, "[data-estimate]");
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      setPreset({ source: a.dataset.estimate!, type: a.dataset.type, size: a.dataset.size, n: Date.now() });
    };
    const warm = (e: Event) => { if (find(e, "[data-estimate]")) void load(); };
    document.addEventListener("click", click);
    document.addEventListener("pointerover", warm, { passive: true });
    document.addEventListener("focusin", warm);
    return () => { document.removeEventListener("click", click); document.removeEventListener("pointerover", warm); document.removeEventListener("focusin", warm); };
  }, []);
  // Old links and llms.txt point to /#quote, so open the builder for them.
  useEffect(() => {
    if (location.hash !== "#quote") return;
    const t = setTimeout(() => setPreset({ source: "Direct link", n: 1 }), 400);
    return () => clearTimeout(t);
  }, [path]);
  return (
    <>
      <div className="mbar dark">
        <a href={TEL} data-ev="Call" className="shadow-[inset_0_0_0_1.5px_rgb(255_255_255/0.55)]"><Phone size={18} aria-hidden />Call Gage</a>
        <a href="#quote" data-estimate="Mobile bar" className="bg-teal text-petrol">Free Estimate</a>
      </div>
      {preset ? <Suspense fallback={null}><Builder key={preset.n} preset={preset} onClose={() => setPreset(null)} /></Suspense> : null}
    </>
  );
}
