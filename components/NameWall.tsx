"use client";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { Review } from "@/lib/data";
import { useDialog } from "@/lib/use-dialog";

type Kit = { gsap: typeof import("gsap").gsap; SplitText: typeof import("gsap/SplitText").SplitText };
const words = (r: Review) => r.text || "Gave 5 stars on Google and left no comment.";
const PHONE = "(max-width: 999px)";

/** Moves a copy of the tapped name from the wall to the headline of its review, then brings the review up line by line. */
function fly(kit: Kit, from: DOMRect, head: HTMLElement, body: HTMLElement, meta: HTMLElement, host: HTMLElement) {
  const { gsap, SplitText } = kit;
  const to = head.getBoundingClientRect();
  const c = document.createElement("span");
  c.className = "disp nw-fly";
  c.textContent = head.textContent;
  c.setAttribute("aria-hidden", "true");
  c.style.fontSize = getComputedStyle(head).fontSize;
  c.style.width = `${to.width}px`;
  host.append(c);
  const k = from.height / parseFloat(getComputedStyle(head).lineHeight);
  const split = SplitText.create(body, { type: "lines", mask: "lines" });
  gsap.set(head, { opacity: 0 });
  const tl = gsap.timeline({ onComplete: () => split.revert() });
  tl.fromTo(c, { x: from.left, y: from.top, scale: k }, { x: to.left, duration: 0.72, ease: "power3.inOut" }, 0)
    .to(c, { y: to.top, duration: 0.72, ease: "back.inOut(1.25)" }, 0)
    .to(c, { scale: 1, duration: 0.72, ease: "power2.inOut" }, 0)
    .set(head, { opacity: 1 }, 0.72)
    .call(() => c.remove(), undefined, 0.73)
    .from(split.lines, { yPercent: 112, duration: 0.62, ease: "power4.out", stagger: { each: 0.05, amount: Math.min(0.6, split.lines.length * 0.05) } }, 0.42)
    .fromTo(meta, { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.8);
  return () => { tl.kill(); c.remove(); split.revert(); gsap.set([head, meta], { clearProps: "opacity" }); };
}

export default function NameWall({ items, start }: { items: Review[]; start: string }) {
  const [sel, setSel] = useState(() => Math.max(0, items.findIndex((r) => r.name === start)));
  const [sheet, setSheet] = useState<{ i: number; from: DOMRect } | null>(null);
  const wall = useRef<HTMLUListElement>(null);
  const head = useRef<HTMLParagraphElement>(null);
  const body = useRef<HTMLQuoteElement>(null);
  const meta = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [kit, setKit] = useState<Kit | null>(null);
  const stop = useRef<() => void>(() => {});

  // A drop in wet concrete: neighbours are pushed out from the tapped name and roll back.
  function ripple(i: number) {
    if (!kit || !wall.current) return;
    const els = Array.from(wall.current.querySelectorAll<HTMLElement>(".nm"));
    const at = els.map((e) => { const r = e.parentElement!.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    const [cx, cy] = at[i];
    els.forEach((e, n) => {
      const x = at[n][0] - cx, y = at[n][1] - cy, d = Math.hypot(x, y);
      if (n === i || d > 620) return;
      const f = 30 * Math.exp(-d / 210);
      kit.gsap.killTweensOf(e, "x,y,rotate");
      kit.gsap.timeline({ delay: d / 1500 })
        .to(e, { x: (x / d) * f, y: (y / d) * f, rotate: (x / d) * f * 0.12, duration: 0.18, ease: "power2.out" })
        .to(e, { x: 0, y: 0, rotate: 0, duration: 1.1, ease: "elastic.out(1,0.38)" });
    });
  }
  function pick(i: number, el: HTMLElement) {
    const from = el.getBoundingClientRect();
    ripple(i);
    if (window.matchMedia(PHONE).matches) { setSel(i); setSheet({ i, from }); return; }
    if (i === sel) return;
    stop.current();
    flushSync(() => setSel(i));
    panel.current?.scrollTo(0, 0);
    if (kit) stop.current = fly(kit, from, head.current!, body.current!, meta.current!, document.body);
  }

  useEffect(() => {
    const ul = wall.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const names = Array.from(ul.querySelectorAll<HTMLElement>(".nm"));
    let gone = false, raf = 0, entry: IntersectionObserver | undefined;
    let focus: { x: number; y: number } | null = null;
    // Light: follows the mouse, or on a phone the middle of the screen as you scroll.
    const phone = window.matchMedia(PHONE).matches;
    const light = () => {
      raf = 0;
      const rects = names.map((n) => n.parentElement!.getBoundingClientRect());
      names.forEach((n, i) => {
        const r = rects[i];
        const d = !focus ? 1 : phone ? Math.abs(r.top + r.height / 2 - focus.y) / 190 : Math.hypot(r.left + r.width / 2 - focus.x, (r.top + r.height / 2 - focus.y) * 1.5) / 330;
        n.style.setProperty("--k", Math.max(0, 1 - d).toFixed(3));
      });
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(light); };
    const move = (e: PointerEvent) => { if (e.pointerType === "mouse") { focus = { x: e.clientX, y: e.clientY }; ask(); } };
    const leave = () => { focus = null; ask(); };
    const scroll = () => { focus = { x: 0, y: window.innerHeight * 0.45 }; ask(); };
    if (phone) window.addEventListener("scroll", scroll, { passive: true });
    else { ul.addEventListener("pointermove", move); ul.addEventListener("pointerleave", leave); }

    const io = new IntersectionObserver(async (e) => {
      if (!e[0].isIntersecting) return;
      io.disconnect();
      const [{ gsap }, { SplitText }] = await Promise.all([import("gsap"), import("gsap/SplitText")]);
      if (gone) return;
      gsap.registerPlugin(SplitText);
      setKit({ gsap, SplitText });
      const low = names.filter((n) => n.getBoundingClientRect().top > window.innerHeight * 0.95);
      if (!low.length) return;
      low.forEach((n) => n.closest("li")!.setAttribute("data-w", ""));
      gsap.set(low, { yPercent: 125, rotate: 5 });
      // Each line of names comes up as it reaches the screen.
      entry = new IntersectionObserver((x) => {
        const on = x.filter((v) => v.isIntersecting).map((v) => { entry!.unobserve(v.target); return v.target.querySelector(".nm")!; });
        if (on.length) gsap.to(on, { yPercent: 0, rotate: 0, duration: 0.9, ease: "power4.out", stagger: 0.045, onComplete: () => on.forEach((n) => n.closest("li")!.removeAttribute("data-w")) });
      }, { rootMargin: "0px 0px -8% 0px" });
      low.forEach((n) => entry!.observe(n.parentElement!));
    }, { rootMargin: "900px" });
    io.observe(ul);
    return () => { gone = true; io.disconnect(); entry?.disconnect(); cancelAnimationFrame(raf); window.removeEventListener("scroll", scroll); ul.removeEventListener("pointermove", move); ul.removeEventListener("pointerleave", leave); stop.current(); };
  }, []);

  const r = items[sel];
  return (
    <div className="grid gap-x-[5vw] min-[1000px]:grid-cols-[1.75fr_1fr]">
      <ul ref={wall} className="nw" aria-label="Customers who left a Google review">
        {items.map((x, i) => (
          <li key={x.name}><button type="button" aria-pressed={i === sel} onClick={(e) => pick(i, e.currentTarget)}><span className="nm">{x.name}</span></button></li>
        ))}
      </ul>
      <div className="relative max-[999px]:hidden">
        <div ref={panel} className="nw-panel" aria-live="polite" tabIndex={0} role="region" aria-label="Selected review">
          <p ref={head} className="disp text-[clamp(2.6rem,3.7vw,4.2rem)] leading-[0.95] text-teal">{r.name}</p>
          <blockquote key={r.name} ref={body} className="mt-6 text-[clamp(1.12rem,1.4vw,1.35rem)] leading-[1.5]">{words(r)}</blockquote>
          <div ref={meta} className="mt-5 text-white/75">{r.job ? `${r.job}. ` : ""}Google review, 5 stars</div>
        </div>
      </div>
      {sheet ? <Sheet items={items} first={sheet.i} from={sheet.from} kit={kit} onPick={setSel} onClose={() => setSheet(null)} /> : null}
    </div>
  );
}

/** Phone version: the review comes up from the bottom of the screen and the name flies into it. */
function Sheet({ items, first, from, kit, onPick, onClose }: { items: Review[]; first: number; from: DOMRect; kit: Kit | null; onPick: (i: number) => void; onClose: () => void }) {
  const ref = useDialog();
  const [i, setI] = useState(first);
  const box = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLParagraphElement>(null);
  const body = useRef<HTMLQuoteElement>(null);
  const meta = useRef<HTMLDivElement>(null);
  const stop = useRef<() => void>(() => {});
  const drag = useRef<number | null>(null);
  useEffect(() => {
    if (!kit) return;
    const dlg = ref.current!;
    stop.current = fly(kit, from, head.current!, body.current!, meta.current!, dlg);
    const t = kit.gsap.from(box.current, { yPercent: 100, duration: 0.55, ease: "power4.out" });
    return () => { stop.current(); t.kill(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const close = () => { if (kit) kit.gsap.to(box.current, { yPercent: 105, duration: 0.26, ease: "power2.in", onComplete: onClose }); else onClose(); };
  const step = (n: number) => {
    const to = (i + n + items.length) % items.length;
    stop.current();
    flushSync(() => { setI(to); onPick(to); });
    if (!kit) return;
    const { gsap, SplitText } = kit;
    const s = SplitText.create(body.current!, { type: "lines", mask: "lines" });
    const a = gsap.fromTo(head.current, { xPercent: n * 30, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.45, ease: "power3.out", clearProps: "all" });
    const b = gsap.from(s.lines, { yPercent: 112, duration: 0.55, ease: "power4.out", stagger: 0.04, onComplete: () => s.revert() });
    stop.current = () => { a.progress(1).kill(); b.kill(); s.revert(); };
  };
  const r = items[i];
  return (
    <dialog ref={ref} className="nw-sheet dark" aria-label={`Review by ${r.name}`} onCancel={(e) => { e.preventDefault(); close(); }} onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div ref={box} className="nw-box" onPointerDown={(e) => { drag.current = e.clientX; }} onPointerUp={(e) => { const d = drag.current === null ? 0 : e.clientX - drag.current; drag.current = null; if (Math.abs(d) > 60) step(d < 0 ? 1 : -1); }} onPointerCancel={() => { drag.current = null; }}>
        <div className="flex items-start justify-between gap-4">
          <p ref={head} className="disp min-w-0 flex-1 text-[2.7rem] leading-[0.95] text-teal">{r.name}</p>
          <button type="button" className="-mr-3 -mt-2 grid size-12 shrink-0 place-items-center" onClick={close} aria-label="Close review"><X aria-hidden /></button>
        </div>
        <div className="nw-scroll"><blockquote key={r.name} ref={body} className="text-[1.15rem] leading-[1.5]">{words(r)}</blockquote></div>
        <div className="flex items-center justify-between gap-4">
          <div ref={meta} className="text-[15.5px] text-white/75">{r.job ? `${r.job}. ` : ""}Google review, 5 stars</div>
          <div className="flex shrink-0 gap-1.5">
            <button type="button" className="iconbtn" onClick={() => step(-1)} aria-label="Previous review"><ArrowLeft size={19} aria-hidden /></button>
            <button type="button" className="iconbtn" onClick={() => step(1)} aria-label="Next review"><ArrowRight size={19} aria-hidden /></button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
