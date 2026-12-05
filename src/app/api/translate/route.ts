import { NextResponse } from "next/server";
import { translatePlToEn } from "@/lib/translate";

type Body = {
  text?: string;
  texts?: string[];
};

/**
 * POST { text } | { texts: string[] } → przetłumaczone EN ze słownikiem + DeepL.
 */
export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (Array.isArray(body.texts)) {
    const texts = body.texts.map((t) => String(t ?? ""));
    const results = [];
    for (const text of texts) {
      results.push(await translatePlToEn(text));
    }
    return NextResponse.json({
      texts: results.map((r) => r.text),
      meta: results.map((r) => ({
        provider: r.provider,
        cached: r.cached,
      })),
      configured: Boolean(process.env.DEEPL_AUTH_KEY?.trim()),
    });
  }

  const text = String(body.text ?? "");
  if (!text.trim()) {
    return NextResponse.json({ text: "", provider: "passthrough", cached: false });
  }

  const result = await translatePlToEn(text);
  return NextResponse.json({
    text: result.text,
    provider: result.provider,
    cached: result.cached,
    configured: Boolean(process.env.DEEPL_AUTH_KEY?.trim()),
  });
}
