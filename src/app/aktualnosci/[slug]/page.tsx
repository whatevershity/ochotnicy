import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import {
  formatAktualnoscDate,
  getAktualnosc,
  getPagedAktualnosci,
  isArtykulyKind,
  labelForKind,
  readingTimeMinutes,
} from "@/lib/aktualnosci";
import { renderSimpleMarkdown } from "@/lib/simple-markdown";

type Props = { params: Promise<{ slug: string }> };

export const instant = false;

export async function generateStaticParams() {
  const posts = await getPagedAktualnosci();
  return posts.filter((p) => !p.fromDb).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  await connection();
  const { slug } = await params;
  const post = await getAktualnosc(slug);
  if (!post) return { title: "Aktualność" };
  return {
    title: `${post.title} — Ochotnicy Wolności`,
    description: post.excerpt,
  };
}

function firstParagraph(body: string): string {
  return body
    .replace(/\r\n/g, "\n")
    .trim()
    .split(/\n{2,}/)[0]
    ?.replace(/\n/g, " ")
    .trim() ?? "";
}

function bodyWithoutLead(body: string, lead: string): string {
  const parts = body.replace(/\r\n/g, "\n").trim().split(/\n{2,}/);
  if (!parts.length) return "";
  const first = parts[0].replace(/\n/g, " ").trim();
  const leadNorm = lead.replace(/\s+/g, " ").trim();
  if (
    first === leadNorm ||
    first.startsWith(leadNorm.slice(0, Math.min(80, leadNorm.length)))
  ) {
    return parts.slice(1).join("\n\n").trim();
  }
  return body.trim();
}

export default async function AktualnoscPage({ params }: Props) {
  await connection();
  const { slug } = await params;
  const post = await getAktualnosc(slug);
  if (!post) notFound();

  const category = labelForKind(post.kind);
  const lead =
    post.excerpt.replace(/\s+/g, " ").trim() || firstParagraph(post.body);
  const bodySource = bodyWithoutLead(post.body, lead);
  const minutes = readingTimeMinutes(`${lead}\n${post.body}`);
  const archiveHash = isArtykulyKind(post.kind) ? "#artykuly" : "#aktualnosci";
  const hasImage = Boolean(post.image);

  return (
    <main className="post-page">
      <article className="post">
        <header className="post__header">
          <p className="post__category">{category}</p>
          <h1 className="post__title">{post.title}</h1>
          <p className="post__meta">
            <time dateTime={post.date}>{formatAktualnoscDate(post.date)}</time>
            <span className="post__meta-sep" aria-hidden>
              ·
            </span>
            <span>{minutes} min czytania</span>
            <span className="post__meta-sep" aria-hidden>
              ·
            </span>
            <span>{category}</span>
          </p>
        </header>

        {lead ? <p className="post__lead">{lead}</p> : null}

        {hasImage ? (
          <figure className="post__hero">
            <Image
              src={post.image}
              alt=""
              width={1200}
              height={675}
              className="post__hero-img"
              sizes="(max-width: 900px) 94vw, 840px"
              priority
              unoptimized={
                post.image.startsWith("/api/") ||
                post.image.startsWith("http")
              }
            />
          </figure>
        ) : null}

        {bodySource ? (
          <div className="post__body">{renderSimpleMarkdown(bodySource)}</div>
        ) : null}

        <footer className="post__footer">
          <p className="post__tags">
            <span className="post__tag">{category}</span>
          </p>
          <p className="post__back">
            <Link href={`/aktualnosci${archiveHash}`}>
              ← Wróć do {isArtykulyKind(post.kind) ? "artykułów" : "aktualności"}
            </Link>
          </p>
        </footer>
      </article>
    </main>
  );
}
