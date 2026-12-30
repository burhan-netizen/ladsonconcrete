import type { Metadata } from "next";
import { meta } from "@/lib/schema";
import { EMAIL, PHONE, TEL } from "@/lib/site";

export const metadata: Metadata = { ...meta({ title: "Privacy | Ladson Concrete", description: "What Ladson Concrete does with the details you send through this website.", path: "/privacy" }), robots: { index: false, follow: true } };

export default function Privacy() {
  return (
    <>
      <section className="hero dark !h-auto !max-h-none !min-h-0 !pt-[var(--hd)]"><div className="wrap pb-14 pt-16 lg:pt-28"><h1>Privacy</h1></div></section>
      <section className="sec bg-paper"><div className="wrap"><div className="gbody">
        <h2>What you send us</h2>
        <p>When you ask for an estimate, the form sends your name, phone number, project details and anything else you add, such as an email address or photos, to Ladson Concrete by email. We use it to contact you about the job. If you leave an email address, you get one automatic reply confirming your request.</p>
        <h2>Who handles it</h2>
        <p>The website is hosted by Vercel, and form emails are delivered through Resend. We don&apos;t sell your details.</p>
        <h2>Website statistics</h2>
        <p>We count page visits and button taps with Vercel Web Analytics, so we know which pages help people. It doesn&apos;t use cookies.</p>
        <p>While you fill in the estimate form, your answers are kept in your own browser so you don&apos;t lose them. They clear when you send the form or close the tab.</p>
        <h2>Ask us</h2>
        <p>To see or delete what you&apos;ve sent, email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or call <a href={TEL}>{PHONE}</a>.</p>
      </div></div></section>
    </>
  );
}
