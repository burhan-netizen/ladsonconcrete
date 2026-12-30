"use client";
import Image from "next/image";
import Link from "next/link";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "@/lib/data";
import type { Pour, Shot } from "./pour";

const AllPhotos = lazy(() => import("./AllPhotos"));
type Gsap = typeof import("gsap").gsap;
type Job = { name: string; title: string; text: string; href: string; link: string; type: string; src: string; alt: string; pos: [number, number] };
const JOBS: Job[] = [
  { name: "Driveway", title: "Gated entrance drive", text: "New concrete between the posts, photographed at sundown.", href: "/concrete-driveways", link: "Driveways", type: "Driveway", src: "/assets/work/gated-entrance-driveway-sunset.webp", alt: "Concrete drive through a gated entrance at sunset", pos: [50, 62] },
  { name: "Stamped patio", title: "Stamped red patio", text: "Stamped to look like cut stone, then stained deep red.", href: "/stamped-concrete", link: "Stamped concrete", type: "Patio", src: "/assets/work/stamped-red-patio-sunset.webp", alt: "Red stamped and stained concrete patio at sunset", pos: [50, 72] },
  { name: "Pole barn", title: "Large pole barn slab", text: "An open-sided barn, photographed at dusk.", href: "/pole-barn-shop-slabs", link: "Barn slabs", type: "Slab", src: "/assets/work/large-pole-barn-pavilion-slab.webp", alt: "Concrete slab under a large pole barn pavilion at dusk", pos: [42, 60] },
  { name: "Pool deck", title: "Backyard pool deck", text: "New concrete around the pool and out from the covered patio.", href: "/pool-decks", link: "Pool decks", type: "Patio", src: "/assets/work/pool-deck-two-story-home.webp", alt: "New concrete pool deck behind a two-story home", pos: [50, 66] },
  { name: "Steel shop", title: "Steel shop floor", text: "A long floor running through a steel fabrication shop.", href: "/commercial-concrete", link: "Commercial", type: "Commercial", src: "/assets/steel-shop.webp", alt: "Long concrete floor running through a steel fabrication shop", pos: [50, 78] },
  { name: "Walkway", title: "Curved front walk", text: "A custom curve to the porch, under live oaks.", href: "/sidewalks-walkways", link: "Walkways", type: "Walkway", src: "/assets/walkway-curve.webp", alt: "Curved concrete walkway leading to a porch under live oaks", pos: [50, 74] },
];
const mod = (n: number) => (n + JOBS.length) % JOBS.length;

function Title({ text }: { text: string }) {
  return <>{text.split(" ").map((w, i) => <span key={i} className="sw" aria-hidden>{Array.from(w).map((c, k) => <span key={k} className="sc"><i>{c}</i></span>)}</span>)}<span className="sr-only">{text}</span></>;
}

export default function Showcase({ projects }: { projects: Project[] }) {
  const [cur, setCur] = useState(0);
  const [label, setLabel] = useState(0);
  const [near, setNear] = useState(false);
  const [all, setAll] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const kit = useRef<{ gsap?: Gsap; pour?: Pour | null }>({});
  const now = useRef(0);
  const run = useRef<{ to: number; dir: 1 | -1; o: { p: number }; tw?: gsap.core.Tween } | null>(null);
  const drag = useRef<{ x: number; y: number; t: number; on: boolean } | null>(null);

  const shot = (i: number): Shot | null => { const img = stage.current?.querySelector<HTMLImageElement>(`[data-i="${i}"] img`); return img ? { img, pos: JOBS[i].pos } : null; };

  // Letters drop out and the new name comes up behind them.
  function rename(i: number) {
    const { gsap } = kit.current;
    const el = title.current;
    if (!gsap || !el) { setLabel(i); return; }
    gsap.killTweensOf(el.querySelectorAll("i"));
    gsap.to(el.querySelectorAll("i"), { yPercent: -115, duration: 0.32, ease: "power3.in", stagger: 0.012, onComplete: () => {
      flushSync(() => setLabel(i));
      gsap.fromTo(el.querySelectorAll("i"), { yPercent: 115, rotate: 7 }, { yPercent: 0, rotate: 0, duration: 0.75, ease: "back.out(1.5)", stagger: 0.022 });
    } });
  }
  function begin(to: number, dir: 1 | -1, blank = false) {
    const { pour } = kit.current;
    const b = shot(to);
    if (!pour || !b || !pour.set(blank ? null : shot(now.current), b, dir)) return false;
    pour.draw(0);
    canvas.current!.style.visibility = "visible";
    run.current = { to, dir, o: { p: 0 } };
    return true;
  }
  function settle(done: boolean) {
    const r = run.current;
    if (!r) return;
    if (done) { now.current = r.to; flushSync(() => setCur(r.to)); }
    run.current = null;
    canvas.current!.style.visibility = "hidden";
  }
  function play(done: boolean, slow = false) {
    const r = run.current;
    const { gsap, pour } = kit.current;
    if (!r || !gsap || !pour) return;
    const left = done ? 1 - r.o.p : r.o.p;
    r.tw = gsap.to(r.o, { p: done ? 1 : 0, duration: Math.max(0.3, (slow ? 2.1 : 1.5) * left), ease: r.o.p > 0.02 ? "power2.out" : "power2.inOut", onUpdate: () => pour.draw(r.o.p), onComplete: () => settle(done) });
  }
  function go(to: number, dir: 1 | -1) {
    if (run.current) { run.current.tw?.kill(); settle(true); }
    if (to === now.current) return;
    rename(to);
    if (begin(to, dir)) play(true);
    else { now.current = to; setCur(to); }
  }

  useEffect(() => {
    const el = root.current!;
    let gone = false;
    let entry: IntersectionObserver | undefined;
    const io = new IntersectionObserver(async (e) => {
      if (!e[0].isIntersecting) return;
      io.disconnect();
      setNear(true);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const [{ gsap }, { createPour }] = await Promise.all([import("gsap"), import("./pour")]);
      if (gone || !canvas.current) return;
      kit.current = { gsap, pour: createPour(canvas.current) };
      // First view: the opening photo is poured in, unless the visitor is already looking at it.
      if (!kit.current.pour || stage.current!.getBoundingClientRect().top < window.innerHeight * 0.9) return;
      const letters = title.current!.querySelectorAll("i");
      gsap.set(letters, { yPercent: 115 });
      stage.current!.dataset.wait = "1";
      entry = new IntersectionObserver((x) => {
        if (!x[0].isIntersecting) return;
        entry!.disconnect();
        const ok = begin(0, 1, true);
        delete stage.current!.dataset.wait;
        if (ok) play(true, true);
        gsap.to(letters, { yPercent: 0, duration: 0.8, ease: "back.out(1.5)", stagger: 0.025, delay: 0.75 });
      }, { threshold: 0.3 });
      entry.observe(stage.current!);
    }, { rootMargin: "1200px" });
    io.observe(el);
    return () => { gone = true; io.disconnect(); entry?.disconnect(); run.current?.tw?.kill(); kit.current.pour?.dispose(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The wave follows the finger. Let go past a fifth of the way and it finishes, otherwise it runs back.
  const down = (e: React.PointerEvent) => { if (e.button === 0 && !(e.target as Element).closest("button,a")) drag.current = { x: e.clientX, y: e.clientY, t: e.timeStamp, on: false }; };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.on) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - d.y)) return;
      if (run.current) { run.current.tw?.kill(); settle(true); }
      const dir = dx < 0 ? 1 : -1;
      d.on = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      if (!begin(mod(now.current + dir), dir)) { drag.current = null; go(mod(now.current + dir), dir); return; }
    }
    const r = run.current;
    if (!r) return;
    r.o.p = Math.min(0.96, Math.max(0, (-dx * r.dir) / (stage.current!.clientWidth * 0.95)));
    kit.current.pour!.draw(r.o.p);
  };
  const up = (e: React.PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    const r = run.current;
    if (!d?.on || !r) return;
    const speed = (-(e.clientX - d.x) * r.dir) / Math.max(1, e.timeStamp - d.t);
    const done = e.type !== "pointercancel" && (r.o.p > 0.2 || (speed > 0.45 && r.o.p > 0.04));
    if (done) rename(r.to);
    play(done);
  };
  const j = JOBS[label];

  return (
    <div ref={root} className="show dark" role="group" aria-roledescription="carousel" aria-label="Six of our jobs"
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(mod(now.current + 1), 1); if (e.key === "ArrowLeft") go(mod(now.current - 1), -1); }}>
      <div ref={stage} className="show-stage" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        {JOBS.map((x, i) => (i === 0 || near ? (
          <div key={x.src} data-i={i} className="show-ph" data-on={i === cur || undefined} aria-hidden={i !== cur}>
            <Image src={x.src} alt={i === cur ? x.alt : ""} fill sizes="(min-width:1000px) 66vw, 100vw" quality={72} loading={near ? "eager" : "lazy"} draggable={false} className="object-cover" style={{ objectPosition: `${x.pos[0]}% ${x.pos[1]}%` }} />
          </div>
        ) : null))}
        <canvas ref={canvas} aria-hidden />
        <div className="show-shade" aria-hidden />
      </div>
      <div className="show-text">
        <h3 ref={title} className="disp show-title"><Title text={j.title} /></h3>
        <div className="show-info">
          <p key={label} className="show-p" aria-live="polite">{j.text}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 lg:gap-x-7">
            <a href="#quote" data-estimate="Showcase" data-type={j.type} className="btn">Get One Like This</a>
            <Link href={j.href} className="tlink">{j.link}</Link>
          </div>
        </div>
      </div>
      <div className="show-nav">
        <div className="show-tabs">
          {JOBS.map((x, i) => <button key={x.name} type="button" aria-label={`Show ${x.name}`} aria-current={i === label ? "true" : undefined} onClick={() => go(i, i > now.current ? 1 : -1)}><span>{x.name}</span></button>)}
        </div>
        <div className="flex shrink-0 gap-1.5">
          <button type="button" className="iconbtn" aria-label="Previous job" onClick={() => go(mod(now.current - 1), -1)}><ArrowLeft size={19} aria-hidden /></button>
          <button type="button" className="iconbtn" aria-label="Next job" onClick={() => go(mod(now.current + 1), 1)}><ArrowRight size={19} aria-hidden /></button>
        </div>
      </div>
      <div className="show-all"><button type="button" className="btn btn-line" onClick={() => setAll(true)}>See All {projects.length} Photos</button></div>
      {all ? <Suspense fallback={null}><AllPhotos items={projects} onClose={() => setAll(false)} /></Suspense> : null}
    </div>
  );
}
