"use client";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import PhotoStack from "./PhotoStack";
import { GOOGLE_PROFILE } from "@/lib/site";

const SLIDES = [
  { label: "Residential", src: "/assets/hero.webp", alt: "Wide new concrete driveway running from the street up to a two-car garage", pos: "50% 74%", cap: "Driveway replacement", copy: "Driveways, patios and commercial slabs. Gage Ladson oversees every job, from the first visit to the final finish.", type: "Driveway" },
  { label: "Commercial", src: "/assets/steel-shop.webp", alt: "Long concrete floor running through a steel fabrication shop", pos: "50% 90%", cap: "Steel fabrication shop floor", copy: "Shop floors, parking areas and entrance pads up to 17,000 square feet. Gage plans the pour around your business hours.", type: "Commercial" },
  { label: "Barns & Shops", src: "/assets/pole-barn-wide.webp", alt: "Concrete slab under a wide open-sided pole barn", pos: "50% 60%", cap: "Open pole barn slab", copy: "Floors for pole barns, metal buildings and home shops. Poured under a roof that's already up, or before the building arrives.", type: "Slab" },
];

export default function Hero() {
  const [i, setI] = useState(0);
  const [back, setBack] = useState(false);
  const go = (n: number, b = n < i) => { setBack(b); setI((n + SLIDES.length) % SLIDES.length); };
  const s = SLIDES[i];
  return (
    <section className="hero dark" id="hero" aria-label="Ladson Concrete">
      <div className="hero-media" role="group" aria-label="Project photos">
        <PhotoStack slides={SLIDES} index={i} back={back} first sizes="(max-width:899px) 72vw, 100vw" />
        <div className="hero-tint" aria-hidden />
        <div className="hero-shade" aria-hidden />
      </div>
      <div className="relative z-10 mx-auto flex h-full max-w-[1920px] flex-col px-[var(--gut)] min-[900px]:pt-[var(--hd)]">
        <div className="flex flex-1 flex-col justify-end min-[900px]:grid min-[900px]:grid-cols-12 min-[900px]:items-end min-[900px]:gap-x-8 min-[900px]:pb-8">
          <div className="-mt-5 min-[900px]:col-span-9 min-[900px]:mt-0">
            <h1>
              <span className="en mb-3 block font-body text-[15px] font-semibold leading-snug tracking-normal min-[900px]:mb-6 min-[900px]:text-[18px]">Concrete contractor in Jacksonville, FL <span className="max-[400px]:hidden">&amp; North Florida</span></span>{" "}
              <span className="ln"><span>Concrete done right.</span></span>{" "}
              <span className="ln"><span>From the ground up.</span></span>
            </h1>
            <p className="en d1 lead mt-4 min-h-[4.5em] text-white/90 min-[900px]:mt-7 min-[900px]:min-h-[3em] min-[900px]:max-w-[33em]" aria-live="polite">{s.copy}</p>
            <div className="en d2 mt-5 flex flex-wrap gap-3 min-[900px]:mt-7">
              <a href="#quote" data-estimate="Hero" data-type={i ? s.type : undefined} className="btn max-[560px]:flex-1">Get a Free Estimate</a>
              <a href="#work" className="btn btn-line max-[560px]:flex-1">Explore Our Work</a>
            </div>
          </div>
          <div className="hsel en d3 mt-7 min-[900px]:col-span-3 min-[900px]:mt-0">
            <div className="mb-4 hidden items-center justify-between min-[900px]:flex">
              <p className="pr-4 text-[15px] leading-tight text-white/85">{s.cap}</p>
              <div className="flex gap-1.5">
                <button type="button" className="iconbtn !w-12 !justify-center" onClick={() => go(i - 1, true)} aria-label="Previous project type"><ArrowLeft size={19} aria-hidden /></button>
                <button type="button" className="iconbtn !w-12 !justify-center" onClick={() => go(i + 1, false)} aria-label="Next project type"><ArrowRight size={19} aria-hidden /></button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-x-3 min-[900px]:block" role="group" aria-label="Choose a project type">
              {SLIDES.map((x, n) => (
                <button key={x.label} type="button" aria-pressed={n === i} onClick={() => n !== i && go(n)} className="text-[15px] min-[900px]:text-[17px]">
                  <span className="mono hidden text-white/70 min-[900px]:inline" aria-hidden>0{n + 1}</span>{x.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <ul className="en d3 mt-3 flex flex-col gap-1 border-t border-white/25 py-4 text-[15.5px] font-medium min-[560px]:flex-row min-[560px]:flex-wrap min-[560px]:gap-x-9 min-[900px]:mt-0">
          <li><a href={GOOGLE_PROFILE} target="_blank" rel="noopener" className="inline-flex items-center gap-2 underline-offset-4 hover:underline"><Star size={16} aria-hidden className="fill-teal text-teal" />5.0 on Google from 43 reviews</a></li>
          <li>Owner on every job</li>
          <li>Free on-site estimates</li>
        </ul>
      </div>
    </section>
  );
}
