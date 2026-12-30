"use client";
import { useEffect, useRef } from "react";
/** Opens a native modal dialog on mount and hands focus back to the control that opened it. */
export function useDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    const from = document.activeElement as HTMLElement | null;
    if (!d.open) d.showModal();
    window.dispatchEvent(new Event("dialog-open"));
    return () => { window.dispatchEvent(new Event("dialog-close")); d.close(); from?.focus?.({ preventScroll: true }); };
  }, []);
  return ref;
}
