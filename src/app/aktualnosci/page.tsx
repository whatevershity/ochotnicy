import Link from "next/link";
import {
  formatAktualnoscDate,
  getAllAktualnosci,
} from "@/lib/aktualnosci";

export const metadata = {
  title: "Aktualności — Stowarzyszenie Ochotnicy Wolności",
  description: "Najnowsze działania, upamiętnienia i wydarzenia stowarzyszenia.",
};

/**
 * Pełna lista aktualności — osobna podstrona.
 * Wpisy: content/aktualnosci/*.md
 */
export default function AktualnosciPage() {
  const posts = getAllAktualnosci();

  return (
    <main className="news-page">
      <div className="news-page__inner">
        <p className="news-page__back">
          <Link href="/">← Strona główna</Link>
        </p>
        <header className="news-page__header">
          <p className="news__eyebrow">Aktualności</p>
          <h1 className="news-page__title">Wszystkie aktualności</h1>
        </header>

        {posts.length === 0 ? (
          <p className="news__empty">Brak wpisów.</p>
        ) : (
          <ul className="news__grid news__grid--page">
            {posts.map((post) => (
              <li key={post.slug} className="news__card">
                <article className="news__card-inner">
                  <time className="news__date" dateTime={post.date}>
                    {formatAktualnoscDate(post.date)}
                  </time>
                  <h2 className="news__card-title">
                    <Link href={`/aktualnosci/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="news__excerpt">{post.excerpt}</p>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
