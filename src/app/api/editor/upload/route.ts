import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { isAuthenticated, sameOrigin } from "@/lib/auth";
import { UPLOAD_DIR } from "@/lib/content";

export const runtime = "nodejs";

const MAX_BYTES = 10 * 1024 * 1024;

/** Work out the real image type from the file's first bytes (the file name is not trusted). */
function detectExtension(b: Buffer): string | null {
  if (b.length > 8 && b[0] === 0x89 && b.toString("latin1", 1, 4) === "PNG") return "png";
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpg";
  if (b.length > 12 && b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP") return "webp";
  if (b.length > 6 && b.toString("latin1", 0, 4) === "GIF8") return "gif";
  if (b.length > 5 && b.toString("latin1", 0, 5) === "%PDF-") return "pdf";
  const head = b.subarray(0, 1024).toString("utf8").trimStart().toLowerCase();
  if ((head.startsWith("<svg") || head.startsWith("<?xml")) && head.includes("<svg")) return "svg";
  return null;
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  if (!(await isAuthenticated()))
    return NextResponse.json({ error: "Your session has expired. Please log in again." }, { status: 401 });

  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "No file received." }, { status: 400 });
  if (file.size > MAX_BYTES) return NextResponse.json({ error: "The image is larger than 10 MB." }, { status: 413 });

  const buffer = Buffer.from(await file.arrayBuffer());
  const ext = detectExtension(buffer);
  if (!ext)
    return NextResponse.json(
      { error: "Only PNG, JPG, WebP, GIF or SVG images, or a PDF, are allowed." },
      { status: 415 },
    );

  const name = `${crypto.randomBytes(12).toString("hex")}.${ext}`;
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  await fs.writeFile(path.join(UPLOAD_DIR, name), buffer);
  return NextResponse.json({ url: `/media/${name}` });
}
