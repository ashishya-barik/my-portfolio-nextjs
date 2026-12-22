import { NextResponse } from "next/server";
import { isAuthenticated, sameOrigin } from "@/lib/auth";
import { friendlyMailError, sendMail } from "@/lib/mailer";
import { resolveSmtpInput } from "@/lib/settings";

export const runtime = "nodejs";

// A few tests per minute are plenty; this also protects your mail account from being locked for too many attempts.
const recent: number[] = [];

// Sends a test email using the values currently in the form (saved or not), so you can check them before saving.
export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  if (!(await isAuthenticated()))
    return NextResponse.json({ error: "Your session has expired. Please log in again." }, { status: 401 });

  const now = Date.now();
  while (recent.length && now - recent[0] > 60_000) recent.shift();
  if (recent.length >= 5) return NextResponse.json({ error: "Too many tests. Please wait a minute." }, { status: 429 });
  recent.push(now);

  const result = await resolveSmtpInput(await req.json().catch(() => ({})));
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: 400 });
  try {
    await sendMail(result.settings, {
      subject: "Test email from your portfolio",
      text: "This is a test email sent from the Page Editor.\n\nIf you can read this, your email settings work and contact-form messages will reach you.",
    });
    return NextResponse.json({ ok: true, to: result.settings.to });
  } catch (err) {
    return NextResponse.json({ error: friendlyMailError(err) }, { status: 502 });
  }
}
