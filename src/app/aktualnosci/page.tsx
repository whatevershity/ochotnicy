import Image from "next/image";
import Link from "next/link";
import {
  formatAktualnoscDate,
  getAllAktualnosci,
  layoutForIndex,
} from "@/lib/aktualnosci";

export const metadata = {
  title: "Aktualności — Stowarzyszenie Ochotnicy Wolności",
  description: "Najnowsze działania, upamiętnienia i wydarzenia stowarzyszenia.",
};

/**
 * Podstrona aktualności — układ jak na szkicu:
 * naprzemiennie foto/tytuł, wiersz ze zdjęciem na środku, grube kreski.
 */
export default function AktualnosciPage() {
  const posts = getAllAktualnosci();

  return (
    <main className="news-page">
      <div className="news-page__inner news-page__inner--list">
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
          <ul className="news-list">
            {posts.map((post, index) => {
              const layout = layoutForIndex(index);
              return (
                <li key={post.slug} className={`news-list__row news-list__row--${layout}`}>
                  <Link
                    href={`/aktualnosci/${post.slug}`}
                    className="news-list__link"
                  >
                    <div className="news-list__media">
                      <Image
                        src={post.image}
                        alt=""
                        width={640}
                        height={400}
                        className="news-list__img"
                        sizes="(max-width: 700px) 90vw, 42vw"
                      />
                    </div>
                    <div className="news-list__copy">
                      <time className="news__date" dateTime={post.date}>
                        {formatAktualnoscDate(post.date)}
                      </time>
                      <h2 className="news-list__title">{post.title}</h2>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </main>
  );
}
