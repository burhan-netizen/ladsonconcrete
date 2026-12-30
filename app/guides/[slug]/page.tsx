import type { Metadata } from "next";
import Link from "next/link";
import { guides, towns } from "@/lib/data";
import { crumbs, faqPage, meta } from "@/lib/schema";
import { CHECKED, SITE } from "@/lib/site";
import PageHero from "@/components/PageHero";
import { Questions, Related } from "@/components/sections";
import { FinalCta, JsonLd } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };
const get = (slug: string) => guides.find((g) => g.slug === slug)!;
export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ slug: g.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = get((await params).slug);
  return meta({ title: g.title, description: g.desc, path: `/guides/${g.slug}`, image: g.hero.src });
}

export default async function GuidePage({ params }: Props) {
  const g = get((await params).slug);
  const url = `${SITE}/guides/${g.slug}`;
  const day = new Date(`${CHECKED}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
  return (
    <>
      <JsonLd graph={[
        { "@type": "Article", "@id": `${url}#article`, headline: g.h1, description: g.desc, image: SITE + g.hero.src, datePublished: CHECKED, dateModified: CHECKED, mainEntityOfPage: url, author: { "@type": "Organization", "@id": `${SITE}/#business`, name: "Ladson Concrete", url: `${SITE}/` }, publisher: { "@id": `${SITE}/#business` } },
        crumbs(["Home", "/"], [g.crumb, `/guides/${g.slug}`]),
        faqPage(g.faq),
      ]} />
      <PageHero crumbs={[["Home", "/"], [g.crumb]]} title={g.h1} sub={g.sub} photo={g.hero} source="Permit guide" />
      <section className="bg-paper py-[clamp(56px,7vw,110px)]">
        <div className="wrap grid gap-x-8 gap-y-10 lg:grid-cols-12">
          <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:col-span-3 lg:self-start">
            <p className="mb-3 text-[15.5px] text-mute">By Ladson Concrete. Checked {day}.</p>
            <ul className="border-b border-[var(--line)]">{g.toc.map((t) => <li key={t.id} className="border-t border-[var(--line)]"><a href={`#${t.id}`} className="flex min-h-11 items-center py-2 font-semibold leading-snug underline-offset-4 hover:underline">{t.t}</a></li>)}</ul>
          </nav>
          <article className="gbody lg:col-span-8 lg:col-start-5">
            <div dangerouslySetInnerHTML={{ __html: g.body }} />
            <p className="note">This is general information, not legal advice. Rules and fees change, so confirm yours with the office before work starts.</p>
          </article>
        </div>
      </section>
      <Questions h="Quick answers." faq={g.faq} name="guide" lead="Not sure about your address? Call or text Gage and ask." />
      <Related slugs={g.rel} h="Planning the job?">
        <p className="mt-12 max-w-[52em]">See the notes for your town: {towns.map((t, i) => <span key={t.slug}><Link href={`/service-areas/${t.slug}`} className="underline underline-offset-4">{t.name}</Link>{i < towns.length - 1 ? ", " : "."}</span>)}</p>
      </Related>
      <FinalCta source="Permit guide, end of page" />
    </>
  );
}
