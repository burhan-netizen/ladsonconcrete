import { Star } from "lucide-react";
import { GOOGLE_PROFILE } from "@/lib/site";
import { Call, Crumbs, Estimate, Photo } from "./ui";

/** Inner page opener: petrol panel with an oversized title that runs onto the photo. */
export default function PageHero({ crumbs, title, sub, photo, pos, type, source, rating, children }: { crumbs: [string, string?][]; title: string; sub: string; photo?: { src: string; alt: string }; pos?: string; type?: string; source: string; rating?: boolean; children?: React.ReactNode }) {
  const cut = title.search(/ (in|by) [A-Z]/);
  const [a, b] = cut > 0 ? [title.slice(0, cut), title.slice(cut + 1)] : [title, ""];
  return (
    <section className="hero dark overflow-clip !h-auto !max-h-none !min-h-0 !pt-[var(--hd)]">
      <div className="grid lg:min-h-[min(80svh,780px)] lg:grid-cols-12">
        <div className="relative z-10 flex flex-col justify-end px-[var(--gut)] pb-10 pt-7 lg:col-span-7 lg:pb-16">
          <Crumbs items={crumbs} />
          <h1 className={`!mt-5 !text-[clamp(3rem,7.4vw,7.9rem)] !text-balance ${b ? "lg:!-mr-[7vw]" : ""} lg:!mt-auto lg:pt-10`}>
            <span className="ln"><span>{a}</span></span>{b ? <> <span className="en d1 mt-3 block font-body text-[clamp(1.25rem,2vw,1.8rem)] font-semibold leading-tight tracking-normal text-white/90">{b}</span></> : null}
          </h1>
          <p className="en d1 lead mt-5 text-white/90 lg:mt-6">{sub}</p>
          <div className="en d2 mt-7 flex flex-wrap gap-3"><Estimate source={source} type={type} /><Call /></div>
          {rating ? <a href={GOOGLE_PROFILE} target="_blank" rel="noopener" className="en d3 mt-4 inline-flex min-h-11 items-center gap-2 self-start underline-offset-4 hover:underline"><Star size={16} aria-hidden className="fill-teal text-teal" />5.0 on Google from 43 reviews</a> : null}
        </div>
        {photo ? <Photo src={photo.src} alt={photo.alt} priority sizes="(min-width:1024px) 42vw, 72vw" pos={photo.src.includes("steps") ? "50% 96%" : (pos ?? "50% 62%")} className="aspect-[4/3] max-lg:order-first lg:col-span-5 lg:aspect-auto" /> : <div className="lg:col-span-5">{children}</div>}
      </div>
    </section>
  );
}
