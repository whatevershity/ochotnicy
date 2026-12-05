import { createHash } from "node:crypto";
import {
  getGlossary,
  protectGlossary,
  type GlossaryEntry,
} from "@/lib/glossary";
import { sql } from "@/lib/db";

export type TranslateResult = {
  text: string;
  provider: "deepl" | "glossary-only" | "passthrough";
  cached: boolean;
};

function cacheKey(text: string, target: string): string {
  return createHash("sha256").update(`${target}\n${text}`).digest("hex");
}

async function readCache(key: string): Promise<string | null> {
  if (!process.env.DATABASE_URL?.trim()) return null;
  try {
    const rows = await sql<{ translated_text: string }>(
      `SELECT translated_text FROM translation_cache WHERE cache_key = $1 LIMIT 1`,
      [key],
    );
    return rows[0]?.translated_text ?? null;
  } catch {
    return null;
  }
}

async function writeCache(
  key: string,
  sourceText: string,
  translated: string,
  target: string,
): Promise<void> {
  if (!process.env.DATABASE_URL?.trim()) return;
  try {
    await sql(
      `INSERT INTO translation_cache (cache_key, source_lang, target_lang, source_text, translated_text)
       VALUES ($1, 'pl', $2, $3, $4)
       ON CONFLICT (cache_key) DO UPDATE SET
         translated_text = EXCLUDED.translated_text,
         updated_at = NOW()`,
      [key, target, sourceText, translated],
    );
  } catch {
    /* ignore cache write failures */
  }
}

async function deeplTranslate(
  text: string,
  authKey: string,
): Promise<string | null> {
  const endpoint = authKey.endsWith(":fx")
    ? "https://api-free.deepl.com/v2/translate"
    : "https://api.deepl.com/v2/translate";

  const body = new URLSearchParams();
  body.set("text", text);
  body.set("source_lang", "PL");
  body.set("target_lang", "EN");
  body.set("preserve_formatting", "1");

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `DeepL-Auth-Key ${authKey}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  });

  if (!res.ok) {
    console.error("deepl error", res.status, await res.text().catch(() => ""));
    return null;
  }

  const data = (await res.json()) as {
    translations?: { text?: string }[];
  };
  return data.translations?.[0]?.text ?? null;
}

/**
 * Tłumaczy PL→EN: najpierw chroni słownik, potem DeepL (jeśli jest klucz).
 * Bez klucza zwraca oryginał (UI i tak ma własne tłumaczenia).
 */
export async function translatePlToEn(
  text: string,
  glossary?: GlossaryEntry[],
): Promise<TranslateResult> {
  const trimmed = text.trim();
  if (!trimmed) {
    return { text, provider: "passthrough", cached: false };
  }

  const key = cacheKey(trimmed, "en");
  const cached = await readCache(key);
  if (cached != null) {
    return { text: cached, provider: "deepl", cached: true };
  }

  const entries = glossary ?? (await getGlossary());
  const { masked, restore } = protectGlossary(trimmed, entries);
  const authKey = process.env.DEEPL_AUTH_KEY?.trim() ?? "";

  if (!authKey) {
    // Bez API: tylko podmiana haseł ze słownika w tekście PL (częściowe).
    // Lepiej nie mieszać — zwracamy oryginał.
    return { text: trimmed, provider: "passthrough", cached: false };
  }

  const translated = await deeplTranslate(masked, authKey);
  if (!translated) {
    return { text: trimmed, provider: "passthrough", cached: false };
  }

  const finalText = restore(translated);
  await writeCache(key, trimmed, finalText, "en");
  return { text: finalText, provider: "deepl", cached: false };
}
