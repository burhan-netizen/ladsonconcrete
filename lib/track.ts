declare global { interface Window { va?: (e: "event", d: { name: string; data?: Record<string, unknown> }) => void } }
export const track = (name: string, data?: Record<string, unknown>) => window.va?.("event", { name, data });
