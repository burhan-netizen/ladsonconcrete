import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { PHONE, SMS_ESTIMATE, TEL } from "@/lib/site";
import type { QA } from "@/lib/data";

/** Opens the estimate builder. Without JavaScript it jumps to the contact block on the same page. */
export function Estimate({ children = "Get a Free Estimate", type, size, source, className = "btn" }: { children?: React.ReactNode; type?: string; size?: string; source: string; className?: string }) {
  return <a href="#quote" data-estimate={source} data-type={type} data-size={size} className={className}>{children}</a>;
}
export function Call({ children = <>Call {PHONE}</>, className = "btn btn-line" }: { children?: React.ReactNode; className?: string }) {
  return <a href={TEL} data-ev="Call" className={className}>{children}</a>;
}
/** Headline broken into masked lines. */
export function Lines({ lines }: { lines: React.ReactNode[] }) {
  return <>{lines.map((l, i) => <Fragment key={i}><span className="ln"><span>{l}</span></span>{i < lines.length - 1 ? " " : ""}</Fragment>)}</>;
}
export function JsonLd({ graph }: { graph: object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }} />;
}
export function Dim({ children, className = "" }: { children?: React.ReactNode; className?: string }) {
  return <div className={className} aria-hidden={children ? undefined : true}><div className="dim" data-draw />{children}</div>;
}
export function Photo({ src, alt, sizes, className = "", pos, priority, mask, par }: { src: string; alt: string; sizes: string; className?: string; pos?: string; priority?: boolean; mask?: "up" | "left" | "right"; par?: boolean }) {
  return (
    <div className={`relative overflow-hidden ${className}`} data-mask={mask} data-par={par || undefined}>
      <Image src={src} alt={alt} fill sizes={sizes} quality={priority ? 60 : 72} preload={priority} fetchPriority={priority ? "high" : undefined} className="object-cover" style={{ objectPosition: pos }} />
    </div>
  );
}
export function FaqList({ faq, name }: { faq: QA[]; name: string }) {
  return (
    <div>
      {faq.map((f, i) => (
        <details className="qa" key={f.q} name={name} open={i === 0}>
          <summary>{f.q}<i aria-hidden /></summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
export function Crumbs({ items }: { items: [string, string?][] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[15px] text-white/75">
      <ol className="flex flex-wrap items-center gap-x-2.5">
        {items.map(([t, href], i) => (
          <li key={t} className="flex items-center gap-x-2.5">
            {href ? <Link href={href} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{t}</Link> : <span aria-current="page" className="text-white">{t}</span>}
            {i < items.length - 1 ? <span aria-hidden className="h-3 w-px bg-white/40" /> : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Closing block on every page. Also the no-JavaScript destination for the estimate buttons. */
export function FinalCta({ lines = ["Let's get your project", "on the ground."], text = "Tell Gage what you're planning and arrange a free on-site estimate.", type, source, photo = "/assets/work/new-build-driveway-farmhouse.webp", alt = "New concrete driveway leading up to a white farmhouse", pos = "50% 62%" }: { lines?: string[]; text?: string; type?: string; source: string; photo?: string; alt?: string; pos?: string }) {
  return (
    <section id="quote" className="dark relative overflow-clip bg-petrol">
      <div className="grid lg:grid-cols-12">
        <div className="relative z-10 flex flex-col justify-center px-[var(--gut)] py-16 lg:col-span-7 lg:py-32 2xl:pl-[max(var(--gut),calc((100vw-1640px)/2+var(--gut)))]">
          <h2 className="h-xl lg:-mr-[14vw]"><Lines lines={lines} /></h2>
          <p className="lead mt-7 text-white/85">{text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Estimate source={source} type={type}>Get My Free Estimate</Estimate>
            <Call />
          </div>
          <a href={SMS_ESTIMATE} data-ev="Text" className="tlink mt-5 self-start">Or text Gage</a>
        </div>
        <Photo src={photo} alt={alt} sizes="(min-width:1024px) 42vw, 100vw" pos={pos} mask="left" className="after:absolute after:inset-0 after:bg-gradient-to-r after:from-petrol/90 after:via-petrol/30 after:via-35% after:to-transparent after:to-60% max-lg:after:hidden h-[62vw] max-h-[460px] lg:col-span-5 lg:h-auto lg:max-h-none lg:min-h-[640px]" />
      </div>
    </section>
  );
}
