"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { Project } from "@/lib/data";
import { useDialog } from "@/lib/use-dialog";

const LINK: Record<string, string> = {
  "concrete-driveways": "About driveways", "driveway-extensions": "About driveway extensions", "concrete-patios": "About patios", "stamped-concrete": "About stamped concrete", "pool-decks": "About pool decks",
  "sidewalks-walkways": "About walkways", "concrete-steps": "About steps", "concrete-slabs": "About slabs", "pole-barn-shop-slabs": "About barn and shop slabs", "rv-parking-pads": "About pads",
  "commercial-concrete": "About commercial work", "tractor-work": "About tractor work", "concrete-repair": "About repairs",
};

export default function Lightbox({ items, index, onIndex, onClose }: { items: Project[]; index: number; onIndex: (n: number) => void; onClose: () => void }) {
  const ref = useDialog();
  const down = useRef<{ x: number; y: number } | null>(null);
  const [dx, setDx] = useState(0);
  const p = items[index];
  const go = (n: number) => onIndex((index + n + items.length) % items.length);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  const up = (e: React.PointerEvent) => {
    if (!down.current) return;
    const d = e.clientX - down.current.x;
    down.current = null;
    setDx(0);
    if (Math.abs(d) > 46) go(d < 0 ? 1 : -1);
  };
  return (
    <dialog ref={ref} className="lb dark" aria-label="Project photos" onCancel={(e) => { e.preventDefault(); onClose(); }}>
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between px-5 py-2 sm:px-8">
          <p className="mono" aria-live="polite">{index + 1} / {items.length}</p>
          <button type="button" className="-mr-3 grid size-12 place-items-center" onClick={onClose} aria-label="Close photos"><X aria-hidden /></button>
        </div>
        <div className="relative min-h-0 flex-1 touch-pan-y select-none sm:mx-20" onPointerDown={(e) => { down.current = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={(e) => down.current && setDx(e.clientX - down.current.x)} onPointerUp={up} onPointerCancel={() => { down.current = null; setDx(0); }}>
          <div key={p.id} className="absolute inset-0" style={{ transform: `translateX(${dx}px)`, transition: dx ? "none" : "transform 300ms var(--ease)", animation: "fade 320ms both" }}>
            <Image src={p.hires ?? p.src} alt={p.alt} fill sizes="100vw" quality={72} draggable={false} loading="eager" className="bare object-contain" />
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 pb-[calc(18px+env(safe-area-inset-bottom))] pt-4 sm:px-8">
          <div><p className="disp text-[1.7rem]">{p.title}</p><p className="mt-1 text-white/75">{[p.category, p.location].filter(Boolean).join(", ")}</p></div>
          <div className="flex w-full flex-wrap items-center gap-x-6 gap-y-2 sm:w-auto">
            {LINK[p.service] ? <Link href={`/${p.service}`} className="tlink" onClick={onClose}>{LINK[p.service]}</Link> : null}
            <a href="#quote" data-estimate="Gallery" data-type={p.estimateType} className="btn max-sm:order-first max-sm:w-full" onClick={onClose}>Get a quote for something similar</a>
          </div>
        </div>
        <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="iconbtn absolute left-4 top-1/2 max-sm:hidden"><ArrowLeft aria-hidden /></button>
        <button type="button" onClick={() => go(1)} aria-label="Next photo" className="iconbtn absolute right-4 top-1/2 max-sm:hidden"><ArrowRight aria-hidden /></button>
      </div>
    </dialog>
  );
}
