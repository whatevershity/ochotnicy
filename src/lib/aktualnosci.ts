import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type Aktualnosc = {
  slug: string;
  title: string;
  date: string; // ISO YYYY-MM-DD
  excerpt: string;
  image: string; // ścieżka w /public
  source?: string; // oryginalny URL ze starej strony (import)
  kind: "aktualnosc" | "artykul";
  /** krótkie artykuły — tylko w liście, bez osobnej podstrony */
  listOnly: boolean;
  body: string;
};

/** Układ wiersza na podstronie — cykl jak na szkicu */
export type AktualnoscLayout = "image-left" | "image-right" | "image-center";

const CONTENT_DIR = path.join(process.cwd(), "content", "aktualnosci");
const DEFAULT_IMAGE = "/brand/mural-no-pasaran.jpg";

function formatDatePl(iso: string): string {
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

export function getAllAktualnosci(): Aktualnosc[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];

  const files = fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"));

  const posts = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf8");
    const { data, content } = matter(raw);
    const kind =
      data.kind === "artykul" || data.kind === "artykuł"
        ? "artykul"
        : "aktualnosc";
    return {
      slug,
      title: String(data.title ?? slug),
      date: String(data.date ?? "1970-01-01"),
      excerpt: String(data.excerpt ?? ""),
      image: String(data.image ?? DEFAULT_IMAGE),
      source: data.source ? String(data.source) : undefined,
      kind,
      listOnly: Boolean(data.listOnly),
      body: content.trim(),
    } satisfies Aktualnosc;
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

/** Wpisy z własną podstroną (bez krótkich listOnly) */
export function getPagedAktualnosci(): Aktualnosc[] {
  return getAllAktualnosci().filter((p) => !p.listOnly);
}

export function getAktualnosc(slug: string): Aktualnosc | null {
  const post = getAllAktualnosci().find((p) => p.slug === slug) ?? null;
  if (post?.listOnly) return null;
  return post;
}

export function formatAktualnoscDate(iso: string): string {
  return formatDatePl(iso);
}

/** 0: foto L + tytuł P, 1: tytuł L + foto P, 2: foto na środku */
export function layoutForIndex(index: number): AktualnoscLayout {
  const cycle = index % 3;
  if (cycle === 0) return "image-left";
  if (cycle === 1) return "image-right";
  return "image-center";
}
