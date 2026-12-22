import { NextResponse } from "next/server";
import { isAuthenticated, sameOrigin } from "@/lib/auth";
import { clearSmtp, getSmtpPublic, resolveSmtpInput, saveSmtp } from "@/lib/settings";

export const runtime = "nodejs";

async function guard(req?: Request) {
  if (req && !sameOrigin(req)) return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  if (!(await isAuthenticated()))
    return NextResponse.json({ error: "Your session has expired. Please log in again." }, { status: 401 });
  return null;
}

export async function GET() {
  const denied = await guard();
  if (denied) return denied;
  return NextResponse.json(await getSmtpPublic()); // never contains the password
}

export async function PUT(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  const body = await req.json().catch(() => ({}));
  const result = await resolveSmtpInput(body);
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: 400 });
  try {
    await saveSmtp(result.settings);
  } catch (err) {
    console.error("Could not write data/settings.json", err);
    return NextResponse.json(
      { error: "Could not save. The server does not allow writing files (this happens on Vercel/serverless hosting)." },
      { status: 500 },
    );
  }
  return NextResponse.json({ ok: true, settings: await getSmtpPublic() });
}

export async function DELETE(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  try {
    await clearSmtp();
  } catch {
    return NextResponse.json({ error: "Could not remove the settings." }, { status: 500 });
  }
  return NextResponse.json({ ok: true, settings: await getSmtpPublic() });
}
