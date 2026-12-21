import fs from "node:fs/promises";
import path from "node:path";
import { UPLOAD_DIR } from "@/lib/content";

export const runtime = "nodejs";

const TYPES: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
  svg: "image/svg+xml",
  pdf: "application/pdf",
};

// Serves the images uploaded through the page editor (public folders can't pick up files added after the build).
export async function GET(_req: Request, ctx: { params: Promise<{ name: string }> }) {
  const { name } = await ctx.params;
  const match = /^[a-f0-9]{24}\.(png|jpg|webp|gif|svg|pdf)$/.exec(name);
  if (!match) return new Response("Not found", { status: 404 });
  try {
    const data = await fs.readFile(path.join(UPLOAD_DIR, name));
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": TYPES[match[1]],
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
        // an SVG opened directly can never run scripts (PDFs need the browser's PDF viewer, so they skip this)
        ...(match[1] === "pdf"
          ? { "Content-Disposition": 'inline; filename="CV.pdf"' }
          : { "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox" }),
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
