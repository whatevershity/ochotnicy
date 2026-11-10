import Link from "next/link";
import {
  formatAktualnoscDate,
  getPagedAktualnosci,
} from "@/lib/aktualnosci";

const HOME_COUNT = 8;

/**
 * Sekcja 4 — aktualności: 8 kart (4 w rzędzie), „Zobacz wszystkie”.
 * Krótkie artykuły listOnly nie idą tu (tylko pełna lista).
 */
export async function NewsSection() {
  const posts = (await getPagedAktualnosci()).slice(0, HOME_COUNT);

  return (
    <section
      id="aktualnosci"
      aria-labelledby="aktualnosci-heading"
      className="news"
    >
      <div className="news__inner">
        <header className="news__header">
          <p className="news__eyebrow">Aktualności</p>
          <h2 id="aktualnosci-heading" className="news__title">
            Co u nas słychać
          </h2>
        </header>

        {posts.length === 0 ? (
          <p className="news__empty">
            Brak wpisów. Dodaj aktualność w panelu{" "}
            <Link href="/admin">/admin</Link>.
          </p>
        ) : (
          <ul className="news__grid">
            {posts.map((post) => (
              <li key={post.slug} className="news__card">
                <article className="news__card-inner">
                  <time
                    className="news__date"
                    dateTime={post.date}
                  >
                    {formatAktualnoscDate(post.date)}
                  </time>
                  <h3 className="news__card-title">
                    <Link href={`/aktualnosci/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h3>
                  <p className="news__excerpt">{post.excerpt}</p>
                </article>
              </li>
            ))}
          </ul>
        )}

        <p className="news__more">
          <Link href="/aktualnosci" className="news__more-link">
            Zobacz wszystkie
          </Link>
        </p>
      </div>
    </section>
  );
}
