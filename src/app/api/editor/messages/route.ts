import { NextResponse } from "next/server";
import { isAuthenticated, sameOrigin } from "@/lib/auth";
import { deleteMessages, isMessageId, listMessages, updateMessages } from "@/lib/messages";
import type { MessageStatus } from "@/lib/types";

export const runtime = "nodejs";

const STATUSES: MessageStatus[] = ["new", "read", "replied"];
const isStatus = (v: unknown): v is MessageStatus => typeof v === "string" && (STATUSES as string[]).includes(v);

async function guard(req?: Request) {
  if (req && !sameOrigin(req)) return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  if (!(await isAuthenticated()))
    return NextResponse.json({ error: "Your session has expired. Please log in again." }, { status: 401 });
  return null;
}

async function bodyOf(req: Request): Promise<Record<string, unknown>> {
  try {
    const b = await req.json();
    return b && typeof b === "object" ? (b as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

export async function GET() {
  const denied = await guard();
  if (denied) return denied;
  return NextResponse.json({ messages: await listMessages() });
}

// Change the status of some messages:  { ids: [...], status }   or   { all: true, only: "new", status: "read" }
export async function PATCH(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  const body = await bodyOf(req);
  if (!isStatus(body.status)) return NextResponse.json({ error: "Invalid status." }, { status: 400 });
  if (body.all === true) {
    const only = isStatus(body.only) ? body.only : undefined;
    return NextResponse.json({ ok: true, changed: await updateMessages("all", { status: body.status }, only) });
  }
  const ids = Array.isArray(body.ids) ? body.ids.filter(isMessageId) : [];
  if (!ids.length) return NextResponse.json({ error: "No messages selected." }, { status: 400 });
  return NextResponse.json({ ok: true, changed: await updateMessages(ids, { status: body.status }) });
}

// Delete messages:  { ids: [...] }
export async function DELETE(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  const body = await bodyOf(req);
  const ids = Array.isArray(body.ids) ? body.ids.filter(isMessageId) : [];
  if (!ids.length) return NextResponse.json({ error: "No messages selected." }, { status: 400 });
  return NextResponse.json({ ok: true, deleted: await deleteMessages(ids) });
}
