"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, X } from "lucide-react";
import { PHONE, SMS_PHOTO, TEL } from "@/lib/site";
import { track } from "@/lib/track";
import { useDialog } from "@/lib/use-dialog";
import type { Preset } from "./EstimateHost";

const W = "/assets/work/";
const TYPES = [
  ["Driveway", W + "curb-apron-driveway.webp"], ["Patio", W + "townhome-patio-slab.webp"], ["Walkway", W + "garage-walkway.webp"], ["Slab", W + "yard-slab-extension.webp"],
  ["Steps", "/assets/steps-callahan.webp"], ["Commercial", W + "raised-commercial-slab.webp"], ["Tractor work", W + "tractor-truck-trailer.webp"], ["Something else", W + "broom-finish-driveway.webp"],
] as const;
const SIZES = ["Not sure yet", "Under 300 sq ft", "300 to 1,000 sq ft", "1,000 to 4,000 sq ft", "Over 4,000 sq ft"];
const KEY = "ladson-estimate";
const EMPTY = { type: "", other: "", kind: "", size: SIZES[0], len: "", wid: "", town: "", msg: "", name: "", phone: "", email: "", prefer: "Call", company: "" };
type Form = typeof EMPTY;
type Shot = { name: string; data: string };

const saved = (): Partial<Form> => { try { return JSON.parse(sessionStorage.getItem(KEY) ?? "{}"); } catch { return {}; } };
const shrink = (file: File) => new Promise<string>((res, rej) => {
  const url = URL.createObjectURL(file);
  const im = new window.Image();
  im.onload = () => {
    const k = Math.min(1, 1500 / Math.max(im.width, im.height));
    const c = document.createElement("canvas");
    c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
    c.getContext("2d")!.drawImage(im, 0, 0, c.width, c.height);
    URL.revokeObjectURL(url);
    res(c.toDataURL("image/jpeg", 0.74));
  };
  im.onerror = rej;
  im.src = url;
});

export default function EstimateBuilder({ preset, onClose }: { preset: Preset; onClose: () => void }) {
  const ref = useDialog();
  const body = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLHeadingElement>(null);
  const [f, setF] = useState<Form>(() => ({ ...EMPTY, ...saved(), ...(preset.type ? { type: preset.type } : {}), ...(preset.size ? { size: preset.size } : {}) }));
  const [step, setStep] = useState(preset.type ? 2 : 1);
  const [shots, setShots] = useState<Shot[]>([]);
  const [shotErr, setShotErr] = useState("");
  const [err, setErr] = useState<Partial<Record<keyof Form, string>>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "test" | "failed">("idle");
  const moved = useRef(false);

  useEffect(() => { try { sessionStorage.setItem(KEY, JSON.stringify(f)); } catch { /* private mode */ } }, [f]);
  useEffect(() => { if (!moved.current) { moved.current = true; return; } body.current?.scrollTo(0, 0); head.current?.focus({ preventScroll: true }); }, [step, state]);

  const set = (k: keyof Form, v: string) => { setF((o) => ({ ...o, [k]: v })); setErr((e) => ({ ...e, [k]: undefined })); };
  const area = Math.round(parseFloat(f.len) * parseFloat(f.wid)) || 0;
  const sizeText = area ? `About ${area.toLocaleString("en-US")} sq ft (${f.len} x ${f.wid} ft)` : f.size;
  const typeText = f.type === "Something else" ? `Other${f.other.trim() ? `: ${f.other.trim()}` : ""}` : f.type;
  const close = () => { const d = ref.current; if (!d || d.classList.contains("closing")) return; d.classList.add("closing"); setTimeout(onClose, 230); };

  async function addPhotos(list: FileList | null) {
    setShotErr("");
    const next = [...shots];
    for (const file of Array.from(list ?? [])) {
      if (next.length >= 5) { setShotErr("Five photos is the limit. You can text Gage the rest."); break; }
      try { next.push({ name: file.name, data: await shrink(file) }); } catch { setShotErr("We couldn't read one of those files. Try a JPG or PNG."); }
    }
    setShots(next);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const bad: typeof err = {};
    if (!f.name.trim()) bad.name = "Add your first name so Gage knows who to ask for.";
    if (f.phone.replace(/\D/g, "").length < 10) bad.phone = "Enter a 10-digit phone number, area code first.";
    if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) bad.email = "That email doesn't look right. Fix it or leave it blank.";
    if (f.prefer === "Email" && !f.email.trim()) bad.email = "Add your email, or pick call or text.";
    setErr(bad);
    const first = Object.keys(bad)[0];
    if (first) { document.getElementById(`eb-${first}`)?.focus(); return; }
    setState("sending");
    try {
      const r = await fetch("/api/lead", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: `Estimate builder: ${preset.source}`, type: typeText, kind: f.kind, size: sizeText, name: f.name, phone: f.phone, town: f.town, email: f.email.trim(), prefer: f.prefer, msg: f.msg, company: f.company, photos: shots }),
      });
      const out = await r.json().catch(() => null);
      if (!r.ok || !out?.ok) throw new Error("not sent");
      if (out.test) { setState("test"); return; }
      track("Lead", { form: preset.source, type: f.type, photos: shots.length });
      try { sessionStorage.removeItem(KEY); } catch { /* private mode */ }
      setState("sent");
    } catch { setState("failed"); }
  }

  const done = state === "sent" || state === "test";
  const title = state === "sent" ? `Thanks, ${f.name.trim()}. Gage has your request.` : state === "test" ? "Test complete. Nothing was sent." : ["What are we building?", "Tell us a little about the job.", "How can Gage reach you?"][step - 1];

  return (
    <dialog ref={ref} className="eb on-light" aria-labelledby="eb-h" onCancel={(e) => { e.preventDefault(); close(); }} onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="flex h-full flex-col">
        <div className="dark flex items-center justify-between bg-petrol px-5 py-2 sm:px-9">
          {step > 1 && !done ? <button type="button" className="-ml-2 flex min-h-12 items-center gap-2 px-2 font-semibold" onClick={() => { setState("idle"); setStep(step - 1); }}><ArrowLeft size={18} aria-hidden />Back</button> : <span className="font-semibold">Free estimate</span>}
          <button type="button" className="-mr-3 grid size-12 place-items-center" onClick={close} aria-label="Close estimate form"><X aria-hidden /></button>
        </div>
        <div className="h-1 bg-conc" role="progressbar" aria-label="Progress" aria-valuemin={1} aria-valuemax={3} aria-valuenow={done ? 3 : step}><div className="h-full origin-left bg-teal transition-transform duration-500" style={{ transform: `scaleX(${done ? 1 : step / 3})` }} /></div>
        <div ref={body} className="flex-1 overflow-y-auto overscroll-contain px-5 py-7 sm:px-9 sm:py-10">
          {!done ? <p className="mb-2 text-[15px] text-mute">Step {step} of 3</p> : null}
          <h2 id="eb-h" ref={head} tabIndex={-1} className="h-md mb-7 outline-none">{title}</h2>

          {done ? (
            <div className="step-in">
              {state === "sent" ? (
                <>
                  <p className="lead">He&apos;ll be in touch at {f.phone}. If you have photos of the area, text them over. They help him plan the visit.</p>
                  <div className="mt-7 flex flex-wrap gap-3"><a className="btn" href={SMS_PHOTO}>Text Photos to Gage</a><button type="button" className="btn btn-line" onClick={close}>Back to the site</button></div>
                </>
              ) : (
                <>
                  <p className="lead">The form works and your answers passed every check. This is a preview site, so no email went to Gage.</p>
                  <button type="button" className="btn mt-7" onClick={close}>Back to the site</button>
                </>
              )}
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" value={f.company} onChange={(e) => set("company", e.target.value)} />
              {step === 1 ? (
                <div className="step-in grid grid-cols-2 gap-1.5">
                  {TYPES.map(([t, src]) => (
                    <button key={t} type="button" className="pick" aria-pressed={f.type === t} onClick={() => { set("type", t); setStep(2); }}>
                      <Image src={src} alt="" fill sizes="(min-width:720px) 330px, 50vw" quality={60} className="object-cover" />
                      <b>{t}</b>
                    </button>
                  ))}
                </div>
              ) : null}

              {step === 2 ? (
                <div className="step-in space-y-7">
                  {f.type === "Something else" ? <label className="fld"><span>What do you need?</span><input className="inp" maxLength={60} value={f.other} onChange={(e) => set("other", e.target.value)} /></label> : null}
                  <fieldset>
                    <legend className="fl">Is this new or replacing something?</legend>
                    <div className="grid grid-cols-3 gap-2">{["New", "Replacement", "Not sure"].map((o) => <label key={o} className="opt"><input type="radio" name="kind" checked={f.kind === o} onChange={() => set("kind", o)} />{o}</label>)}</div>
                  </fieldset>
                  <label className="fld"><span>Rough size</span>
                    <select className="inp" value={f.size} onChange={(e) => set("size", e.target.value)} disabled={!!area}>{SIZES.map((o) => <option key={o}>{o}</option>)}</select>
                  </label>
                  <fieldset>
                    <legend className="fl">Know the measurements? <span className="font-normal text-mute">Optional</span></legend>
                    <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3">
                      <label className="text-[15px]">Length, ft<input className="inp mt-1" type="text" inputMode="decimal" maxLength={6} value={f.len} onChange={(e) => set("len", e.target.value.replace(/[^\d.]/g, ""))} /></label>
                      <span className="pb-4" aria-hidden>x</span>
                      <label className="text-[15px]">Width, ft<input className="inp mt-1" type="text" inputMode="decimal" maxLength={6} value={f.wid} onChange={(e) => set("wid", e.target.value.replace(/[^\d.]/g, ""))} /></label>
                    </div>
                    <p className="mt-2 min-h-[1.6em] font-semibold text-teal-ink" aria-live="polite">{area ? `About ${area.toLocaleString("en-US")} square feet` : ""}</p>
                  </fieldset>
                  <label className="fld"><span>Town or ZIP code</span><input className="inp" autoComplete="postal-code" maxLength={80} value={f.town} onChange={(e) => set("town", e.target.value)} placeholder="Callahan or 32218" /></label>
                  <label className="fld"><span>Anything else Gage should know?</span><textarea className="inp" rows={3} maxLength={2000} value={f.msg} onChange={(e) => set("msg", e.target.value)} placeholder="Old driveway needs to come out first" /></label>
                  <div>
                    <label className="btn btn-line cursor-pointer focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-teal-ink">Add photos<input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => { void addPhotos(e.target.files); e.target.value = ""; }} /></label>
                    <p className="mt-2 text-[15px] text-mute">Optional. Up to five.</p>
                    {shotErr ? <p className="err" role="alert">{shotErr}</p> : null}
                    {shots.length ? <ul className="mt-3 flex flex-wrap gap-2">{shots.map((s, i) => (
                      <li key={i} className="relative size-20"><Image src={s.data} alt={`Your photo ${i + 1}`} width={80} height={80} unoptimized className="size-20 object-cover" /><button type="button" aria-label={`Remove photo ${i + 1}`} className="absolute -right-1 -top-1 grid size-8 place-items-center bg-petrol text-white" onClick={() => setShots(shots.filter((_, n) => n !== i))}><X size={15} aria-hidden /></button></li>
                    ))}</ul> : null}
                  </div>
                  <button type="button" className="btn w-full" onClick={() => setStep(3)}>Continue</button>
                </div>
              ) : null}

              {step === 3 ? (
                <div className="step-in space-y-6">
                  <div><label className="fld" htmlFor="eb-name"><span>First name</span></label><input id="eb-name" className="inp" autoComplete="given-name" maxLength={80} value={f.name} aria-invalid={!!err.name} aria-describedby={err.name ? "ee-name" : undefined} onChange={(e) => set("name", e.target.value)} />{err.name ? <p id="ee-name" className="err">{err.name}</p> : null}</div>
                  <div><label className="fld" htmlFor="eb-phone"><span>Phone number</span></label><input id="eb-phone" className="inp" type="tel" autoComplete="tel" maxLength={30} value={f.phone} aria-invalid={!!err.phone} aria-describedby={err.phone ? "ee-phone" : undefined} onChange={(e) => set("phone", e.target.value)} />{err.phone ? <p id="ee-phone" className="err">{err.phone}</p> : null}</div>
                  <div><label className="fld" htmlFor="eb-email"><span>Email <span className="font-normal text-mute">Optional</span></span></label><input id="eb-email" className="inp" type="email" autoComplete="email" maxLength={120} value={f.email} aria-invalid={!!err.email} aria-describedby={err.email ? "ee-email" : undefined} onChange={(e) => set("email", e.target.value)} />{err.email ? <p id="ee-email" className="err">{err.email}</p> : null}</div>
                  <fieldset><legend className="fl">Best way to reach you</legend><div className="grid grid-cols-3 gap-2">{["Call", "Text", "Email"].map((o) => <label key={o} className="opt"><input type="radio" name="prefer" checked={f.prefer === o} onChange={() => set("prefer", o)} />{o}</label>)}</div></fieldset>
                  <dl className="border-y border-[var(--line)] py-4 text-[16px]">
                    {([["Project", typeText], ["Job", f.kind], ["Size", sizeText], ["Where", f.town], ["Photos", shots.length ? `${shots.length} attached` : ""]] as const).filter((r) => r[1]).map(([k, v]) => <div key={k} className="grid grid-cols-[92px_1fr] py-1"><dt className="text-mute">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
                    <button type="button" className="tlink" onClick={() => setStep(2)}>Change details</button>
                  </dl>
                  {state === "failed" ? <p className="err border-l-4 border-[#a11d16] pl-4" role="alert">Your request didn&apos;t go through. Try again, or call Gage at <a href={TEL} className="underline">{PHONE}</a>. Your answers are still here.</p> : null}
                  <button type="submit" className="btn w-full" disabled={state === "sending"}>{state === "sending" ? "Sending..." : "Request My Free Estimate"}</button>
                  <p className="text-[14.5px] leading-snug text-mute">By sending this, you agree that Ladson Concrete can call, text or email you about this estimate. Your details aren&apos;t sold. <Link href="/privacy" className="underline" onClick={onClose}>Privacy</Link></p>
                </div>
              ) : null}
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
