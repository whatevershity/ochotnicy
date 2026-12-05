import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { sql } from "@/lib/db";

export type GlossaryEntry = { source: string; target: string };

const GLOSSARY_PATH = path.join(process.cwd(), "content", "glossary.json");

async function readFileGlossary(): Promise<GlossaryEntry[]> {
  try {
    const raw = await readFile(GLOSSARY_PATH, "utf8");
    const parsed = JSON.parse(raw) as GlossaryEntry[];
    return Array.isArray(parsed)
      ? parsed.filter((e) => e?.source?.trim() && e?.target?.trim())
      : [];
  } catch {
    return [];
  }
}

async function readDbGlossary(): Promise<GlossaryEntry[] | null> {
  if (!process.env.DATABASE_URL?.trim()) return null;
  try {
    const rows = await sql<{ source: string; target: string }>(
      `SELECT source, target FROM glossary ORDER BY source ASC`,
    );
    return rows.map((r) => ({ source: r.source, target: r.target }));
  } catch {
    return null;
  }
}

/** Słownik wyjątków PL→EN (baza jeśli jest, inaczej plik). */
export async function getGlossary(): Promise<GlossaryEntry[]> {
  const fromDb = await readDbGlossary();
  if (fromDb && fromDb.length > 0) return fromDb;
  return readFileGlossary();
}

export async function saveGlossary(entries: GlossaryEntry[]): Promise<void> {
  const clean = entries
    .map((e) => ({
      source: e.source.trim(),
      target: e.target.trim(),
    }))
    .filter((e) => e.source && e.target);

  if (process.env.DATABASE_URL?.trim()) {
    await sql(`DELETE FROM glossary`);
    for (const e of clean) {
      await sql(
        `INSERT INTO glossary (source, target) VALUES ($1, $2)
         ON CONFLICT (source) DO UPDATE SET target = EXCLUDED.target, updated_at = NOW()`,
        [e.source, e.target],
      );
    }
  }

  // Lokalnie / bez bazy: zapis do pliku (na Vercel read-only — baza jest źródłem prawdy).
  try {
    await writeFile(GLOSSARY_PATH, `${JSON.stringify(clean, null, 2)}\n`, "utf8");
  } catch {
    if (!process.env.DATABASE_URL?.trim()) {
      throw new Error("Nie udało się zapisać słownika (brak DATABASE_URL i zapis pliku).");
    }
  }
}

/**
 * Chroni hasła ze słownika przed machine translation:
 * zamienia na placeholdery, potem przywraca docelowe formy EN.
 */
export function protectGlossary(
  text: string,
  glossary: GlossaryEntry[],
): { masked: string; restore: (translated: string) => string } {
  const sorted = [...glossary].sort((a, b) => b.source.length - a.source.length);
  let masked = text;
  const slots: { token: string; target: string }[] = [];

  sorted.forEach((entry, i) => {
    if (!entry.source) return;
    const token = `⟦G${i}⟧`;
    const re = new RegExp(escapeRegExp(entry.source), "gi");
    if (!re.test(masked)) return;
    masked = masked.replace(re, token);
    slots.push({ token, target: entry.target });
  });

  return {
    masked,
    restore(translated: string) {
      let out = translated;
      for (const slot of slots) {
        out = out.split(slot.token).join(slot.target);
      }
      return out;
    },
  };
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
