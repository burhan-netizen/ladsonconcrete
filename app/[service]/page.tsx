import type { Metadata } from "next";
import Link from "next/link";
import { ESTIMATE_FOR, service, services, towns } from "@/lib/data";
import { crumbs, faqPage, meta, provider } from "@/lib/schema";
import { SITE, SMS_PHOTO } from "@/lib/site";
import PageHero from "@/components/PageHero";
import { DarkNotes, Intro, Process, Questions, Quotes, Related, Ruled, Shots } from "@/components/sections";
import { FinalCta, JsonLd } from "@/components/ui";

type Props = { params: Promise<{ service: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ service: s.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = service((await params).service);
  return meta({ title: s.title, description: s.desc, path: `/${s.slug}`, image: s.hero.src });
}
const CITIES = ["Jacksonville", "Bryceville", "Callahan", "Hilliard", "Yulee", "Fernandina Beach", "Baldwin", "Macclenny", "Orange Park", "Middleburg"];

export default async function ServicePage({ params }: Props) {
  const s = service((await params).service);
  const url = `${SITE}/${s.slug}`;
  const type = ESTIMATE_FOR[s.slug];
  return (
    <>
      <JsonLd graph={[
        { "@type": "Service", "@id": `${url}#service`, name: s.name, serviceType: s.name, description: s.desc, url, image: SITE + s.hero.src, provider, areaServed: CITIES.map((c) => ({ "@type": "City", name: `${c}, FL` })) },
        crumbs(["Home", "/"], [s.name, `/${s.slug}`]),
        faqPage(s.faq),
      ]} />
      <PageHero crumbs={[["Home", "/"], ["Services", "/#services"], [s.short]]} title={s.h1} sub={s.sub} photo={s.hero} type={type} source={s.name} rating />
      <Intro h={s.h2} paras={s.intro}><Ruled items={s.options} /></Intro>
      <Shots photos={s.gallery} slug={s.slug} type={type} />
      <DarkNotes h={s.lasth} items={s.last}><a href={SMS_PHOTO} data-ev="Text" className="btn btn-line mt-8">Text Gage a Photo</a></DarkNotes>
      <Quotes names={s.reviews} />
      <Process />
      <div className="h-[clamp(60px,8vw,130px)] bg-paper" />
      <Questions h="Common questions." faq={s.faq} name={s.slug} />
      <Related slugs={s.rel}>
        <p className="mt-12 max-w-[52em]">Ladson Concrete is based in Bryceville and works across <Link href="/" className="underline underline-offset-4">Jacksonville</Link>, {towns.map((t, i) => <span key={t.slug}><Link href={`/service-areas/${t.slug}`} className="underline underline-offset-4">{t.name}</Link>{i < towns.length - 2 ? ", " : i === towns.length - 2 ? " and " : "."}</span>)}</p>
      </Related>
      <FinalCta source={`${s.name}, end of page`} type={type} />
    </>
  );
}
