import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import {
  formatAktualnoscDate,
  getAktualnosc,
  getPagedAktualnosci,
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

export default async function AktualnoscPage({ params }: Props) {
  await connection();
  const { slug } = await params;
  const post = await getAktualnosc(slug);
  if (!post) notFound();

  const hasImage = Boolean(post.image);

  return (
    <main className="news-page">
      <article className="news-article">
        <p className="news-page__back">
          <Link href="/aktualnosci">← Wszystkie aktualności</Link>
        </p>
        <time className="news__date" dateTime={post.date}>
          {formatAktualnoscDate(post.date)}
        </time>
        <h1 className="news-article__title">{post.title}</h1>

        <div
          className={
            hasImage
              ? "news-article__layout"
              : "news-article__layout news-article__layout--text"
          }
        >
          {hasImage ? (
            <figure className="news-article__figure">
              <Image
                src={post.image}
                alt=""
                width={1200}
                height={900}
                className="news-article__img"
                sizes="(max-width: 900px) 92vw, 420px"
                priority
                unoptimized={
                  post.image.startsWith("/api/") ||
                  post.image.startsWith("http")
                }
              />
            </figure>
          ) : null}
          <div className="news-article__body">
            {renderSimpleMarkdown(post.body)}
          </div>
        </div>
      </article>
    </main>
  );
}
