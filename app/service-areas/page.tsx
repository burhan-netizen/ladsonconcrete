import type { Metadata } from "next";
import Link from "next/link";
import { towns } from "@/lib/data";
import { crumbs, meta } from "@/lib/schema";
import { SITE, TEL } from "@/lib/site";
import AreaMap from "@/components/AreaMap";
import { Call, Crumbs, Estimate, FinalCta, JsonLd } from "@/components/ui";

const TITLE = "Service Areas | Concrete Contractor, Northeast Florida";
const DESC = "Ladson Concrete works in Jacksonville, Bryceville, Callahan, Hilliard, Yulee, Fernandina Beach, Baldwin, Macclenny, Orange Park and Middleburg, FL.";
export const metadata: Metadata = meta({ title: TITLE, description: DESC, path: "/service-areas", image: "/assets/work/fresh-driveway-cones.webp" });

export default function Areas() {
  return (
    <>
      <JsonLd graph={[{ "@type": "CollectionPage", "@id": `${SITE}/service-areas`, url: `${SITE}/service-areas`, name: TITLE, description: DESC, about: { "@id": `${SITE}/#business` } }, crumbs(["Home", "/"], ["Service areas", "/service-areas"])]} />
      <section className="hero dark !h-auto !max-h-none !min-h-0 !pt-[var(--hd)]">
        <div className="wrap pb-14 pt-7 lg:pb-20">
          <Crumbs items={[["Home", "/"], ["Service areas"]]} />
          <h1 className="!mt-6 lg:!mt-16"><span className="ln"><span>Where we</span></span> <span className="ln"><span>pour concrete</span></span></h1>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
            <p className="en d1 lead text-white/90">Based in Bryceville and working across Duval, Nassau, Baker and Clay counties. Pick your town for local permit notes and the work we do there.</p>
            <div className="en d2 flex flex-wrap gap-3"><Estimate source="Service areas" /><Call /></div>
          </div>
        </div>
      </section>
      <section className="overflow-clip bg-conc py-12 lg:py-20">
        <div className="wrap grid gap-x-10 gap-y-10 lg:grid-cols-12">
          <div className="lg:sticky lg:top-24 lg:col-span-7 lg:self-start"><AreaMap /></div>
          <div className="lg:col-span-5">
            <h2 className="h-md mb-6">Pick your town.</h2>
            <ul className="border-b border-ink/20">
              {towns.map((t) => (
                <li key={t.slug} className="border-t border-ink/20"><Link href={`/service-areas/${t.slug}`} className="group block py-5"><span className="flex items-baseline justify-between gap-4"><span className="h-sm disp underline-offset-4 group-hover:underline">{t.name}</span><span className="text-[15px] text-char">{t.county}</span></span><span className="mt-1.5 block text-char">{t.blurb}</span></Link></li>
              ))}
            </ul>
            <p className="mt-8">In Jacksonville? Start with our <Link href="/" className="font-bold underline underline-offset-4">homepage</Link>. We work on the Westside, the Northside and across the city.</p>
            <p className="mt-3">Not sure if we cover your area? <a href={TEL} data-ev="Call" className="font-bold underline underline-offset-4">Give Gage a call.</a> If we can get a truck there, we&apos;ll pour it.</p>
          </div>
        </div>
      </section>
      <FinalCta source="Service areas, end of page" />
    </>
  );
}
