import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { addMessage, updateMessages } from "@/lib/messages";

export const runtime = "nodejs";

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Spam protection: at most 5 messages per visitor (IP address) every 10 minutes.
const recent = new Map<string, number[]>();
const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;
function tooMany(ip: string) {
  const now = Date.now();
  if (recent.size > 5000) recent.clear();
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  const blocked = times.length >= LIMIT;
  if (!blocked) times.push(now);
  recent.set(ip, times);
  return blocked;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // honeypot: bots fill hidden fields
  if (clean(body.website, 100)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const message = clean(body.message, 5000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please fill in your name, a valid e-mail and a message." }, { status: 400 });
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "local").split(",")[0].trim();
  if (tooMany(ip)) {
    return NextResponse.json(
      { error: "You have sent several messages already. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  // 1) Save it first, so the message is never lost, even if the e-mail below fails.
  const saved = await addMessage({ name, email, message }).catch((err) => {
    console.error("Contact form: could not save the message to data/messages.json", err);
    return null;
  });

  // 2) Then send the e-mail notification.
  let emailSent = false;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO) {
    console.error("Contact form: SMTP_* / CONTACT_TO environment variables are not set (no e-mail was sent).");
  } else {
    try {
      const port = Number(SMTP_PORT || 465);
      const transporter = nodemailer.createTransport({
        host: SMTP_HOST,
        port,
        secure: port === 465,
        auth: { user: SMTP_USER, pass: SMTP_PASS },
      });
      await transporter.sendMail({
        from: `"Portfolio contact form" <${SMTP_USER}>`,
        to: CONTACT_TO,
        replyTo: `"${name.replace(/["\r\n]/g, "")}" <${email}>`,
        subject: `New message from ${name.replace(/[\r\n]/g, " ")}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      });
      emailSent = true;
    } catch (err) {
      console.error("Contact form send failed:", err);
    }
  }
  if (saved) await updateMessages([saved.id], { emailSent }).catch(() => undefined);

  // The visitor only sees an error if the message could not be stored AND could not be e-mailed.
  if (!saved && !emailSent) {
    return NextResponse.json({ error: "Could not send your message. Please try again later." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
