import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import {
  captionForPost,
  compactLead,
  externalSourceLabel,
  findRelatedPost,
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
  return (
    body
      .replace(/\r\n/g, "\n")
      .trim()
      .split(/\n{2,}/)[0]
      ?.replace(/\n/g, " ")
      .trim() ?? ""
  );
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

function shortenTitle(title: string, max = 42): string {
  const clean = title.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const space = cut.lastIndexOf(" ");
  return `${(space > 18 ? cut.slice(0, space) : cut).trim()}…`;
}

export default async function AktualnoscPage({ params }: Props) {
  await connection();
  const { slug } = await params;
  const post = await getAktualnosc(slug);
  if (!post) notFound();

  const all = await getPagedAktualnosci();
  const related = findRelatedPost(post, all);
  const category = labelForKind(post.kind);
  const rawLead =
    post.excerpt.replace(/\s+/g, " ").trim() || firstParagraph(post.body);
  const lead = compactLead(rawLead);
  const bodySource = bodyWithoutLead(post.body, lead);
  const minutes = readingTimeMinutes(`${lead}\n${post.body}`);
  const archiveHash = isArtykulyKind(post.kind) ? "#artykuly" : "#aktualnosci";
  const archiveLabel = isArtykulyKind(post.kind)
    ? "Wszystkie artykuły"
    : "Wszystkie aktualności";
  const hasImage = Boolean(post.image);
  const caption = captionForPost(post);
  const source = post.source?.trim() || null;

  const followLead = source
    ? "Tekst ma też wersję na stronie zewnętrznej — albo wróć do pełnego archiwum."
    : related
      ? `Polecamy też „${shortenTitle(related.title, 52)}” — albo pełną listę materiałów.`
      : "Więcej relacji, sylwetek i komentarzy znajdziesz w archiwum.";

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
          </p>
        </header>

        {lead ? <p className="post__lead">{lead}</p> : null}

        {hasImage ? (
          <figure className="post__hero">
            <Image
              src={post.image}
              alt={caption}
              width={1200}
              height={750}
              className="post__hero-img"
              sizes="(max-width: 960px) 94vw, 880px"
              priority
              unoptimized={
                post.image.startsWith("/api/") ||
                post.image.startsWith("http")
              }
            />
            <figcaption className="post__hero-cap">{caption}</figcaption>
          </figure>
        ) : null}

        {bodySource ? (
          <div className="post__body">{renderSimpleMarkdown(bodySource)}</div>
        ) : null}

        <aside className="post__follow">
          <h2 className="post__follow-title">Czytaj dalej</h2>
          <p className="post__follow-lead">{followLead}</p>
          <p className="post__follow-actions">
            {source ? (
              <a
                className="post__follow-link"
                href={source}
                target="_blank"
                rel="noopener noreferrer"
              >
                {externalSourceLabel(source)}
              </a>
            ) : related ? (
              <Link
                className="post__follow-link"
                href={`/aktualnosci/${related.slug}`}
              >
                {shortenTitle(related.title)}
              </Link>
            ) : null}
            <Link
              className="post__follow-link post__follow-link--ghost"
              href={`/aktualnosci${archiveHash}`}
            >
              {archiveLabel}
            </Link>
          </p>
        </aside>
      </article>
    </main>
  );
}
