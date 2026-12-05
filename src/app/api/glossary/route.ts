import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { getGlossary, saveGlossary, type GlossaryEntry } from "@/lib/glossary";

export async function GET() {
  const entries = await getGlossary();
  return NextResponse.json({
    entries,
    configured: Boolean(process.env.DEEPL_AUTH_KEY?.trim()),
  });
}

export async function PUT(request: Request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { entries?: GlossaryEntry[] };
  try {
    body = (await request.json()) as { entries?: GlossaryEntry[] };
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!Array.isArray(body.entries)) {
    return NextResponse.json({ error: "entries required" }, { status: 400 });
  }

  try {
    await saveGlossary(body.entries);
    const entries = await getGlossary();
    return NextResponse.json({ ok: true, entries });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Save failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
