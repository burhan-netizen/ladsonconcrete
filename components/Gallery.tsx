"use client";
import Image from "next/image";
import { lazy, Suspense, useLayoutEffect, useRef, useState } from "react";
import type { Project } from "@/lib/data";

const Lightbox = lazy(() => import("./Lightbox"));
const FILTERS = ["All", "Driveways", "Patios", "Walkways", "Barns & Shops", "Slabs", "Commercial", "Tractor Work", "Crew at Work"];
type FlipMod = typeof import("gsap/Flip");
type Tools = { gsap: typeof import("gsap").gsap; Flip: FlipMod["Flip"] };

export default function Gallery({ items, filters, step = 13, heading }: { items: Project[]; filters?: boolean; step?: number; heading?: React.ReactNode }) {
  const [cat, setCat] = useState("All");
  const [count, setCount] = useState(step);
  const [open, setOpen] = useState<number | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const tools = useRef<Tools | null>(null);
  const before = useRef<ReturnType<Tools["Flip"]["getState"]> | null>(null);
  const list = cat === "All" ? items : items.filter((p) => p.categories.includes(cat));
  const shown = filters ? list.slice(0, count) : list;

  async function warm() {
    if (tools.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [{ gsap }, { Flip }] = await Promise.all([import("gsap"), import("gsap/Flip")]);
    gsap.registerPlugin(Flip);
    tools.current = { gsap, Flip };
  }
  const change = (c: string) => {
    if (c === cat) return;
    if (tools.current && grid.current) before.current = tools.current.Flip.getState(grid.current.children);
    setCat(c);
    setCount(step);
  };
  useLayoutEffect(() => {
    const st = before.current;
    const t = tools.current;
    before.current = null;
    if (!st || !t || !grid.current) return;
    const tl = t.Flip.from(st, {
      targets: grid.current.children, duration: 0.65, ease: "power3.inOut", absolute: false, scale: false, nested: true,
      onEnter: (els) => t.gsap.fromTo(els, { opacity: 0 }, { opacity: 1, duration: 0.4, delay: 0.25 }),
    });
    return () => { tl.progress(1); };
  }, [cat]);

  return (
    <div onPointerEnter={warm} onTouchStart={warm} onFocus={warm}>
      {heading}
      {filters ? (
        <div className="scrollx mb-6 lg:flex-wrap" role="group" aria-label="Filter photos by type">
          {FILTERS.map((c) => <button key={c} type="button" className="fbtn" aria-pressed={c === cat} onClick={() => change(c)}>{c}</button>)}
        </div>
      ) : null}
      <div className={`jg ${filters && shown.length === list.length ? "" : "full"}`} ref={grid}>
        {shown.map((p, i) => (
          <button key={p.id} type="button" data-flip-id={p.id} data-wide={p.width > p.height || undefined} style={{ "--r": p.width / p.height } as React.CSSProperties} onClick={() => setOpen(i)} aria-label={`Open photo: ${p.title}`}>
            <Image src={p.src} alt={p.alt} fill sizes={p.width > p.height ? "(min-width:700px) 34vw, 96vw" : "(min-width:700px) 20vw, 50vw"} quality={60} className="object-cover" />
            <span className="cap">{p.title}</span>
          </button>
        ))}
      </div>
      {filters ? (
        <div className="mt-8 flex flex-wrap items-center gap-6">
          {shown.length < list.length ? <button type="button" className="btn btn-line" onClick={() => setCount(count + 16)}>Show more photos</button> : null}
          <p className="text-mute" aria-live="polite">Showing {shown.length} of {list.length}</p>
        </div>
      ) : null}
      {open !== null ? <Suspense fallback={null}><Lightbox items={list} index={open} onIndex={setOpen} onClose={() => setOpen(null)} /></Suspense> : null}
    </div>
  );
}
