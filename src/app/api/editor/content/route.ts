import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAuthenticated, sameOrigin } from "@/lib/auth";
import { cleanupUploads, getContent, saveContent, validateContent } from "@/lib/content";

export const runtime = "nodejs";

export async function GET() {
  if (!(await isAuthenticated())) return NextResponse.json({ error: "Not logged in." }, { status: 401 });
  return NextResponse.json(await getContent());
}

export async function PUT(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  if (!(await isAuthenticated()))
    return NextResponse.json({ error: "Your session has expired. Please log in again." }, { status: 401 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const result = validateContent(body);
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: 400 });

  try {
    await saveContent(result.content);
  } catch (err) {
    console.error("Page editor: could not write data/content.json", err);
    return NextResponse.json(
      { error: "Could not save. The server does not allow writing files (this happens on Vercel/serverless hosting)." },
      { status: 500 },
    );
  }

  await cleanupUploads(result.content);
  revalidatePath("/"); // rebuild the public page with the new content
  return NextResponse.json({ ok: true, content: result.content });
}
