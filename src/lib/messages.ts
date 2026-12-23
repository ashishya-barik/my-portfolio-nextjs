import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { DATA_DIR } from "./content";
import type { Message, MessageStatus } from "./types";

const FILE = path.join(DATA_DIR, "messages.json");
const MAX_MESSAGES = 2000; // safety limit so the file can never grow without end (the oldest are dropped first)

// Reads and writes are queued one after another, so two visitors sending a message at the same moment can never overwrite each other.
let queue: Promise<unknown> = Promise.resolve();
function locked<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(fn, fn);
  queue = run.catch(() => undefined);
  return run;
}

async function read(): Promise<Message[]> {
  try {
    const data = JSON.parse(await fs.readFile(FILE, "utf8"));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

async function write(list: Message[]) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(list, null, 2), "utf8");
  await fs.rename(tmp, FILE);
}

export const isMessageId = (v: unknown): v is string => typeof v === "string" && /^[a-f0-9]{16}$/.test(v);

/** Newest first. */
export const listMessages = () =>
  locked(async () => (await read()).sort((a, b) => b.createdAt.localeCompare(a.createdAt)));

export const addMessage = (input: { name: string; email: string; phone?: string; message: string }) =>
  locked(async () => {
    const list = await read();
    const entry: Message = {
      id: crypto.randomBytes(8).toString("hex"),
      name: input.name,
      email: input.email,
      phone: input.phone || undefined,
      message: input.message,
      createdAt: new Date().toISOString(),
      status: "new",
      emailSent: null,
    };
    list.push(entry);
    await write(list.length > MAX_MESSAGES ? list.slice(list.length - MAX_MESSAGES) : list);
    return entry;
  });

/** Change some messages. `ids: "all"` + `only` changes every message that currently has that status. */
export const updateMessages = (
  ids: string[] | "all",
  patch: { status?: MessageStatus; emailSent?: boolean; emailError?: string },
  only?: MessageStatus,
) =>
  locked(async () => {
    const list = await read();
    let changed = 0;
    for (const m of list) {
      if (ids !== "all" && !ids.includes(m.id)) continue;
      if (only && m.status !== only) continue;
      if (patch.status) m.status = patch.status;
      if (typeof patch.emailSent === "boolean") m.emailSent = patch.emailSent;
      if (patch.emailError !== undefined) m.emailError = patch.emailError || undefined;
      changed += 1;
    }
    if (changed) await write(list);
    return changed;
  });

export const deleteMessages = (ids: string[]) =>
  locked(async () => {
    const list = await read();
    const kept = list.filter((m) => !ids.includes(m.id));
    if (kept.length !== list.length) await write(kept);
    return list.length - kept.length;
  });