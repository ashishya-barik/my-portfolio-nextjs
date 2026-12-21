import { NextResponse } from "next/server";
import { refreshSession, sameOrigin } from "@/lib/auth";

export const runtime = "nodejs";

// The editor calls this every few minutes while you are working, so you are not logged out in the middle of editing.
export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  if (!(await refreshSession())) return NextResponse.json({ error: "Session expired." }, { status: 401 });
  return NextResponse.json({ ok: true });
}
