"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Phone } from "lucide-react";
import { PHONE, SMS_ESTIMATE, TEL } from "@/lib/site";
import PhotoStack from "./PhotoStack";

const W = "/assets/work/";
const MENU = [
  { title: "Around the house", type: "Driveway", items: [
    ["Driveways", "/concrete-driveways", W + "curved-driveway-carport.webp"],
    ["Driveway extensions", "/driveway-extensions", W + "driveway-extension-curbside.webp"],
    ["Patios", "/concrete-patios", W + "covered-porch-patio-extension.webp"],
    ["Stamped concrete", "/stamped-concrete", W + "stamped-red-patio.webp"],
    ["Pool decks", "/pool-decks", W + "pool-deck-farmhouse.webp"],
    ["Sidewalks and walkways", "/sidewalks-walkways", W + "curved-walkway-live-oaks.webp"],
    ["Steps", "/concrete-steps", "/assets/steps-callahan.webp"],
    ["Repair and leveling", "/concrete-repair", W + "shaded-driveway-replacement.webp"],
  ] },
  { title: "Shops, land and business", type: "Commercial", items: [
    ["Slabs", "/concrete-slabs", W + "slab-under-oaks.webp"],
    ["Pole barn and shop slabs", "/pole-barn-shop-slabs", W + "pole-barn-slab.webp"],
    ["RV, carport and shed pads", "/rv-parking-pads", W + "wood-carport-slab.webp"],
    ["Commercial concrete", "/commercial-concrete", W + "commercial-drive-roll-up-door.webp"],
    ["Tractor work", "/tractor-work", W + "tractor-truck-trailer.webp"],
  ] },
] as const;
const FLAT = MENU.flatMap((g) => g.items.map((i) => ({ name: i[0], href: i[1], src: i[2] })));
const NAV = [["Our Work", "/#work"], ["About", "/#about"], ["Reviews", "/reviews"], ["Service Areas", "/service-areas"]] as const;

export default function Header() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [mega, setMega] = useState(false);
  const [seen, setSeen] = useState(false);
  const [mob, setMob] = useState(false);
  const [pv, setPv] = useState(0);
  const [at, setAt] = useState(path);
  const root = useRef<HTMLElement>(null);
  const megaBtn = useRef<HTMLButtonElement>(null);
  const mobBtn = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  if (at !== path) { setAt(path); setMega(false); setMob(false); }

  useEffect(() => {
    const f = () => setSolid(window.scrollY > 24);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMega((m) => { if (m) megaBtn.current?.focus(); return false; });
      setMob((m) => { if (m) mobBtn.current?.focus(); return false; });
    };
    const out = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setMega(false); };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", out);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", out); };
  }, []);
  useEffect(() => {
    document.body.classList.toggle("lock", mob);
    const rest = document.querySelectorAll("main, footer");
    rest.forEach((el) => el.toggleAttribute("inert", mob));
    return () => { document.body.classList.remove("lock"); rest.forEach((el) => el.removeAttribute("inert")); };
  }, [mob]);

  const open = () => { clearTimeout(timer.current); setSeen(true); setMega(true); };
  const later = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setMega(false), 180); };

  return (
    <>
      <header ref={root} className={`hdr dark ${solid || mega || mob ? "solid" : ""}`} onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setMega(false); }}>
        <div className="flex h-full items-center justify-between gap-6 px-[var(--gut)]">
          <Link href="/" className="logo shrink-0" aria-label="Ladson Concrete, home">
            <Image src="/assets/logo-dark.png" alt="Ladson Concrete" width={855} height={490} sizes="170px" className="bare" loading="eager" />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-[clamp(18px,2.1vw,34px)] min-[1100px]:flex">
            <div onPointerEnter={(e) => e.pointerType === "mouse" && open()} onPointerLeave={(e) => e.pointerType === "mouse" && later()}>
              <button ref={megaBtn} type="button" className="nav-a" aria-expanded={mega} aria-controls="mega" onClick={(e) => (mega && e.detail === 0 ? setMega(false) : open())}>
                Services <ChevronDown size={15} aria-hidden style={{ transform: mega ? "rotate(180deg)" : undefined, transition: "transform 240ms" }} />
              </button>
              <div id="mega" className={`mega ${mega ? "open" : ""}`}>
                <div className="wrap grid grid-cols-12 gap-x-10 py-10">
                  {MENU.map((g, gi) => (
                    <div key={g.title} className={gi ? "col-span-4" : "col-span-4"}>
                      <p className="mb-3 text-[15px] text-white/70">{g.title}</p>
                      <ul>
                        {g.items.map((it) => {
                          const n = FLAT.findIndex((f) => f.href === it[1]);
                          return <li key={it[1]}><Link href={it[1]} className="m" data-on={pv === n ? "1" : undefined} onMouseEnter={() => setPv(n)} onFocus={() => setPv(n)} onClick={() => setMega(false)}>{it[0]}</Link></li>;
                        })}
                      </ul>
                      {gi ? <a href="#quote" data-estimate="Menu" className="btn mt-7" onClick={() => setMega(false)}>Get a Free Estimate</a> : null}
                    </div>
                  ))}
                  <div className="col-span-4">
                    {seen ? <PhotoStack className="h-full min-h-[360px]" vert index={pv} slides={FLAT.map((f) => ({ src: f.src, alt: "" }))} sizes="30vw" /> : null}
                  </div>
                </div>
              </div>
            </div>
            {NAV.map(([t, h]) => <Link key={h} href={h} className="nav-a">{t}</Link>)}
          </nav>
          <div className="flex items-center gap-2 sm:gap-5">
            <a href={TEL} data-ev="Call" className="hidden min-h-11 items-center gap-2.5 text-[16.5px] font-bold min-[1240px]:flex"><Phone size={17} aria-hidden />{PHONE}</a>
            <a href={TEL} data-ev="Call" aria-label={`Call Gage at ${PHONE}`} className="flex min-h-11 items-center gap-2 px-2 font-bold min-[1240px]:hidden"><Phone size={19} aria-hidden /><span className="hidden min-[360px]:inline">Call</span></a>
            <a href="#quote" data-estimate="Header" className="btn hidden !min-h-[48px] !px-5 min-[900px]:inline-flex">Get a Free Estimate</a>
            <button ref={mobBtn} type="button" className="-mr-2 flex min-h-11 items-center gap-3 px-2 font-bold min-[1100px]:hidden" aria-expanded={mob} aria-controls="mnav" onClick={() => setMob(!mob)}>
              {mob ? "Close" : "Menu"}
              <span aria-hidden className="relative block h-3 w-6">
                <i className="absolute left-0 h-0.5 w-6 bg-current transition-transform duration-300" style={{ top: 0, transform: mob ? "translateY(5px) rotate(45deg)" : undefined }} />
                <i className="absolute left-0 h-0.5 w-6 bg-current transition-transform duration-300" style={{ top: 10, transform: mob ? "translateY(-5px) rotate(-45deg)" : undefined }} />
              </span>
            </button>
          </div>
        </div>
      </header>
      <nav id="mnav" aria-label="Menu" className={`mnav dark ${mob ? "open" : ""}`} onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setMob(false); }}>
        <ul>
          <li>
            <details className="border-b border-white/20" name="mn">
              <summary className="disp flex min-h-[68px] list-none items-center justify-between text-[2.7rem] [&::-webkit-details-marker]:hidden">Services <ChevronDown aria-hidden /></summary>
              <ul className="pb-5">{FLAT.map((f) => <li key={f.href}><Link href={f.href} className="flex min-h-[46px] items-center text-[18px]">{f.name}</Link></li>)}</ul>
            </details>
          </li>
          {NAV.map(([t, h]) => <li key={h}><Link href={h} className="disp flex min-h-[68px] items-center border-b border-white/20 text-[2.7rem]">{t}</Link></li>)}
        </ul>
        <a href="#quote" data-estimate="Mobile menu" className="btn mt-8 w-full">Get a Free Estimate</a>
        <div className="mt-6 flex items-center justify-between">
          <a href={TEL} data-ev="Call" className="disp flex min-h-12 items-center text-[1.9rem]">{PHONE}</a>
          <a href={SMS_ESTIMATE} data-ev="Text" className="tlink">Text Gage</a>
        </div>
      </nav>
    </>
  );
}
