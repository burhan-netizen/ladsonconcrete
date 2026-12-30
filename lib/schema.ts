import type { Metadata } from "next";
import { SITE } from "./site";
import type { QA } from "./data";

export const provider = { "@type": "GeneralContractor", "@id": `${SITE}/#business`, name: "Ladson Concrete", url: `${SITE}/`, telephone: "+1-904-631-5038" };
export const crumbs = (...items: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: path === "/" ? `${SITE}/` : SITE + path })),
});
export const faqPage = (faq: QA[]) => ({
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export function meta(o: { title: string; description: string; path: string; image?: string; ogTitle?: string; ogDescription?: string }): Metadata {
  const url = o.path === "/" ? `${SITE}/` : SITE + o.path;
  const image = SITE + (o.image ?? "/og.jpg");
  const title = o.ogTitle ?? o.title;
  const description = o.ogDescription ?? o.description;
  return {
    title: o.title,
    description: o.description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: "Ladson Concrete", locale: "en_US", url, title, description, images: [{ url: image }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
