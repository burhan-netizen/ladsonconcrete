"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { DESKTOP } from "./motion/tokens";

/* ---- Isometric drawing helpers ---- */
const S = 41, OX = 338, OY = 96;
const iso = (x: number, y: number, z: number) => [OX + (x - y) * 0.866 * S, OY + (x + y) * 0.5 * S - z * S] as const;
const pts = (...p: [number, number, number][]) => p.map((q) => iso(...q).map((n) => n.toFixed(1)).join(",")).join(" ");
const seg = (a: [number, number, number], b: [number, number, number]) => `M${iso(...a).map((n) => n.toFixed(1)).join(" ")}L${iso(...b).map((n) => n.toFixed(1)).join(" ")}`;
type Box = [number, number, number, number, number, number]; // x0 x1 y0 y1 z0 z1
const faces = ([x0, x1, y0, y1, z0, z1]: Box) => ({
  top: pts([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]),
  left: pts([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]),
  right: pts([x1, y0, z1], [x1, y1, z1], [x1, y1, z0], [x1, y0, z0]),
});
function Block({ b, c, id }: { b: Box; c: [string, string, string]; id?: string }) {
  const f = faces(b);
  return <g data-b={id}><polygon points={f.left} fill={c[1]} data-f="left" /><polygon points={f.right} fill={c[2]} data-f="right" /><polygon points={f.top} fill={c[0]} data-f="top" /></g>;
}
let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const speck = (n: number, x0: number, x1: number, y0: number, y1: number, z: number) => Array.from({ length: n }, () => { const [a, b] = iso(x0 + rnd() * (x1 - x0), y0 + rnd() * (y1 - y0), z); return `M${a.toFixed(1)} ${b.toFixed(1)}h.1`; }).join("");
const SPECK_BASE = speck(230, 0.1, 10.9, 1.1, 6.9, 0.5);
const SPECK_SOIL = speck(90, 0.2, 11.8, 1.1, 6.9, 0);
const CX = 8.1; // where the finished slab stops, so the layers below stay visible
const slab = (t: number): Box => [0, t, 1.12, 6.88, 0.5, 1.32];
const MESH = [...Array.from({ length: 12 }, (_, i) => seg([0.5 + i * 0.82, 1.3, 0.86], [0.5 + i * 0.82, 6.7, 0.86])), ...Array.from({ length: 8 }, (_, i) => seg([0, 1.45 + i * 0.73, 0.86], [9.7, 1.45 + i * 0.73, 0.86]))].join("");
const BROOM = Array.from({ length: 66 }, (_, i) => seg([0.12 + i * 0.121, 1.3, 1.32], [0.12 + i * 0.121, 6.7, 1.32])).join("");
const JOINTS = [2.05, 4.1, 6.15].map((x) => seg([x, 1.12, 1.32], [x, 6.88, 1.32]) + seg([x, 6.88, 1.32], [x, 6.88, 1.02])).join("") + seg([0, 4, 1.32], [CX, 4, 1.32]);

const STEPS = [
  { t: "Site preparation", d: "We clear the area, break out old concrete if there is any, and mark where the new edges will sit." },
  { t: "Grading and base", d: "The ground is shaped so water runs away from the house, then the base is leveled and compacted." },
  { t: "Forms and reinforcement", d: "Forms set the edges and the height. Reinforcement goes in where the job calls for it." },
  { t: "Placing the concrete", d: "Concrete is placed across the forms and pulled level from one end to the other." },
  { t: "Finish and joints", d: "The surface is finished, the edges are cleaned up and control joints give the slab a straight line to crack along." },
  { t: "Ready to use", d: "A finished Ladson driveway. Gage tells you when to walk on it and when to park." },
];

export default function Underneath() {
  const root = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);
  const go = useRef<(n: number) => void>(() => {});

  useEffect(() => {
    let kill = () => {};
    let gone = false;
    const el = root.current!;
    const boot = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (gone) return;
      gsap.registerPlugin(ScrollTrigger);
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();
      const build = () => {
        const pour = { t: CX };
        const draw = () => {
          const f = faces(slab(Math.max(pour.t, 0.01)));
          (["top", "left", "right"] as const).forEach((k) => q(`[data-b="slab"] [data-f="${k}"]`)[0]?.setAttribute("points", f[k]));
          const a = iso(pour.t, 0.7, 1.4), b = iso(pour.t, 7.3, 1.4);
          q("[data-screed]")[0]?.setAttribute("d", `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`);
        };
        const tl = gsap.timeline({ paused: true, defaults: { ease: "power2.inOut" } });
        const dash = (s: string) => q(s).forEach((p) => { (p as unknown as SVGPathElement).setAttribute("pathLength", "1"); gsap.set(p, { strokeDasharray: 1 }); });
        dash("[data-line]");
        tl.fromTo(q("[data-g='mark'] [data-line]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7 }, 0)
          .fromTo(q("[data-g='base']"), { opacity: 0, y: -46 }, { opacity: 1, y: 0, duration: 0.6 }, 1)
          .fromTo(q("[data-g='slope'] [data-line]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.4 }, 1.5)
          .to(q("[data-g='mark']"), { opacity: 0, duration: 0.3 }, 1.6)
          .to(q("[data-g='slope']"), { opacity: 0, duration: 0.2 }, 2)
          .fromTo(q("[data-g='forms']"), { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: 0.5 }, 2)
          .fromTo(q("[data-g='mesh']"), { opacity: 0, y: -26 }, { opacity: 1, y: 0, duration: 0.5 }, 2.35)
          .set(q("[data-b='slab']"), { opacity: 0 }, 0)
          .set(q("[data-b='slab']"), { opacity: 1 }, 3.001)
          .set(q("[data-screed]"), { opacity: 1 }, 3.001)
          .fromTo(pour, { t: 0 }, { t: CX, duration: 0.85, ease: "none", onUpdate: draw }, 3)
          .to(q("[data-screed]"), { opacity: 0, duration: 0.1 }, 3.86)
          .to(q("[data-g='forms']"), { opacity: 0, duration: 0.25 }, 4)
          .fromTo(q("[data-g='broom']"), { opacity: 0 }, { opacity: 0.5, duration: 0.3 }, 4.15)
          .fromTo(q("[data-g='joints'] [data-line]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.45 }, 4.35)
          .fromTo(q(".ug-photo"), { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 0.7 }, 5.05)
          .to({}, { duration: 0.25 }, 5.75);
        return tl;
      };
      const sync = (tl: gsap.core.Timeline) => () => {
        const t = tl.time();
        const n = Math.min(5, Math.floor(t + 0.0001));
        setAt((o) => (o === n ? o : n));
        q(".ug-step").forEach((s, i) => (s as HTMLElement).style.setProperty("--p", String(gsap.utils.clamp(0, 1, t - i))));
      };
      mm.add(DESKTOP, () => {
        const tl = build();
        tl.eventCallback("onUpdate", sync(tl));
        const st = ScrollTrigger.create({ trigger: el, start: "top top", end: "bottom bottom", scrub: 0.5, animation: tl });
        go.current = (n) => window.scrollTo({ top: st.start + ((n + 0.86) / 6) * (st.end - st.start), behavior: "smooth" });
      });
      mm.add("(max-width: 999px), (prefers-reduced-motion: reduce)", () => {
        const tl = build();
        tl.eventCallback("onUpdate", sync(tl));
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const to = (n: number) => { const end = n === 5 ? tl.duration() : n + 0.98; if (calm) { tl.time(end); sync(tl)(); } else tl.tweenTo(end, { duration: Math.min(1.6, 0.45 + Math.abs(end - tl.time()) * 0.6), ease: "power1.inOut" }); };
        go.current = to;
        tl.time(0.98);
      });
      kill = () => mm.revert();
    };
    const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { io.disconnect(); void boot(); } }, { rootMargin: "900px" });
    io.observe(el);
    return () => { gone = true; io.disconnect(); kill(); };
  }, []);

  return (
    <section ref={root} className="ug pin dark" id="process">
      <div className="ug-in flex flex-col justify-center py-16 lg:py-0">
        <div className="wrap flex flex-col gap-y-6 min-[1000px]:grid min-[1000px]:items-center gap-x-[4vw] min-[1000px]:grid-cols-[1fr_1.35fr]">
          <div>
            <h2 className="h-lg ug-h">What&apos;s underneath matters.</h2>
            <p className="lead mt-4 text-white/85">A clean finish starts long before the concrete truck arrives.</p>
          </div>
          <div className="relative max-[999px]:sticky max-[999px]:top-16 max-[999px]:z-10 max-[999px]:bg-ink max-[999px]:py-2 min-[1000px]:row-span-2">
            <svg viewBox="20 40 770 560" className="block h-auto w-full" role="img" aria-label="Cutaway drawing of a concrete driveway showing prepared ground, compacted base, reinforcement and the finished slab">
              <Block b={[0, 12, 0, 8, -2, 0]} c={["#5a544b", "#3b3732", "#2f2c28"]} />
              <Block b={[0, 12, 0, 1, 0, 0.55]} c={["#5f6b57", "#474f41", "#3a4136"]} />
              <path d={SPECK_SOIL} stroke="#7a7266" strokeWidth={3} strokeLinecap="round" />
              <g data-g="base">
                <Block b={[0, 11, 1, 7, 0, 0.5]} c={["#8e908b", "#6d6f6b", "#5a5c59"]} />
                <path d={SPECK_BASE} stroke="#b9bbb6" strokeWidth={3.4} strokeLinecap="round" />
              </g>
              <g data-g="slope" stroke="var(--color-teal)" strokeWidth={3} fill="none">
                {[3, 5].map((y) => <path key={y} data-line d={seg([1.4, y, 0.52], [9.4, y, 0.52]) + seg([8.9, y - 0.4, 0.52], [9.4, y, 0.52]) + seg([8.9, y + 0.4, 0.52], [9.4, y, 0.52])} />)}
              </g>
              <g data-g="mark" fill="none" stroke="var(--color-teal)" strokeWidth={2.6}>
                <path data-line d={seg([0, 1, 0.55], [12, 1, 0.55])} /><path data-line d={seg([0, 7, 0.55], [12, 7, 0.55])} /><path data-line d={seg([12, 1, 0.55], [12, 7, 0.55])} />
                {([[0, 7], [6, 7], [12, 7], [12, 1]] as const).map(([x, y]) => <path key={`${x}${y}`} data-line stroke="#d9c9a4" strokeWidth={6} d={seg([x, y, 0], [x, y, 1])} />)}
              </g>
              <g data-g="mesh" fill="none" stroke="#c9d0d0" strokeWidth={2.2}><path d={MESH} /></g>
              <g data-g="forms" className="ug-forms"><Block b={[0, 10.2, 0.88, 1.12, 0.5, 1.32]} c={["#c9b78f", "#a39270", "#8b7c5f"]} /></g>
              <Block id="slab" b={slab(CX)} c={["#dcdedb", "#b2b6b4", "#969b99"]} />
              <g data-g="broom" opacity={0.5}><path d={BROOM} stroke="#bcc0bd" strokeWidth={1.1} fill="none" /></g>
              <g data-g="joints" fill="none" stroke="#7b817f" strokeWidth={3}><path data-line d={JOINTS} /></g>
              <g data-g="forms" className="ug-forms"><Block b={[0, 10.2, 6.88, 7.12, 0.5, 1.32]} c={["#d8c69c", "#b7a47d", "#9a8a69"]} /></g>
              <path data-screed d="" stroke="var(--color-teal)" strokeWidth={5} opacity={0} />
              <Block b={[0, 12, 7.12, 8, 0, 0.55]} c={["#66725d", "#4d5647", "#3f473a"]} />
            </svg>
            <div className="ug-photo absolute inset-0 max-[999px]:inset-y-2" aria-hidden={at < 5}>
              <Image src="/assets/work/curved-driveway-carport.webp" alt="Finished curved concrete driveway leading up to a carport" fill sizes="(min-width:1000px) 54vw, 92vw" quality={72} className="object-cover" style={{ objectPosition: "50% 72%" }} />
            </div>
          </div>
          <div>
            <ol>
              {STEPS.map((s, i) => (
                <li key={s.t}>
                  <button type="button" className="ug-step" aria-current={at === i ? "step" : undefined} onClick={() => go.current(i)}>
                    <span className="mono pt-1" aria-hidden>0{i + 1}</span>
                    <span><span className="t">{s.t}</span><span className="d"><span>{s.d}</span></span></span>
                  </button>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-[14.5px] leading-snug text-white/70">Illustration only. What your job needs depends on the site and what will sit on it.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
