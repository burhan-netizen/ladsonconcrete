/** Motion tokens shared by every GSAP scene. CSS equivalents live in app/globals.css. */
export const T = { reveal: 0.85, image: 0.95, count: 1.3, line: 0.9 } as const;
export const E = { out: "power3.out", outStrong: "power4.out", inOut: "power3.inOut" } as const;
export const DESKTOP = "(min-width: 1000px) and (prefers-reduced-motion: no-preference)";
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
