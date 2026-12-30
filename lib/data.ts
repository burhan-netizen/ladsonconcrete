import projectsJson from "@/data/projects.json";
import servicesJson from "@/data/services.json";
import townsJson from "@/data/towns.json";
import guidesJson from "@/data/guides.json";
import reviewsJson from "@/data/reviews.json";

export type Photo = { src: string; alt: string };
export type Pair = { t: string; d: string };
export type QA = { q: string; a: string };
export type Project = {
  id: string; title: string; category: string; categories: string[]; location: string | null;
  src: string; hires?: string; width: number; height: number; alt: string;
  service: string; estimateType: string; featured: boolean;
};
export type Service = (typeof servicesJson)[number];
export type Town = (typeof townsJson)[number];
export type Guide = (typeof guidesJson)[number];
export type Review = { name: string; text: string; job: string | null; groups: string[] };

export const projects = projectsJson as Project[];
export const services = servicesJson as Service[];
export const towns = townsJson as Town[];
export const guides = guidesJson as Guide[];
export const reviews = reviewsJson as Review[];

export const service = (slug: string) => services.find((s) => s.slug === slug)!;
export const town = (slug: string) => towns.find((t) => t.slug === slug)!;
export const review = (name: string) => reviews.find((r) => r.name === name)!;
export const project = (id: string) => projects.find((p) => p.id === id)!;
export const REVIEW_COUNT = reviews.length;
export const PHOTO_COUNT = projects.length;

/** Turns a photo path used in the page content into a full project record for the gallery. */
export function toProject(p: Photo, fallbackService: string, estimateType: string): Project {
  const found = projects.find((x) => x.src === p.src || x.hires === p.src);
  if (found) return { ...found, title: p.alt };
  return { id: p.src, title: p.alt, category: "", categories: [], location: null, src: p.src, width: 1050, height: 1400, alt: p.alt, service: fallbackService, estimateType, featured: false };
}

/** Which estimate builder choice each service page opens with. */
export const ESTIMATE_FOR: Record<string, string> = {
  "concrete-driveways": "Driveway", "driveway-extensions": "Driveway", "concrete-patios": "Patio",
  "stamped-concrete": "Patio", "pool-decks": "Patio", "sidewalks-walkways": "Walkway", "concrete-steps": "Steps",
  "concrete-slabs": "Slab", "pole-barn-shop-slabs": "Slab", "rv-parking-pads": "Slab",
  "commercial-concrete": "Commercial", "tractor-work": "Tractor work", "concrete-repair": "Something else",
};
export const SERVICE_GROUPS = [
  { title: "Around the house", slugs: ["concrete-driveways", "driveway-extensions", "concrete-patios", "stamped-concrete", "pool-decks", "sidewalks-walkways", "concrete-steps", "concrete-repair"] },
  { title: "Shops, land and business", slugs: ["concrete-slabs", "pole-barn-shop-slabs", "rv-parking-pads", "commercial-concrete", "tractor-work"] },
];
