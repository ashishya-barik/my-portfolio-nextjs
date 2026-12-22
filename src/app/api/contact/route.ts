import { NextResponse } from "next/server";
import { friendlyMailError, sendMail } from "@/lib/mailer";
import { addMessage, updateMessages } from "@/lib/messages";
import { getSmtpSettings } from "@/lib/settings";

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

  // 2) Then send the e-mail notification, using the settings from the page editor (or .env.local).
  let emailSent = false;
  let emailError = "";
  const smtp = await getSmtpSettings();
  if (!smtp) {
    emailError = "Email settings are not set up yet (open Email Settings in the page editor).";
  } else {
    try {
      await sendMail(smtp.settings, {
        subject: `New message from ${name.replace(/[\r\n]/g, " ")}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        replyTo: `"${name.replace(/["\r\n]/g, "")}" <${email}>`,
      });
      emailSent = true;
    } catch (err) {
      console.error("Contact form send failed:", err);
      emailError = friendlyMailError(err);
    }
  }
  if (saved) await updateMessages([saved.id], { emailSent, emailError }).catch(() => undefined);

  // The visitor only sees an error if the message could not be stored AND could not be e-mailed.
  if (!saved && !emailSent) {
    return NextResponse.json({ error: "Could not send your message. Please try again later." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
