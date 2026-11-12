import Image from "next/image";
import Link from "next/link";
import {
  formatAktualnoscDate,
  getPagedAktualnosci,
} from "@/lib/aktualnosci";

const HOME_COUNT = 2;

const FEATURED_ARTICLE = {
  title: "Dąbrowszczacy to dopiero początek",
  excerpt:
    "– Dąbrowszczaków zostaje! – takie było hasło młodych ludzi, którzy mimo zimna zorganizowali akcję na ulicach warszawskiej Pragi. W pobliżu Bazaru Różyckiego zbierali podpisy pod petycją i rozdawali ulotki. Osobom gotowych ich wysłuchać wyjaśniali, że walczą o utrzymanie nazwy ulicy Dąbrowszczaków.",
  image: "/aktualnosci/dabrowszczacy-to-dopiero-poczatek.jpg",
  href: "https://www.tygodnikprzeglad.pl/dabrowszczacy-dopiero-poczatek/",
  linkLabel: "Przeczytaj artykuł na tygodnikprzeglad.pl",
} as const;

/**
 * Sekcja 4 — aktualności: 1 rząd × 3 kolumny; pierwsza karta = wyróżniony artykuł.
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
          <h2 id="aktualnosci-heading" className="news__title">
            Zobacz, co robimy!
          </h2>
        </header>

        <ul className="news__grid">
          <li className="news__card news__card--feature">
            <article className="news__card-inner">
              <p className="news__kind">Artykuł</p>
              <a
                href={FEATURED_ARTICLE.href}
                className="news__thumb"
                tabIndex={-1}
                aria-hidden
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src={FEATURED_ARTICLE.image}
                  alt=""
                  fill
                  className="news__thumb-img"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </a>
              <h3 className="news__card-title">
                <a
                  href={FEATURED_ARTICLE.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {FEATURED_ARTICLE.title}
                </a>
              </h3>
              <p className="news__excerpt">{FEATURED_ARTICLE.excerpt}</p>
              <p className="news__ext">
                <a
                  href={FEATURED_ARTICLE.href}
                  className="news__ext-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {FEATURED_ARTICLE.linkLabel}
                </a>
              </p>
            </article>
          </li>

          {posts.map((post) => (
            <li key={post.slug} className="news__card">
              <article className="news__card-inner">
                <Link
                  href={`/aktualnosci/${post.slug}`}
                  className="news__thumb"
                  tabIndex={-1}
                  aria-hidden
                >
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    className="news__thumb-img"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    unoptimized={
                      post.image.startsWith("/api/") ||
                      post.image.startsWith("http")
                    }
                  />
                </Link>
                <time className="news__date" dateTime={post.date}>
                  {formatAktualnoscDate(post.date)}
                </time>
                <h3 className="news__card-title">
                  <Link href={`/aktualnosci/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="news__excerpt">{post.excerpt}</p>
              </article>
            </li>
          ))}
        </ul>

        <p className="news__more">
          <Link href="/aktualnosci" className="news__more-link">
            Zobacz wszystkie
          </Link>
        </p>
      </div>
    </section>
  );
}
