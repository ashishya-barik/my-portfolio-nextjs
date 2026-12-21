import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { cookies } from "next/headers";
import { SESSION_IDLE_MS, SESSION_MAX_MS } from "./sessionConfig";

const COOKIE = "pe_session";
const REVOKE_FILE = path.join(process.cwd(), "data", ".session-revoked");

export function editorConfigured() {
  return Boolean(process.env.EDITOR_USERNAME && process.env.EDITOR_PASSWORD);
}

const sha = (v: string) => crypto.createHash("sha256").update(v).digest();

/** Constant-time comparison (does not leak how many characters matched). */
function safeEqual(a: string, b: string) {
  return crypto.timingSafeEqual(sha(a), sha(b));
}

export function checkCredentials(username: string, password: string) {
  if (!editorConfigured()) return false;
  const u = safeEqual(username, process.env.EDITOR_USERNAME as string);
  const p = safeEqual(password, process.env.EDITOR_PASSWORD as string);
  return u && p;
}

// ---------------------------------------------------------------------------
// Session token:  <loginTime>.<expiresAt>.<signature>
//  - expiresAt moves forward while you keep working (idle timeout)
//  - loginTime never changes, so a session can never last longer than SESSION_MAX_HOURS
//  - the signature key comes from your credentials (or EDITOR_SESSION_SECRET), so changing the password logs everyone out
// ---------------------------------------------------------------------------
function key() {
  const base = process.env.EDITOR_SESSION_SECRET || `${process.env.EDITOR_USERNAME}:${process.env.EDITOR_PASSWORD}`;
  return sha(`page-editor:${base}`);
}
const sign = (payload: string) => crypto.createHmac("sha256", key()).update(payload).digest("base64url");

function createToken(loginTime: number) {
  const payload = `${loginTime}.${Date.now() + SESSION_IDLE_MS}`;
  return `${payload}.${sign(payload)}`;
}

function parseToken(token: string): { loginTime: number; expires: number } | null {
  const parts = token.split(".");
  if (parts.length !== 3) return null; // also rejects cookies made by older versions
  const [loginTime, expires, signature] = parts;
  const expected = sign(`${loginTime}.${expires}`);
  if (signature.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null;
  const result = { loginTime: Number(loginTime), expires: Number(expires) };
  return Number.isFinite(result.loginTime) && Number.isFinite(result.expires) ? result : null;
}

// Logging out invalidates every session that was started before it, even if someone kept a copy of the cookie.
let revokedBefore = 0;
let revokedLoaded = false;
async function getRevokedBefore() {
  if (!revokedLoaded) {
    try {
      revokedBefore = Number(await fs.readFile(REVOKE_FILE, "utf8")) || 0;
    } catch {
      /* nothing revoked yet */
    }
    revokedLoaded = true;
  }
  return revokedBefore;
}
export async function revokeAllSessions() {
  revokedBefore = Date.now();
  revokedLoaded = true;
  try {
    await fs.mkdir(path.dirname(REVOKE_FILE), { recursive: true });
    await fs.writeFile(REVOKE_FILE, String(revokedBefore), "utf8");
  } catch {
    /* read-only disk: the in-memory value still works until the server restarts */
  }
}

async function getSession() {
  if (!editorConfigured()) return null;
  const token = (await cookies()).get(COOKIE)?.value;
  const session = token ? parseToken(token) : null;
  if (!session) return null;
  const now = Date.now();
  if (session.expires <= now) return null; // idle for too long
  if (now - session.loginTime > SESSION_MAX_MS) return null; // logged in for too long
  if (session.loginTime < (await getRevokedBefore())) return null; // logged out since
  return session;
}

export async function isAuthenticated() {
  return (await getSession()) !== null;
}

// A "session cookie": no expiry date, so the browser forgets it when it is closed.
async function setSessionCookie(token: string) {
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
}

export async function startSession() {
  await setSessionCookie(createToken(Date.now()));
}

/** Called while you are working: pushes the idle timeout forward (but never past the 12-hour limit). */
export async function refreshSession() {
  const session = await getSession();
  if (!session) return false;
  await setSessionCookie(createToken(session.loginTime));
  return true;
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
  await revokeAllSessions();
}

/** Extra CSRF protection: reject requests that come from another website. */
export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
