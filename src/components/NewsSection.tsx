import Image from "next/image";
import Link from "next/link";
import {
  formatAktualnoscDate,
  getPagedAktualnosci,
  type Aktualnosc,
} from "@/lib/aktualnosci";

const HOME_COUNT = 8;

/** Stałe banery — zawsze w pierwszym rzędzie, nie znikają z rotacji. */
const PINNED_BANNERS = [
  {
    id: "dabrowszczacy-to-dopiero-poczatek",
    kind: "Artykuł",
    title: "Dąbrowszczacy to dopiero początek",
    excerpt:
      "– Dąbrowszczaków zostaje! – takie było hasło młodych ludzi, którzy mimo zimna zorganizowali akcję na ulicach warszawskiej Pragi. W pobliżu Bazaru Różyckiego zbierali podpisy pod petycją i rozdawali ulotki. Osobom gotowych ich wysłuchać wyjaśniali, że walczą o utrzymanie nazwy ulicy Dąbrowszczaków.",
    image: "/aktualnosci/dabrowszczacy-to-dopiero-poczatek.jpg",
    href: "https://www.tygodnikprzeglad.pl/dabrowszczacy-dopiero-poczatek/",
    linkLabel: "Przeczytaj artykuł na tygodnikprzeglad.pl",
  },
] as const;

function NewsCard({ post }: { post: Aktualnosc }) {
  return (
    <li className="news__card">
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
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            unoptimized={
              post.image.startsWith("/api/") || post.image.startsWith("http")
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
  );
}

/**
 * Sekcja 4 — aktualności jak wcześniej (8 kart, 4 w rzędzie),
 * plus stałe banery w pierwszym rzędzie (3 kolumny).
 */
export async function NewsSection() {
  const posts = (await getPagedAktualnosci()).slice(0, HOME_COUNT);
  const firstRowNews = posts.slice(0, Math.max(0, 3 - PINNED_BANNERS.length));
  const restNews = posts.slice(firstRowNews.length);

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

        {posts.length === 0 && PINNED_BANNERS.length === 0 ? (
          <p className="news__empty">
            Brak wpisów. Dodaj aktualność w panelu{" "}
            <Link href="/admin">/admin</Link>.
          </p>
        ) : (
          <>
            <ul className="news__row news__row--lead">
              {PINNED_BANNERS.map((banner) => (
                <li
                  key={banner.id}
                  className="news__card news__card--feature news__card--pinned"
                >
                  <article className="news__card-inner">
                    <p className="news__kind">{banner.kind}</p>
                    <a
                      href={banner.href}
                      className="news__thumb"
                      tabIndex={-1}
                      aria-hidden
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        src={banner.image}
                        alt=""
                        fill
                        className="news__thumb-img"
                        sizes="(max-width: 640px) 100vw, 33vw"
                      />
                    </a>
                    <h3 className="news__card-title">
                      <a
                        href={banner.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {banner.title}
                      </a>
                    </h3>
                    <p className="news__excerpt">{banner.excerpt}</p>
                    <p className="news__ext">
                      <a
                        href={banner.href}
                        className="news__ext-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {banner.linkLabel}
                      </a>
                    </p>
                  </article>
                </li>
              ))}
              {firstRowNews.map((post) => (
                <NewsCard key={post.slug} post={post} />
              ))}
            </ul>

            {restNews.length > 0 ? (
              <ul className="news__grid">
                {restNews.map((post) => (
                  <NewsCard key={post.slug} post={post} />
                ))}
              </ul>
            ) : null}
          </>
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
