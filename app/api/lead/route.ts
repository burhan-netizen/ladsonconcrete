import { autoReply, clip, esc, type Lead } from "@/lib/lead-email";

export const runtime = "nodejs";
export const maxDuration = 20;

const json = (body: object, status = 200) => Response.json(body, { status });

// Light per-instance limit. The honeypot catches most bots, this slows down the rest.
const hits = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  if (hits.size > 500) hits.clear();
  hits.set(ip, recent);
  return recent.length > 6;
}

// Preview addresses never send, even if Vercel's environment name isn't available.
const testMode = (req: Request) =>
  process.env.LEAD_TEST_MODE === "1" ||
  ((process.env.VERCEL_ENV === "preview" || (req.headers.get("host") ?? "").endsWith(".vercel.app")) && process.env.LEAD_SEND_FROM_PREVIEW !== "1");

async function send(body: object) {
  return fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

export async function POST(req: Request) {
  let d: Lead;
  try {
    d = await req.json();
  } catch {
    return json({ ok: false, error: "Bad request" }, 400);
  }
  if (!d || typeof d !== "object") return json({ ok: false, error: "Bad request" }, 400);

  // Spam trap: real visitors never fill the hidden "company" field.
  if (d.company) return json({ ok: true });

  const name = clip(d.name, 80);
  const phone = clip(d.phone, 30);
  if (!name || phone.replace(/\D/g, "").length < 10) return json({ ok: false, error: "Name and phone required" }, 400);

  const ip = (req.headers.get("x-forwarded-for") ?? "local").split(",")[0].trim();
  if (tooMany(ip)) return json({ ok: false, error: "Too many requests" }, 429);

  const rows = [
    ['Project', clip(d.type, 80)],
    ['Job', clip(d.kind, 60)],
    ['Rough size', clip(d.size, 90)],
    ['Where', clip(d.town, 80)],
    ['When', clip(d.when, 60)],
    ['Email', clip(d.email, 120)],
    ['Best way to reach them', clip(d.prefer, 30)],
    ['Details', clip(d.msg, 2000)],
  ].filter((r) => r[1]);

  const photos = Array.isArray(d.photos) ? d.photos.slice(0, 5) : [];
  const attachments = photos
    .map((p, i) => {
      const m = /^data:image\/(jpeg|png|webp);base64,(.+)$/.exec(String(p && p.data));
      if (!m) return null;
      return { filename: `job-photo-${i + 1}.${m[1] === 'jpeg' ? 'jpg' : m[1]}`, content: m[2] };
    })
    .filter((x): x is { filename: string; content: string } => x !== null);

  const tel = '+1' + phone.replace(/\D/g, '').slice(-10);
  const html = `
  <div style="font-family:Arial,sans-serif;font-size:16px;color:#111;max-width:560px">
    <h2 style="margin:0 0 6px">New estimate request</h2>
    <p style="margin:0 0 18px;color:#555">From the ${esc(clip(d.source, 40) || 'website')} on your website</p>
    <p style="font-size:20px;margin:0 0 4px"><b>${esc(name)}</b></p>
    <p style="margin:0 0 18px"><a href="tel:${tel}" style="font-size:20px;color:#0a7f91"><b>${esc(phone)}</b></a> &nbsp; <a href="sms:${tel}" style="color:#0a7f91">Text back</a></p>
    <table style="border-collapse:collapse;width:100%">
      ${rows.map((r) => `<tr><td style="padding:8px 10px 8px 0;color:#666;vertical-align:top;white-space:nowrap">${r[0]}</td><td style="padding:8px 0;border-bottom:1px solid #eee">${esc(r[1]).replace(/\n/g, '<br>')}</td></tr>`).join('')}
    </table>
    ${attachments.length ? `<p style="margin-top:18px"><b>${attachments.length} photo${attachments.length > 1 ? 's' : ''} attached.</b></p>` : ''}
  </div>`;

  const to = (process.env.LEAD_TO || 'ladsonconcrete@gmail.com').split(',').map((s) => s.trim()).filter(Boolean);
  const body: Record<string, unknown> = {
    from: process.env.LEAD_FROM,
    to,
    subject: `New estimate request: ${clip(d.type, 40) || 'Concrete'}${d.town ? ', ' + clip(d.town, 40) : ''} (${name})`,
    html,
    attachments,
  };
  const email = clip(d.email, 120);
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) body.reply_to = email;

  if (testMode(req)) return json({ ok: true, test: true });
  if (!process.env.RESEND_API_KEY || !process.env.LEAD_FROM) {
    console.error("Lead email is not configured");
    return json({ ok: false }, 503);
  }

  try {
    const r = await send(body);
    if (!r.ok) {
      console.error("Resend error", r.status, await r.text());
      return json({ ok: false }, 502);
    }
    // Reply to the customer when they left an email. A failure here never blocks the lead, Gage already has it.
    if (body.reply_to) {
      try {
        const ar = await send(autoReply({ name, email, d, photoCount: attachments.length }));
        if (!ar.ok) console.error("Auto-reply error", ar.status, await ar.text());
      } catch (e) {
        console.error("Auto-reply failed", e);
      }
    }
    return json({ ok: true });
  } catch (e) {
    console.error(e);
    return json({ ok: false }, 500);
  }
}
