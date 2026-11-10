import Link from "next/link";
import { notFound } from "next/navigation";
import {
  formatAktualnoscDate,
  getAktualnosc,
  getPagedAktualnosci,
} from "@/lib/aktualnosci";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getPagedAktualnosci().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getAktualnosc(slug);
  if (!post) return { title: "Aktualność" };
  return {
    title: `${post.title} — Ochotnicy Wolności`,
    description: post.excerpt,
  };
}

export default async function AktualnoscPage({ params }: Props) {
  const { slug } = await params;
  const post = getAktualnosc(slug);
  if (!post) notFound();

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
        <div className="news-article__body">
          {post.body.split(/\n\n+/).map((para) => (
            <p key={para.slice(0, 48)}>{para}</p>
          ))}
        </div>
      </article>
    </main>
  );
}
