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
];

const MARKS = [[11.6, 4, 0], [10.4, 2.2, 0.5], [8.95, 5.6, 0.86], [3.1, 2.5, 1.32], [6.15, 4, 1.32]] as const;

/** A still cutaway. The numbers on the drawing match the list. */
export default function Underneath() {
  return (
    <section className="sec dark bg-ink" id="process">
      <div>
        <div className="wrap flex flex-col gap-y-6 min-[1000px]:grid min-[1000px]:items-center gap-x-[4vw] min-[1000px]:grid-cols-[1fr_1.35fr]">
          <div>
            <h2 className="h-lg">What&apos;s underneath matters.</h2>
            <p className="lead mt-4 text-white/85">A clean finish starts long before the concrete truck arrives.</p>
          </div>
          <div className="relative min-[1000px]:row-span-2">
            <svg viewBox="20 40 770 560" className="block h-auto w-full" role="img" aria-label="Cutaway drawing of a concrete driveway showing prepared ground, compacted base, reinforcement and the finished slab">
              <Block b={[0, 12, 0, 8, -2, 0]} c={["#5a544b", "#3b3732", "#2f2c28"]} />
              <Block b={[0, 12, 0, 1, 0, 0.55]} c={["#5f6b57", "#474f41", "#3a4136"]} />
              <path d={SPECK_SOIL} stroke="#7a7266" strokeWidth={3} strokeLinecap="round" />
              <g data-g="base">
                <Block b={[0, 11, 1, 7, 0, 0.5]} c={["#8e908b", "#6d6f6b", "#5a5c59"]} />
                <path d={SPECK_BASE} stroke="#b9bbb6" strokeWidth={3.4} strokeLinecap="round" />
              </g>
              <g data-g="mesh" fill="none" stroke="#c9d0d0" strokeWidth={2.2}><path d={MESH} /></g>
              <Block id="slab" b={slab(CX)} c={["#dcdedb", "#b2b6b4", "#969b99"]} />
              <g data-g="broom" opacity={0.5}><path d={BROOM} stroke="#bcc0bd" strokeWidth={1.1} fill="none" /></g>
              <g data-g="joints" fill="none" stroke="#7b817f" strokeWidth={3}><path data-line d={JOINTS} /></g>
              <Block b={[0, 12, 7.12, 8, 0, 0.55]} c={["#66725d", "#4d5647", "#3f473a"]} />
              {MARKS.map(([x, y, z], i) => { const [a, b] = iso(x, y, z); return <g key={i}><circle cx={a} cy={b} r={24} fill="var(--color-teal)" /><text x={a} y={b + 10} textAnchor="middle" fontSize={29} fontWeight={700} fill="var(--color-petrol)" fontFamily="var(--font-body)">{i + 1}</text></g>; })}
            </svg>
          </div>
          <div>
            <ol className="border-b border-white/15">
              {STEPS.map((x, i) => (
                <li key={x.t} className="grid grid-cols-[46px_1fr] border-t border-white/15 py-4">
                  <span className="mt-0.5 grid size-7 place-items-center bg-teal text-[15px] font-bold text-petrol" aria-hidden>{i + 1}</span>
                  <div><h3 className="h-sm">{x.t}</h3><p className="mt-1.5 max-w-[34em] text-[16.5px] text-white/80">{x.d}</p></div>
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
