import fs from "node:fs/promises";
import path from "node:path";
import { DATA_DIR } from "./content";
import type { SmtpPublic } from "./types";

// E-mail (SMTP) settings managed from the page editor. They are saved in data/settings.json.
// If nothing is saved there, the older SMTP_* values from .env.local are used instead.
const FILE = path.join(DATA_DIR, "settings.json");
export const DEFAULT_FROM_NAME = "Portfolio contact form";

export type SmtpSettings = { host: string; port: number; user: string; pass: string; to: string; fromName: string };
type Stored = { smtp?: Partial<SmtpSettings> };

async function readStored(): Promise<Stored> {
  try {
    const data = JSON.parse(await fs.readFile(FILE, "utf8"));
    return data && typeof data === "object" ? data : {};
  } catch {
    return {};
  }
}

const isComplete = (s?: Partial<SmtpSettings>): s is SmtpSettings =>
  Boolean(s && s.host && s.port && s.user && s.pass && s.to);

function fromEnv(): SmtpSettings | null {
  const e = process.env;
  if (!e.SMTP_HOST || !e.SMTP_USER || !e.SMTP_PASS || !e.CONTACT_TO) return null;
  return {
    host: e.SMTP_HOST,
    port: Number(e.SMTP_PORT || 465),
    user: e.SMTP_USER,
    pass: e.SMTP_PASS,
    to: e.CONTACT_TO,
    fromName: DEFAULT_FROM_NAME,
  };
}

/** The settings the contact form uses right now (editor settings first, then .env.local), or null if none. */
export async function getSmtpSettings(): Promise<{ settings: SmtpSettings; source: "editor" | "env" } | null> {
  const stored = (await readStored()).smtp;
  if (isComplete(stored))
    return { settings: { ...stored, fromName: stored.fromName || DEFAULT_FROM_NAME }, source: "editor" };
  const env = fromEnv();
  return env ? { settings: env, source: "env" } : null;
}

/** What the editor form shows. Never includes the password. */
export async function getSmtpPublic(): Promise<SmtpPublic> {
  const stored = (await readStored()).smtp;
  if (stored && (stored.host || stored.user)) {
    return {
      host: stored.host ?? "",
      port: stored.port ?? 465,
      user: stored.user ?? "",
      to: stored.to ?? "",
      fromName: stored.fromName ?? DEFAULT_FROM_NAME,
      hasPassword: Boolean(stored.pass),
      source: isComplete(stored) ? "editor" : "none",
    };
  }
  const env = fromEnv();
  if (env)
    return {
      host: env.host,
      port: env.port,
      user: env.user,
      to: env.to,
      fromName: env.fromName,
      hasPassword: true,
      source: "env",
    };
  return { host: "", port: 465, user: "", to: "", fromName: DEFAULT_FROM_NAME, hasPassword: false, source: "none" };
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Check what the browser sent. An empty password means "keep the one that is already saved". */
export async function resolveSmtpInput(
  input: unknown,
): Promise<{ ok: true; settings: SmtpSettings } | { ok: false; error: string }> {
  const o = input && typeof input === "object" ? (input as Record<string, unknown>) : {};
  const host = str(o.host, 200);
  if (!/^[A-Za-z0-9]([A-Za-z0-9.-]*[A-Za-z0-9])?$/.test(host))
    return { ok: false, error: "Enter a valid SMTP host, for example smtp.gmail.com" };
  const port = Number(o.port);
  if (!Number.isInteger(port) || port < 1 || port > 65535)
    return { ok: false, error: "The port must be a number between 1 and 65535 (usually 465 or 587)." };
  const user = str(o.user, 200);
  if (!user) return { ok: false, error: "Enter the username (usually your full email address)." };
  const to = str(o.to, 200);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to))
    return { ok: false, error: "Enter a valid email address to receive the notifications." };
  const fromName = str(o.fromName, 80).replace(/[\r\n"<>]/g, "") || DEFAULT_FROM_NAME;
  let pass = typeof o.pass === "string" ? o.pass.trim() : "";
  if (!pass) pass = (await readStored()).smtp?.pass || fromEnv()?.pass || "";
  if (!pass) return { ok: false, error: "Enter the SMTP password." };
  if (pass.length > 300) return { ok: false, error: "The password is too long." };
  return { ok: true, settings: { host, port, user, pass, to, fromName } };
}

export async function saveSmtp(settings: SmtpSettings) {
  const stored = await readStored();
  stored.smtp = settings;
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(stored, null, 2), { encoding: "utf8", mode: 0o600 }); // only the server user can read it
  await fs.rename(tmp, FILE);
}

/** Forget the saved settings (the contact form then falls back to .env.local, if it has SMTP values). */
export async function clearSmtp() {
  const stored = await readStored();
  delete stored.smtp;
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(stored, null, 2), { encoding: "utf8", mode: 0o600 });
  await fs.rename(tmp, FILE);
}
