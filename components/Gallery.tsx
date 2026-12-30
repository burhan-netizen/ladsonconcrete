"use client";
import Image from "next/image";
import { lazy, Suspense, useState } from "react";
import type { Project } from "@/lib/data";

const Lightbox = lazy(() => import("./Lightbox"));
const FILTERS = ["All", "Driveways", "Patios", "Walkways", "Barns & Shops", "Slabs", "Commercial", "Tractor Work", "Crew at Work"];

export default function Gallery({ items, filters, step = 22}: { items: Project[]; filters?: boolean; step?: number }) {
  const [cat, setCat] = useState("All");
  const [count, setCount] = useState(step);
  const [open, setOpen] = useState<number | null>(null);
  const list = cat === "All" ? items : items.filter((p) => p.categories.includes(cat));
  const shown = filters ? list.slice(0, count) : list;

  const change = (c: string) => { setCat(c); setCount(step); };

  return (
    <div>
      {filters ? (
        <div className="scrollx mb-6 lg:flex-wrap" role="group" aria-label="Filter photos by type">
          {FILTERS.map((c) => <button key={c} type="button" className="fbtn" aria-pressed={c === cat} onClick={() => change(c)}>{c}</button>)}
        </div>
      ) : null}
      <div className={`jg ${filters && shown.length === list.length ? "" : "full"}`}>
        {shown.map((p, i) => (
          <button key={p.id} type="button" data-wide={p.width > p.height || undefined} style={{ "--r": p.width / p.height } as React.CSSProperties} onClick={() => setOpen(i)} aria-label={`Open photo: ${p.title}`}>
            <Image src={p.src} alt={p.alt} fill sizes={p.width > p.height ? "(min-width:700px) 34vw, 96vw" : "(min-width:700px) 20vw, 50vw"} quality={60} className="object-cover" />
            <span className="cap">{p.title}</span>
          </button>
        ))}
      </div>
      {filters ? (
        <div className="mt-8 flex flex-wrap items-center gap-6">
          {shown.length < list.length ? <button type="button" className="btn btn-line" onClick={() => setCount(count + 18)}>Show more photos</button> : null}
          <p className="text-mute" aria-live="polite">Showing {shown.length} of {list.length}</p>
        </div>
      ) : null}
      {open !== null ? <Suspense fallback={null}><Lightbox items={list} index={open} onIndex={setOpen} onClose={() => setOpen(null)} /></Suspense> : null}
    </div>
  );
}
