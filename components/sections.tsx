import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { review, service, toProject, type Pair, type Photo as P, type QA } from "@/lib/data";
import Gallery from "./Gallery";
import { Call, FaqList } from "./ui";

export function Intro({ h, paras, children }: { h: string; paras: string[]; children?: React.ReactNode }) {
  return (
    <section className="sec bg-paper">
      <div className="wrap">
        <div className="grid gap-x-8 gap-y-7 lg:grid-cols-12">
          <h2 className="h-lg lg:col-span-6">{h}</h2>
          <div className="space-y-5 text-[18px] lg:col-span-5 lg:col-start-8 lg:pt-2">{paras.map((p) => <p key={p.slice(0, 30)}>{p}</p>)}</div>
        </div>
        {children}
      </div>
    </section>
  );
}
/** Ruled list used for what each service or town page covers. */
export function Ruled({ items }: { items: (Pair & { href?: string })[] }) {
  return (
    <ul className="mt-14 border-b border-[var(--line)] lg:mt-24">
      {items.map((o) => (
        <li key={o.t} className="grid items-baseline gap-x-8 gap-y-2 border-t border-[var(--line)] py-6 lg:grid-cols-12 lg:py-7">
          <h3 className="h-sm lg:col-span-5 lg:!text-[2.3rem]">{o.t}</h3>
          <p className="text-char lg:col-span-5">{o.d}</p>
          {o.href ? <Link href={o.href} className="tlink justify-self-start self-center lg:col-span-2 lg:justify-self-end">{service(o.href.slice(1))?.short ?? "Details"}</Link> : null}
        </li>
      ))}
    </ul>
  );
}
export function Shots({ photos, slug, type, h = "Real jobs. No stock photos.", note }: { photos: P[]; slug: string; type: string; h?: string; note?: string }) {
  return (
    <section id="photos" className="bg-paper pb-[clamp(76px,9.5vw,150px)]">
      <div className="wrap">
        <h2 className="h-lg mb-4">{h}</h2>
        {note ? <p className="lead mb-8">{note}</p> : <div className="h-5" />}
        <Suspense><Gallery items={photos.map((p) => toProject(p, slug, type))} /></Suspense>
      </div>
    </section>
  );
}
export function DarkNotes({ h, items, children, id }: { h: string; items: Pair[]; children?: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="sec dark bg-petrol">
      <div className="wrap grid gap-x-8 gap-y-10 lg:grid-cols-12">
        <h2 className="h-lg lg:col-span-5">{h}</h2>
        <div className="lg:col-span-6 lg:col-start-7">
          <ol>{items.map((o, i) => (
            <li key={o.t} className="grid grid-cols-[46px_1fr] border-t border-white/20 py-6 last:border-b">
              <span className="mono pt-1.5 text-teal" aria-hidden>0{i + 1}</span>
              <div><h3 className="h-sm">{o.t}</h3><p className="mt-2 max-w-[36em] text-white/85">{o.d}</p></div>
            </li>
          ))}</ol>
          {children}
        </div>
      </div>
    </section>
  );
}
const STEPS = [
  ["You call, text or send the form", "Tell Gage what you want done. Photos help."],
  ["Gage comes out", "He measures, checks the ground and the drainage, and gives you a price. No charge."],
  ["We prep and pour", "The crew clears, grades, forms and pours. Gage oversees it."],
  ["Clean up and handover", "The site is left tidy, and you're told when to walk on it and when to park on it."],
];
export function Process() {
  return (
    <section className="sec bg-conc" id="process">
      <div className="wrap">
        <h2 className="h-lg">How the job goes.</h2>
        <ol className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-x-0">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="lg:pr-8"><div className="dim mb-5 text-petrol lg:-mr-8" data-draw /><h3 className="h-sm">{t}</h3><p className="mt-2 max-w-[24em] text-char">{d}</p><span className="sr-only">Step {i + 1}</span></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
export function Quotes({ names }: { names: string[] }) {
  const [a, ...rest] = names.map(review).sort((x, y) => x.text.length - y.text.length);
  return (
    <section className="sec bg-paper" id="page-reviews">
      <div className="wrap">
        <figure>
          <blockquote className="disp max-w-[17em] text-[clamp(2.2rem,4.5vw,4.7rem)] leading-[0.95]">&ldquo;{a.text}&rdquo;</blockquote>
          <figcaption className="mt-6"><b className="font-bold">{a.name}</b> <span className="text-mute">Google review, 5 stars</span></figcaption>
        </figure>
        <div className="mt-14 grid gap-x-[6vw] gap-y-9 lg:grid-cols-2">
          {rest.map((r) => <figure key={r.name} className="border-t border-[var(--line)] pt-6"><blockquote className="max-w-[40em] text-[17.5px]">{r.text}</blockquote><figcaption className="mt-4"><b className="font-bold">{r.name}</b> <span className="text-mute">Google review, 5 stars</span></figcaption></figure>)}
        </div>
        <Link href="/reviews" className="btn btn-petrol mt-10">Read All 43 Reviews</Link>
      </div>
    </section>
  );
}
export function Questions({ h, faq, name, lead = "Something not covered here? Call or text Gage and ask." }: { h: string; faq: QA[]; name: string; lead?: string }) {
  return (
    <section id="faq" className="sec bg-paper !pt-0">
      <div className="wrap grid gap-x-8 gap-y-9 border-t border-[var(--line)] pt-[clamp(60px,7vw,110px)] lg:grid-cols-12">
        <div className="lg:col-span-4"><h2 className="h-lg">{h}</h2><p className="lead mt-5">{lead}</p><Call className="btn btn-line mt-7" /></div>
        <div className="lg:col-span-7 lg:col-start-6"><FaqList faq={faq} name={name} /></div>
      </div>
    </section>
  );
}
export function Related({ slugs, h = "Often done together.", children }: { slugs: string[]; h?: string; children?: React.ReactNode }) {
  return (
    <section className="sec bg-conc">
      <div className="wrap">
        <h2 className="h-lg mb-9 lg:mb-14">{h}</h2>
        <ul className="grid gap-x-1.5 gap-y-8 sm:grid-cols-3">
          {slugs.map((r) => { const s = service(r); return (
            <li key={r}><Link href={`/${r}`} className="group block"><div className="relative aspect-[4/3] overflow-hidden"><Image src={s.hero.src} alt="" fill sizes="(min-width:640px) 32vw, 92vw" quality={60} className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" style={{ objectPosition: "50% 65%" }} /></div><span className="h-sm disp mt-4 block pr-4 underline-offset-4 group-hover:underline">{s.name}</span></Link></li>
          ); })}
        </ul>
        {children}
      </div>
    </section>
  );
}
