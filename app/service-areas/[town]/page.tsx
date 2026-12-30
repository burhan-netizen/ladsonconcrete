import type { Metadata } from "next";
import Link from "next/link";
import { town, towns } from "@/lib/data";
import { crumbs, faqPage, meta, provider } from "@/lib/schema";
import { PERMIT_GUIDE, SITE } from "@/lib/site";
import AreaMap from "@/components/AreaMap";
import PageHero from "@/components/PageHero";
import { DarkNotes, Intro, Questions, Quotes, Ruled, Shots } from "@/components/sections";
import { FinalCta, JsonLd } from "@/components/ui";

type Props = { params: Promise<{ town: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => towns.map((t) => ({ town: t.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = town((await params).town);
  return meta({ title: t.title, description: t.desc, path: `/service-areas/${t.slug}`, image: t.hero.src });
}

export default async function TownPage({ params }: Props) {
  const t = town((await params).town);
  const url = `${SITE}/service-areas/${t.slug}`;
  return (
    <>
      <JsonLd graph={[
        { "@type": "Service", "@id": `${url}#service`, name: `Concrete contractor in ${t.name}, FL`, serviceType: "Concrete contractor", description: t.desc, url, image: SITE + t.hero.src, provider, areaServed: { "@type": "Place", name: `${t.name}, FL`, containedInPlace: { "@type": "AdministrativeArea", name: `${t.county}, FL` } } },
        crumbs(["Home", "/"], ["Service areas", "/service-areas"], [t.name, `/service-areas/${t.slug}`]),
        faqPage(t.faq),
      ]} />
      <PageHero crumbs={[["Home", "/"], ["Service areas", "/service-areas"], [t.name]]} title={t.h1} sub={t.sub} photo={t.hero} source={`${t.name} page`} rating />
      <Intro h={t.h2} paras={t.intro}><Ruled items={t.jobs} /></Intro>
      <DarkNotes id="permits" h={t.permitTitle} items={t.permits}>
        <p className="mt-6 max-w-[40em] text-[15.5px] text-white/80">Rules change, so confirm yours before work starts. Source: <a className="underline underline-offset-4" href={t.source.url} target="_blank" rel="noopener">{t.source.label}</a>, checked December 2026. More in our <Link className="underline underline-offset-4" href={PERMIT_GUIDE}>driveway and slab permit guide</Link>.</p>
      </DarkNotes>
      <div className="h-[clamp(76px,9.5vw,150px)] bg-paper" />
      <Shots photos={t.gallery} slug="concrete-driveways" type="Driveway" note={t.localPhoto ? "The first driveway is in Callahan. The rest are our jobs from across Northeast Florida." : "Our own jobs from across Northeast Florida."} />
      <section className="sec overflow-clip bg-conc">
        <div className="wrap grid gap-x-8 gap-y-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 className="h-lg">Also nearby.</h2>
            <ul className="mt-8">{t.near.map((n) => { const o = town(n); return <li key={n} className="border-t border-ink/20 py-4"><Link href={`/service-areas/${n}`} className="h-sm disp inline-flex min-h-11 items-center underline-offset-4 hover:underline">{o.name}</Link><p className="text-char">{o.blurb}</p></li>; })}</ul>
            <Link href="/service-areas" className="btn btn-petrol mt-6">All Service Areas</Link>
          </div>
          <div className="lg:col-span-7"><AreaMap active={t.slug} /></div>
        </div>
      </section>
      <Quotes names={t.reviews} />
      <Questions h={`${t.name} questions.`} faq={t.faq} name={t.slug} />
      <FinalCta source={`${t.name}, end of page`} />
    </>
  );
}
