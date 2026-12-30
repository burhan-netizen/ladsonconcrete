"use client";
import { X } from "lucide-react";
import type { Project } from "@/lib/data";
import { useDialog } from "@/lib/use-dialog";
import Gallery from "./Gallery";

/** Full-screen gallery with every job photo. */
export default function AllPhotos({ items, onClose }: { items: Project[]; onClose: () => void }) {
  const ref = useDialog();
  return (
    <dialog ref={ref} className="ap on-light" aria-labelledby="ap-h" onCancel={(e) => { if (e.target !== e.currentTarget) return; e.preventDefault(); onClose(); }}>
      <div className="h-full overflow-y-auto overscroll-contain">
        <div className="sticky top-0 z-10 flex items-center justify-between bg-petrol px-[var(--gut)] py-2 text-white dark">
          <h2 id="ap-h" className="text-[1.7rem]">All {items.length} photos</h2>
          <button type="button" className="-mr-3 grid size-12 place-items-center" onClick={onClose} aria-label="Close all photos"><X aria-hidden /></button>
        </div>
        <div className="px-[var(--gut)] pb-16 pt-4"><Gallery items={items} filters /></div>
      </div>
    </dialog>
  );
}
