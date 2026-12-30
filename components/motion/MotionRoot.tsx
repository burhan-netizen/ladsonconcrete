"use client";
import { lazy, Suspense, useEffect, useState } from "react";
const Scenes = lazy(() => import("./Scenes"));

/** Loads the scroll motion at the first sign of use, or a few seconds after load. The page is complete without it. */
export default function MotionRoot() {
  const [go, setGo] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id: ReturnType<typeof setTimeout> | undefined;
    const evs = ["scroll", "pointermove", "touchstart", "keydown"] as const;
    const go = () => { clear(); setGo(true); };
    const clear = () => { clearTimeout(id); evs.forEach((e) => window.removeEventListener(e, go)); };
    const start = () => { id = setTimeout(go, 5000); };
    evs.forEach((e) => window.addEventListener(e, go, { passive: true, once: true }));
    if (document.readyState === "complete") start(); else window.addEventListener("load", start, { once: true });
    return () => { clear(); window.removeEventListener("load", start); };
  }, []);
  return go ? <Suspense fallback={null}><Scenes /></Suspense> : null;
}
