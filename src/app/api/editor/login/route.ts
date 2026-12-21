import { NextResponse } from "next/server";
import { checkCredentials, editorConfigured, sameOrigin, startSession } from "@/lib/auth";

export const runtime = "nodejs";

// Simple brute-force protection: 5 wrong attempts per IP, then wait 15 minutes.
const attempts = new Map<string, { count: number; resetAt: number }>();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

/** Shown ONLY while developing (npm run dev), never on a live site: explains what does not match. */
function devHint(username: string, password: string) {
  const expectedUser = process.env.EDITOR_USERNAME ?? "";
  const expectedPass = process.env.EDITOR_PASSWORD ?? "";
  const hints: string[] = [];
  if (username !== expectedUser) {
    hints.push(
      `Username: the server expects ${expectedUser.length} characters (capital letters matter) and you typed ${username.length}.`,
    );
  }
  if (password !== expectedPass) {
    hints.push(`Password: the server expects ${expectedPass.length} characters and you typed ${password.length}.`);
    if (password.includes("\\") && !expectedPass.includes("\\")) {
      hints.push("You typed a backslash (\\). That character is only used inside .env.local - do not type it here.");
    }
    if (password.length === expectedPass.length)
      hints.push("The length matches, so one or more characters are different.");
    else
      hints.push(
        "If the expected length looks wrong, stop the server (Ctrl+C) and run npm run dev again so it re-reads .env.local.",
      );
  }
  return hints.join(" ");
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  if (!editorConfigured()) {
    return NextResponse.json(
      { error: "Editor login is not set up. Add EDITOR_USERNAME and EDITOR_PASSWORD to .env.local." },
      { status: 503 },
    );
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "local").split(",")[0].trim();
  const now = Date.now();
  const record = attempts.get(ip);
  if (record && record.resetAt > now && record.count >= MAX_ATTEMPTS) {
    return NextResponse.json({ error: "Too many attempts. Please try again in 15 minutes." }, { status: 429 });
  }

  let body: { username?: unknown; password?: unknown } = {};
  try {
    body = await req.json();
  } catch {
    /* empty body */
  }
  // trim so a stray space from copy-paste can never cause a failed login
  const username = typeof body.username === "string" ? body.username.trim() : "";
  const password = typeof body.password === "string" ? body.password.trim() : "";

  if (!checkCredentials(username, password)) {
    const fresh = record && record.resetAt > now ? record : { count: 0, resetAt: now + WINDOW_MS };
    fresh.count += 1;
    attempts.set(ip, fresh);
    await new Promise((r) => setTimeout(r, 500)); // slow down guessing
    return NextResponse.json(
      {
        error: "Wrong username or password.",
        hint: process.env.NODE_ENV !== "production" ? devHint(username, password) : undefined,
      },
      { status: 401 },
    );
  }

  attempts.delete(ip);
  await startSession();
  return NextResponse.json({ ok: true });
}