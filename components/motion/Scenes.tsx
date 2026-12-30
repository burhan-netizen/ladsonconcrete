"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { DESKTOP, E, MOTION_OK, T } from "./tokens";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Page-wide scroll motion, driven by data attributes in the markup:
 * .ln headline lines, data-mask photo reveals, data-par parallax, data-count numbers, data-draw lines, data-aperture.
 * Anything already on screen when this loads is left alone, so nothing visible ever blinks out.
 */
export default function Scenes() {
  const path = usePathname();

  useGSAP(() => {
    const mm = gsap.matchMedia();
    const all = (q: string) => gsap.utils.toArray<HTMLElement>(q, document);
    const below = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.92;

    mm.add(MOTION_OK, () => {
      all("main h2").forEach((h) => {
        const lines = h.querySelectorAll(".ln > span");
        if (!lines.length || !below(h)) return;
        gsap.from(lines, { yPercent: 104, duration: T.reveal, ease: E.outStrong, stagger: 0.09, scrollTrigger: { trigger: h, start: "top 86%", once: true } });
      });
      all("[data-mask]").forEach((el) => {
        if (!below(el)) return;
        const from = { up: "inset(100% 0 0 0)", left: "inset(0 0 0 100%)", right: "inset(0 100% 0 0)" }[el.dataset.mask as "up"] ?? "inset(100% 0 0 0)";
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 80%", once: true } });
        tl.fromTo(el, { clipPath: from }, { clipPath: "inset(0% 0 0 0%)", duration: T.image, ease: E.inOut, clearProps: "clipPath" });
        const img = el.querySelector("img");
        if (img && !el.dataset.par) tl.from(img, { scale: 1.07, duration: 1.2, ease: E.out, clearProps: "transform" }, 0.1);
      });
      all("[data-draw]").filter(below).forEach((el) => {
        gsap.from(el, { scaleX: 0, transformOrigin: "left", duration: T.line, ease: E.inOut, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      });
      all("[data-count]").filter(below).forEach((el) => {
        const end = Number(el.dataset.count);
        const o = { v: 0 };
        const show = () => { el.textContent = Math.round(o.v).toLocaleString("en-US"); };
        gsap.to(o, { v: end, duration: T.count, ease: E.out, onUpdate: show, onComplete: () => { el.textContent = end.toLocaleString("en-US"); }, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      });
    });

    mm.add(DESKTOP, () => {
      all("[data-par] img").forEach((img) => {
        gsap.fromTo(img, { yPercent: -5, scale: 1.12 }, { yPercent: 5, scale: 1.12, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });
      all("[data-aperture]").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(24% 34% 24% 34%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: el, start: "top 92%", end: "top 22%", scrub: 0.4 } });
      });
    });
    ScrollTrigger.refresh();
    return () => mm.revert();
  }, { dependencies: [path], revertOnUpdate: true });

  // Smooth scrolling for mouse and trackpad only. Phones and tablets keep their native scroll.
  useEffect(() => {
    if (!window.matchMedia("(min-width: 1000px) and (hover: hover) and (pointer: fine)").matches) return;
    let stop = () => {};
    let gone = false;
    void import("lenis").then(({ default: Lenis }) => {
      if (gone) return;
      const lenis = new Lenis({ lerp: 0.14 });
      const tick = (t: number) => lenis.raf(t * 1000);
      const off = () => lenis.stop();
      const on = () => lenis.start();
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      window.addEventListener("dialog-open", off);
      window.addEventListener("dialog-close", on);
      stop = () => { gsap.ticker.remove(tick); window.removeEventListener("dialog-open", off); window.removeEventListener("dialog-close", on); lenis.destroy(); };
    });
    return () => { gone = true; stop(); };
  }, []);
  return null;
}
