import type { Metadata } from "next";
import Link from "next/link";
import { Call } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found | Ladson Concrete", robots: { index: false } };
export default function NotFound() {
  return (
    <section className="hero dark !h-auto !max-h-none !pt-[var(--hd)]">
      <div className="wrap pb-20 pt-20 lg:pt-32">
        <h1>Nothing&apos;s been<br />poured here.</h1>
        <p className="lead mt-6 text-white/85">That page doesn&apos;t exist or has moved. Try the homepage, or call Gage.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link href="/" className="btn">Go to the Homepage</Link><Call /></div>
      </div>
    </section>
  );
}
