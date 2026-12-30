"use client";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Review } from "@/lib/data";

export default function ReviewRail({ items, filters }: { items: Review[]; filters?: string[] }) {
  const [g, setG] = useState("All");
  const rail = useRef<HTMLUListElement>(null);
  const list = g === "All" ? items : items.filter((r) => r.groups.includes(g));
  const move = (n: number) => rail.current?.scrollBy({ left: n * Math.min(rail.current.clientWidth * 0.8, 860), behavior: "smooth" });
  return (
    <div>
      <div className="mb-8 flex items-center justify-between gap-6">
        {filters ? <div className="scrollx !mx-0 !px-0" role="group" aria-label="Filter reviews by type of work">{["All", ...filters].map((c) => <button key={c} type="button" className="fbtn" aria-pressed={c === g} onClick={() => { setG(c); rail.current?.scrollTo({ left: 0 }); }}>{c}</button>)}</div> : <span />}
        <div className="hidden shrink-0 gap-1.5 md:flex">
          <button type="button" className="iconbtn !text-ink !shadow-[inset_0_0_0_1.5px_var(--color-ink)]" onClick={() => move(-1)} aria-label="Earlier reviews"><ArrowLeft size={19} aria-hidden /></button>
          <button type="button" className="iconbtn !text-ink !shadow-[inset_0_0_0_1.5px_var(--color-ink)]" onClick={() => move(1)} aria-label="More reviews"><ArrowRight size={19} aria-hidden /></button>
        </div>
      </div>
      <ul ref={rail} className="scrollx snap-x snap-mandatory !gap-0 border-y border-[var(--line)]" tabIndex={0} aria-label="Customer reviews">
        {list.map((r) => (
          <li key={r.name} className="w-[84vw] max-w-[430px] shrink-0 snap-start border-r border-[var(--line)] py-7 pr-7 last:border-r-0 [&:not(:first-child)]:pl-7">
            <figure className="flex h-full flex-col">
              <blockquote className="text-[17.5px] leading-[1.5]">{r.text}</blockquote>
              <figcaption className="mt-auto pt-6"><b className="font-bold">{r.name}</b><span className="block text-[15.5px] text-mute">{r.job ? `${r.job}. ` : ""}Google review, 5 stars</span></figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
