"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import PhotoStack from "./PhotoStack";

const S = [
  { name: "Driveways & Extensions", href: "/concrete-driveways", link: "Driveway details", more: ["/driveway-extensions", "Extensions"], type: "Driveway", src: "/assets/drive-cones.webp", pos: "50% 62%", alt: "Freshly poured concrete driveway with cones at a two-story home", d: "New driveways, full replacements and extra parking. We tear out and haul off the old slab, fix the grade and pour it to drain away from the garage." },
  { name: "Patios & Stamped Concrete", href: "/concrete-patios", link: "Patio details", more: ["/stamped-concrete", "Stamped"], type: "Patio", src: "/assets/patio-ext.webp", pos: "50% 70%", alt: "Concrete patio poured beside a covered porch", d: "Back patios, porch extensions and pool decks. Plain broom finish, or stamped and stained to look like stone." },
  { name: "Sidewalks & Walkways", href: "/sidewalks-walkways", link: "Walkway details", type: "Walkway", src: "/assets/walkway-curve.webp", pos: "50% 72%", alt: "Curved concrete walkway leading to a porch under live oaks", d: "Front walks, side paths and commercial sidewalks. Straight runs or custom curves, with a clean edge on both sides." },
  { name: "Barns, Shops & Slabs", href: "/pole-barn-shop-slabs", link: "Barn and shop details", more: ["/concrete-slabs", "Slabs"], type: "Slab", src: "/assets/work/equipment-barn-floor.webp", pos: "50% 80%", alt: "Concrete floor poured under a new equipment barn", d: "Floors for pole barns, metal buildings, sheds and carports. Poured under a roof that's already up, or before the building arrives." },
  { name: "Steps & Stairs", href: "/concrete-steps", link: "Step details", type: "Steps", src: "/assets/steps-callahan.webp", pos: "50% 70%", alt: "Wide poured concrete front steps at a home in Callahan, Florida", d: "Wide, solid steps for front doors, porches and decks. No wobble, no rot and every step the same height." },
  { name: "Commercial Concrete", href: "/commercial-concrete", link: "Commercial details", type: "Commercial", src: "/assets/work/commercial-drive-roll-up-door.webp", pos: "50% 66%", alt: "Concrete drive poured up to a commercial roll-up door", d: "Shop and warehouse floors, parking areas, entrance pads and sidewalks. Scheduled around your business hours." },
  { name: "Tractor Work & Site Prep", href: "/tractor-work", link: "Tractor work details", type: "Tractor work", src: "/assets/work/tractor-truck-trailer.webp", pos: "60% 60%", alt: "Ladson Concrete truck towing a tractor on a trailer", d: "Bush hogging, brush removal, spreading dirt and getting ground ready to build on." },
];

function Links({ s }: { s: (typeof S)[number] }) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-7 gap-y-2">
      <a href="#quote" data-estimate="Services" data-type={s.type} className="btn">Get a Free Estimate</a>
      <Link href={s.href} className="tlink">{s.link}</Link>
      {s.more ? <Link href={s.more[0]} className="tlink">{s.more[1]}</Link> : null}
    </div>
  );
}

export default function ServicesExplorer() {
  const [on, setOn] = useState(0);
  const [open, setOpen] = useState(true);
  const [seen, setSeen] = useState([0]); // closed rows load their photo only once opened
  const [back, setBack] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout>>(undefined);
  const wide = () => window.matchMedia("(min-width:1000px)").matches;
  const pick = (n: number) => { if (n !== on) { setBack(n < on); setOn(n); if (!seen.includes(n)) setSeen([...seen, n]); } setOpen(true); };
  const s = S[on];
  return (
    <section id="services" className="sec bg-paper">
      <div className="wrap">
        <h2 className="h-lg mb-10 lg:mb-16">What do you need poured?</h2>
        <div className="grid gap-x-[5vw] min-[1000px]:grid-cols-[1.12fr_1fr]">
          <div>
            {S.map((x, n) => {
              const act = n === on && open;
              return (
                <div key={x.name} className={`sx-row ${n === on ? (open ? "on" : "") : ""}`}>
                  <h3>
                    <button type="button" className="sx-btn" aria-expanded={act} aria-controls={`sx-${n}`}
                      onPointerEnter={(e) => { if (e.pointerType === "mouse" && wide()) { clearTimeout(t.current); t.current = setTimeout(() => pick(n), 90); } }}
                      onPointerLeave={() => clearTimeout(t.current)}
                      onFocus={(e) => { if (wide() && e.currentTarget.matches(":focus-visible")) pick(n); }}
                      onClick={() => { if (!wide() && n === on) setOpen(!open); else pick(n); }}>
                      <span className="mono" aria-hidden>0{n + 1}</span>
                      <span className="nm">{x.name}</span>
                      <span className="pm" aria-hidden />
                    </button>
                  </h3>
                  <div className="sx-panel" id={`sx-${n}`}>
                    <div>
                      <div className="relative mb-4 aspect-[5/4] overflow-hidden bg-conc">{seen.includes(n) ? <Image src={x.src} alt={x.alt} fill sizes="(min-width:1000px) 1px, 92vw" quality={72} className="object-cover" style={{ objectPosition: x.pos }} /> : null}</div>
                      <p>{x.d}</p>
                      <Links s={x} />
                      <div className="h-7" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="hidden min-[1000px]:block">
            <div className="sticky top-[96px]">
              <PhotoStack vert back={back} className="h-[min(54vh,560px)]" slides={S} index={on} sizes="(min-width:1000px) 44vw, 1px" />
              <div key={on} className="step-in pt-5" aria-live="polite">
                <p className="max-w-[34em] text-[18px]">{s.d}</p>
                <Links s={s} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
