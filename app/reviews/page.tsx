import type { Metadata } from "next";
import Link from "next/link";
import groups from "@/data/review-groups.json";
import { review, reviews, type Review } from "@/lib/data";
import { crumbs, meta } from "@/lib/schema";
import { GOOGLE_PROFILE, GOOGLE_REVIEW, SITE } from "@/lib/site";
import PageHero from "@/components/PageHero";
import { FinalCta, JsonLd, Photo } from "@/components/ui";

const TITLE = "Ladson Concrete Reviews | Jacksonville, FL Concrete";
const DESC = "Read all 43 Google reviews of Ladson Concrete, sorted by job: driveways, patios, garage aprons, shop slabs and pads. Rated 5.0 on Google.";
export const metadata: Metadata = meta({ title: TITLE, description: DESC, path: "/reviews", image: "/assets/work/fresh-driveway-cones.webp" });

const used = new Set([...groups.groups.flatMap((g) => g.names), ...groups.repeat]);
const rest = reviews.filter((r) => !used.has(r.name)).sort((a, b) => Number(!a.text) - Number(!b.text) || Number(groups.first.includes(b.name)) - Number(groups.first.includes(a.name)));
const Q = ({ r, big }: { r: Review; big?: boolean }) => (
  <figure className="break-inside-avoid border-t border-[var(--line)] py-6">
    {r.text ? <blockquote className={big ? "text-[clamp(1.15rem,1.6vw,1.45rem)] leading-[1.45]" : "text-[17.5px]"}>{r.text}</blockquote> : null}
    <figcaption className={r.text ? "mt-4" : ""}><b className="font-bold">{r.name}</b> <span className="text-mute">{r.job ? `${r.job}. ` : ""}{r.text ? "Google review, 5 stars" : "5 stars on Google, no comment left"}</span></figcaption>
  </figure>
);

export default function ReviewsPage() {
  return (
    <>
      <JsonLd graph={[{ "@type": "WebPage", "@id": `${SITE}/reviews`, url: `${SITE}/reviews`, name: TITLE, description: DESC, about: { "@id": `${SITE}/#business` } }, crumbs(["Home", "/"], ["Reviews", "/reviews"])]} />
      <PageHero crumbs={[["Home", "/"], ["Reviews"]]} title="Ladson Concrete reviews, sorted by job" sub="All 43 Google reviews, word for word. Find the ones about the kind of work you need, then ask Gage for a free estimate." source="Reviews page">
        <div className="flex h-full flex-col justify-end px-[var(--gut)] pb-10 lg:pb-16 lg:text-right">
          <p className="disp text-[clamp(7rem,17vw,17rem)] leading-[0.75] tracking-[-0.04em] text-teal">5.0</p>
          <p className="mt-6 text-white/85">On Google, from 43 reviews</p>
          <p className="flex flex-wrap gap-x-7 lg:justify-end"><a href={GOOGLE_PROFILE} target="_blank" rel="noopener" className="tlink">View on Google</a><a href={GOOGLE_REVIEW} target="_blank" rel="noopener" className="tlink">Leave a Review</a></p>
        </div>
      </PageHero>
      <div className="bg-paper py-[clamp(60px,8vw,130px)]">
        {groups.groups.map((g, i) => (
          <section key={g.title} className="wrap grid gap-x-8 gap-y-8 py-10 lg:grid-cols-12 lg:py-16">
            <div className={i % 2 ? "lg:col-span-4 lg:col-start-9 lg:row-start-1" : "lg:col-span-4"}>
              <Photo src={g.photo} alt={`${g.alt}, by Ladson Concrete`} sizes="(min-width:1024px) 32vw, 92vw" mask={i % 2 ? "left" : "right"} className="aspect-[4/3] lg:aspect-square" pos="50% 60%" />
              <p className="mt-3 text-[15px] text-mute">From our job photos.</p>
            </div>
            <div className={i % 2 ? "lg:col-span-7 lg:col-start-1 lg:row-start-1" : "lg:col-span-7 lg:col-start-6"}>
              <h2 className="h-lg">{g.title}</h2>
              <p className="lead mb-7 mt-4">{g.text}</p>
              {g.names.map((n) => <Q key={n} r={review(n)} big />)}
              <Link href={`/${g.service}`} className="tlink">{g.cta}</Link>
            </div>
          </section>
        ))}
      </div>
      <section className="sec dark bg-petrol">
        <div className="wrap">
          <h2 className="h-xl">They called him back.</h2>
          <p className="lead mt-5 text-white/85">These customers have used Ladson Concrete more than once.</p>
          <div className="mt-12 grid gap-x-[6vw] gap-y-10 lg:grid-cols-2">{groups.repeat.map(review).map((r) => <figure key={r.name} className="border-t border-white/25 pt-6"><blockquote className="text-[clamp(1.2rem,1.7vw,1.5rem)] leading-[1.42]">{r.text}</blockquote><figcaption className="mt-4"><b>{r.name}</b> <span className="text-white/75">{r.job}</span></figcaption></figure>)}</div>
        </div>
      </section>
      <section className="sec bg-paper"><div className="wrap"><h2 className="h-lg mb-10">More from Google.</h2><div className="gap-x-10 md:columns-2 xl:columns-3">{rest.map((r) => <Q key={r.name} r={r} />)}</div></div></section>
      <FinalCta source="Reviews, end of page" />
    </>
  );
}
