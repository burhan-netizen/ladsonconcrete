import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import business from "@/data/business.schema.json";
import homeFaq from "@/data/home-faq.json";
import { PHOTO_COUNT, REVIEW_COUNT, projects, reviews, towns } from "@/lib/data";
import { faqPage, meta } from "@/lib/schema";
import { GOOGLE_PROFILE, GOOGLE_REVIEW, SITE, SMS_PHOTO, TEL } from "@/lib/site";
import AreaMap from "@/components/AreaMap";
import Hero from "@/components/Hero";
import NameWall from "@/components/NameWall";
import Showcase from "@/components/Showcase";
import ServicesExplorer from "@/components/ServicesExplorer";
import Underneath from "@/components/Underneath";
import { Call, Estimate, FaqList, FinalCta, JsonLd, Lines, Photo } from "@/components/ui";

export const metadata: Metadata = meta({
  title: "Concrete Contractor in Jacksonville, FL | Ladson Concrete",
  description: "Ladson Concrete pours driveways, driveway extensions, patios, sidewalks, steps and slabs, and does tractor work, across Jacksonville and Northeast Florida. Owner-run by Gage Ladson. Free estimates. Call or text (904) 631-5038.",
  path: "/",
  ogTitle: "Ladson Concrete | Jacksonville Concrete Contractor",
  ogDescription: "Driveways, patios, sidewalks and slabs poured right the first time. Free estimates across Jacksonville and North Florida. Call or text (904) 631-5038.",
});

const FAQ = [
  ...homeFaq.slice(0, 1),
  { q: "Do you provide free estimates?", a: "Yes. Gage comes out, looks at the ground, measures it and gives you a price. There's no charge and no obligation." },
  ...homeFaq.slice(1, 3),
  { q: "Do you handle site preparation?", a: "Yes. Grading, base prep and forming are part of the job. We also do tractor work, so we can clear brush, spread dirt or level a lot before the pour." },
  { q: "Can I send photos before an estimate?", a: "Please do. Text them to (904) 631-5038 or add them to the estimate form. One wide shot and a few close-ups of any cracks or old concrete help the most." },
  ...homeFaq.slice(3),
];
const CAPS = [
  ["Commercial parking areas", "Including pours of 4,000 square feet and up."],
  ["Steel fabrication shop floors", "Including the shop pictured at the top of this page."],
  ["Warehouse floors", "New floors inside working buildings."],
  ["Entrance pads", "Dock approaches, roll-up doors and building entries."],
  ["Commercial sidewalks", "Straight runs along buildings, roads and lots."],
];

export default function Home() {
  return (
    <>
      <JsonLd graph={[
        business,
        { "@type": "WebSite", "@id": `${SITE}/#website`, url: `${SITE}/`, name: "Ladson Concrete", publisher: { "@id": `${SITE}/#business` }, inLanguage: "en-US" },
        { "@type": "WebPage", "@id": `${SITE}/#webpage`, url: `${SITE}/`, name: "Ladson Concrete | Concrete Contractor in Jacksonville, FL", isPartOf: { "@id": `${SITE}/#website` }, about: { "@id": `${SITE}/#business` }, primaryImageOfPage: `${SITE}/og.jpg`, inLanguage: "en-US" },
        { ...faqPage(FAQ), "@id": `${SITE}/#faq` },
      ]} />
      <Hero />

      {/* Proof, set out like a dimensioned drawing */}
      <section aria-label="Ladson Concrete in numbers" className="bg-paper pt-14 lg:pt-24">
        <div className="wrap">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[2.35fr_1fr_1fr_0.8fr] lg:items-end lg:gap-x-10">
            <div className="col-span-2 lg:col-span-1">
              <p className="disp whitespace-nowrap text-[clamp(5.4rem,15.6vw,16.5rem)] leading-[0.78] tracking-[-0.035em]"><span>17,000</span></p>
              <div className="dim mt-5 text-teal-ink lg:mt-7" />
              <p className="mt-3 text-[17px]"><b className="font-bold">Square feet.</b> The scale of our largest projects.</p>
            </div>
            {[[String(PHOTO_COUNT), "Job photos", "in our gallery. All ours."], [String(REVIEW_COUNT), "Google reviews", "rated 5.0 overall."], ["0", "On-site estimate", "from Gage himself."]].map(([n, a, b], i) => (
              <div key={a} className={i === 2 ? "max-lg:col-span-2" : ""}>
                <p className="disp text-[clamp(3.6rem,6.6vw,7rem)] leading-[0.8] tracking-[-0.03em]">{i === 2 ? "$0" : <span>{n}</span>}</p>
                <div className="dim mt-4 text-teal-ink lg:mt-7" />
                <p className="mt-3 text-[17px] leading-snug"><b className="font-bold">{a}</b> {b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Separate boundaries let React wake each section up on its own, which keeps phones responsive */}
      <Suspense><ServicesExplorer /></Suspense>
      <Suspense><Underneath /></Suspense>

      {/* Six jobs, then every photo in a full-screen gallery */}
      <section id="work" className="overflow-clip bg-paper pt-[clamp(70px,8vw,140px)]">
        <div className="wrap mb-8 grid items-end gap-x-8 gap-y-4 lg:mb-14 lg:grid-cols-12">
          <h2 className="h-xl lg:col-span-8">See what we&apos;ve poured.</h2>
          <p className="lead lg:col-span-4">Swipe through six of our jobs. Every photo is our own work, taken on site.</p>
        </div>
        <Suspense><Showcase projects={projects} /></Suspense>
      </section>

      {/* Commercial scale */}
      <section className="dark overflow-clip bg-petrol pt-[clamp(76px,9.5vw,160px)]" id="commercial">
        <div className="wrap">
          <h2 className="h-lg"><Lines lines={["From backyard patios", "to 17,000 square feet."]} /></h2>
        </div>
        <div aria-hidden className="numfill disp mt-6 whitespace-nowrap text-center pb-[0.13em] text-[37vw] leading-[0.8] tracking-[-0.02em]" style={{ backgroundImage: "linear-gradient(rgb(255 255 255/.18),rgb(255 255 255/.18)),url(/assets/warehouse-floor.webp)", backgroundSize: "cover", backgroundPosition: "50% 64%" }}>17,000</div>
        <div className="wrap grid gap-x-8 gap-y-12 pb-[clamp(76px,9.5vw,150px)] pt-14 lg:grid-cols-12 lg:pt-24">
          <div className="lg:col-span-5">
            <p className="lead text-white/90">The same owner-led crew that pours a back patio also takes on shop floors and parking areas. You talk to Gage either way.</p>
            <ul className="mt-9">
              {CAPS.map(([a, b]) => <li key={a} className="border-t border-white/20 py-4 last:border-b"><b className="text-[19px] font-bold">{a}</b><span className="mt-0.5 block text-white/75">{b}</span></li>)}
            </ul>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Estimate source="Commercial" type="Commercial">Discuss a Commercial Project</Estimate>
              <Link href="/commercial-concrete" className="tlink">Commercial concrete</Link>
            </div>
          </div>
          <figure className="lg:col-span-6 lg:col-start-7">
            <div><Photo src="/assets/commercial-pad.webp" alt="New concrete pad poured in a commercial parking lot" sizes="(min-width:1024px) 50vw, 92vw" pos="50% 60%" className="aspect-[4/3] lg:aspect-[1/1.02]" /></div>
            <figcaption className="mt-4 text-white/80">New section in a commercial parking lot, taped off while it cures.</figcaption>
          </figure>
        </div>
      </section>

      {/* Owner */}
      <section id="about" className="bg-paper">
        <div className="grid lg:grid-cols-12">
          <Photo src="/assets/work/driveway-extension-crew.webp" alt="Ladson Concrete crew extending a driveway at sunset" sizes="(min-width:1024px) 50vw, 100vw" pos="50% 38%" className="aspect-[1/1] lg:col-span-6 lg:aspect-auto lg:min-h-[900px]" />
          <div className="flex flex-col justify-center px-[var(--gut)] py-16 lg:col-span-6 lg:py-32 lg:pl-[5.5vw]">
            <h2 className="h-xl"><Lines lines={["You'll deal", "directly", "with Gage."]} /></h2>
            <div className="mt-9 max-w-[33em] space-y-4 text-[18px]">
              <p>Gage Ladson runs the business. He comes out to look at your job, measures it and gives you the price.</p>
              <p>He oversees the work too, so the person who quoted it is the person who answers for it. The crew handles the prep, the pour and the cleanup.</p>
              <p>One phone number, one person to ask.</p>
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={TEL} data-ev="Call" className="btn">Call Gage (904) 631-5038</a>
              <a href={SMS_PHOTO} data-ev="Text" className="btn btn-line">Text a Photo of Your Project</a>
            </div>
            <p className="mt-10 text-[15.5px] text-mute">Photo: our crew on a driveway extension.</p>
          </div>
        </div>
      </section>

      {/* Reviews: every customer by name */}
      <section id="reviews" className="sec dark overflow-clip bg-ink">
        <div className="wrap">
          <div className="mb-9 grid items-end gap-x-8 gap-y-4 lg:mb-16 lg:grid-cols-12">
            <h2 className="h-xl lg:col-span-8">{REVIEW_COUNT} names. Pick one.</h2>
            <p className="lead text-white/85 lg:col-span-4">Everyone here reviewed Ladson Concrete on Google. Tap a name to read what they wrote.</p>
          </div>
          <Suspense><NameWall items={reviews} start="Kevin Messina" /></Suspense>
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3">
            <Link href="/reviews" className="btn">Read All Reviews</Link>
            <a href={GOOGLE_PROFILE} target="_blank" rel="noopener" className="tlink">View on Google</a>
            <a href={GOOGLE_REVIEW} target="_blank" rel="noopener" className="tlink">Leave a Review</a>
          </div>
        </div>
      </section>

      {/* Service area */}
      <section id="areas" className="sec overflow-clip bg-conc">
        <div className="wrap grid gap-x-8 gap-y-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 className="h-lg"><Lines lines={["Based in Bryceville.", "Pouring all over", "North Florida."]} /></h2>
            <p className="lead mt-6">Pick your town for local permit notes and the work we do there.</p>
            <ul className="mt-7 grid grid-cols-2 gap-x-6">
              {towns.map((t) => <li key={t.slug} className="border-t border-ink/20"><Link href={`/service-areas/${t.slug}`} className="flex min-h-12 items-center font-semibold underline-offset-4 hover:underline">{t.name}</Link></li>)}
              <li className="border-t border-ink/20"><Link href="/service-areas" className="flex min-h-12 items-center font-semibold underline underline-offset-4">All service areas</Link></li>
            </ul>
            <p className="mt-8 text-[18px]">Not sure if we cover your area? <a href={TEL} data-ev="Call" className="font-bold underline underline-offset-4">Give Gage a call.</a></p>
          </div>
          <div className="lg:col-span-7"><Suspense><AreaMap /></Suspense></div>
        </div>
      </section>

      <section id="faq" className="sec bg-paper">
        <div className="wrap grid gap-x-8 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="h-lg">Before you call.</h2>
            <p className="lead mt-5">What people usually ask first. If yours isn&apos;t here, call or text and ask Gage.</p>
            <Call className="btn btn-line mt-7" />
          </div>
          <div className="lg:col-span-7 lg:col-start-6"><FaqList faq={FAQ} name="home-faq" /></div>
        </div>
      </section>

      <FinalCta source="Final section" />
    </>
  );
}
