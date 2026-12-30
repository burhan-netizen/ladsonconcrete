"use client";
import Image from "next/image";
import { useState } from "react";

export type Slide = { src: string; alt: string; pos?: string };

/** Swaps photos through a directional mask led by a thin measuring line. Slides load the first time they are needed. */
export default function PhotoStack({ slides, index, sizes, className = "", vert, back, first }: { slides: Slide[]; index: number; sizes: string; className?: string; vert?: boolean; back?: boolean; first?: boolean }) {
  const [st, setSt] = useState({ cur: index, was: -1, n: 0, seen: [index] });
  if (st.cur !== index) setSt({ cur: index, was: st.cur, n: st.n + 1, seen: st.seen.includes(index) ? st.seen : [...st.seen, index] });
  return (
    <div className={`stack ${st.n ? "moved" : first ? "first" : ""} ${vert ? "vert" : ""} ${back ? "back" : ""} ${className}`}>
      {slides.map((s, i) => st.seen.includes(i) || i === index ? (
        <div key={i === st.cur ? `on${st.n}` : i} className={`sl ${i === index ? "on" : i === st.was ? "was" : ""}`} aria-hidden={i !== index}>
          <Image src={s.src} alt={i === index ? s.alt : ""} fill sizes={sizes} quality={first ? 60 : 72} preload={first && i === 0} fetchPriority={first && i === 0 ? "high" : undefined} loading={first && i === 0 ? undefined : "eager"} className="object-cover" style={{ objectPosition: s.pos }} />
        </div>
      ) : null)}
      {vert ? null : <span key={`s${st.n}`} className="scan" />}
    </div>
  );
}
