import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { Suspense } from "react";
import "./globals.css";
import { SITE } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EstimateHost from "@/components/EstimateHost";
import MotionRoot from "@/components/motion/MotionRoot";

const display = localFont({ src: "./fonts/barlow-800.woff2", weight: "800", variable: "--f-display", display: "swap", adjustFontFallback: false, fallback: ["Arial Narrow", "sans-serif"] });
const body = localFont({ src: "./fonts/archivo.woff2", weight: "100 900", variable: "--f-body", display: "swap" });
const mono = localFont({ src: "./fonts/plex-500.woff2", weight: "500", variable: "--f-mono", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  authors: [{ name: "Mago Labs" }],
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  manifest: "/site.webmanifest",
  icons: {
    icon: [{ url: "/favicon.png?v=2", sizes: "48x48", type: "image/png" }, { url: "/favicon-32.png?v=2", sizes: "32x32", type: "image/png" }],
    apple: "/apple-touch-icon.png?v=2",
  },
  other: { "geo.region": "US-FL", "geo.placename": "Bryceville, Florida" },
};
export const viewport: Viewport = { themeColor: "#04232b", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)}" }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[99] focus:bg-teal focus:px-5 focus:py-3 focus:font-bold focus:text-petrol">Skip to content</a>
        <Header />
        <main id="main" className="on-light">{children}</main>
        <Suspense><Footer /></Suspense>
        <EstimateHost />
        <MotionRoot />
        {process.env.VERCEL ? <Script src="/_vercel/insights/script.js" strategy="lazyOnload" /> : null}
      </body>
    </html>
  );
}
