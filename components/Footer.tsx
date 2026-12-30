import Image from "next/image";
import Link from "next/link";
import { EMAIL, FACEBOOK, PERMIT_GUIDE, PHONE, SMS_ESTIMATE, TEL } from "@/lib/site";
import { services, towns } from "@/lib/data";

const L = ({ href, children }: { href: string; children: React.ReactNode }) => <li><Link href={href} prefetch={false} className="inline-flex min-h-[34px] items-center text-white/80 underline-offset-4 hover:text-white hover:underline max-lg:min-h-[44px]">{children}</Link></li>;
export default function Footer() {
  return (
    <footer className="dark relative overflow-hidden bg-ink pt-16 lg:pt-24">
      <div className="wrap relative z-10">
        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Ladson Concrete, home"><Image src="/assets/logo-dark.png" alt="Ladson Concrete" width={855} height={490} sizes="256px" className="bare h-auto w-[176px]" /></Link>
            <p className="mt-6 max-w-[27em] text-white/80">Owner-run concrete contractor based in Bryceville. Driveways, patios, slabs, commercial concrete and tractor work across Jacksonville and North Florida.</p>
            <a href={TEL} data-ev="Call" className="disp mt-7 inline-flex min-h-12 items-center text-[2.3rem]">{PHONE}</a>
            <ul className="mt-2 text-white/80">
              <li><a className="inline-flex min-h-[44px] items-center underline underline-offset-4" href={SMS_ESTIMATE} data-ev="Text">Text Gage</a></li>
              <li><a className="inline-flex min-h-[44px] items-center underline underline-offset-4" href={`mailto:${EMAIL}`} data-ev="Email">{EMAIL}</a></li>
              <li className="py-2">7790 Ford Rd, Bryceville, FL 32009</li>
              <li className="py-2">Monday to Friday, 9 AM to 5 PM</li>
            </ul>
          </div>
          <div className="sm:col-span-2 lg:col-span-4">
            <h2 className="mb-4 font-body text-[16px] font-bold leading-normal tracking-normal">Services</h2>
            <ul className="columns-2 gap-6">{services.map((s) => <L key={s.slug} href={`/${s.slug}`}>{s.short}</L>)}</ul>
          </div>
          <div className="lg:col-span-2">
            <h2 className="mb-4 font-body text-[16px] font-bold leading-normal tracking-normal">Service areas</h2>
            <ul className="max-lg:columns-2"><L href="/">Jacksonville</L>{towns.map((t) => <L key={t.slug} href={`/service-areas/${t.slug}`}>{t.name}</L>)}</ul>
          </div>
          <div className="lg:col-span-2">
            <h2 className="mb-4 font-body text-[16px] font-bold leading-normal tracking-normal">Company</h2>
            <ul className="max-lg:columns-2">
              <L href="/#work">Our Work</L><L href="/#about">About Gage</L><L href="/reviews">Reviews</L><L href="/#faq">FAQ</L><L href={PERMIT_GUIDE}>Driveway permit guide</L><L href="/privacy">Privacy</L>
              <li><a href={FACEBOOK} target="_blank" rel="noopener" className="inline-flex min-h-[34px] items-center text-white/80 underline-offset-4 hover:underline max-lg:min-h-[44px]">Facebook</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-white/15 py-6 text-[15px] text-white/75">
          <span>© 2026 Ladson Concrete</span>
          <span>Website by <a href="https://magolabs.in" target="_blank" rel="noopener" className="underline underline-offset-4">Mago Labs</a></span>
        </div>
      </div>
      <div aria-hidden className="wm disp pointer-events-none -mb-[0.2em] select-none text-center text-[35vw] leading-[0.72] tracking-[-0.03em] text-white/[0.045]" />
    </footer>
  );
}
