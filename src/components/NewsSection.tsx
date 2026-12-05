import Link from "next/link";
import { NewsPostCard } from "@/components/NewsPostCard";
import {
  getPagedAktualnosci,
  hostForExternalHref,
  hrefForAktualnoscCard,
  type Aktualnosc,
} from "@/lib/aktualnosci";
import Image from "next/image";

/** Karty na home (desktop: 2 rzędy × 3). */
const HOME_COUNT = 6;

/** Na telefonie: 3 w Aktualnościach. */
const HOME_MOBILE_COUNT = 3;

function HomeGrid({
  posts,
  emptyLabel,
}: {
  posts: Aktualnosc[];
  emptyLabel: string;
}) {
  if (posts.length === 0) {
    return <p className="news__empty">{emptyLabel}</p>;
  }

  return (
    <ul className="news__grid">
      {posts.map((post) => (
        <NewsPostCard
          key={post.slug}
          post={post}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      ))}
    </ul>
  );
}

/** Mobilna lista: tytuł + czytaj dalej | kwadratowe zdjęcie */
function HomeMobileList({
  posts,
  emptyLabel,
}: {
  posts: Aktualnosc[];
  emptyLabel: string;
}) {
  if (posts.length === 0) {
    return <p className="news__empty">{emptyLabel}</p>;
  }

  return (
    <ul className="news__rows">
      {posts.map((post) => {
        const { href, external } = hrefForAktualnoscCard(post);
        const title = external ? (
          post.title
        ) : (
          <Link href={href}>{post.title}</Link>
        );
        const more = external ? (
          <p className="news__row-more news__row-more--external">
            Dowiedz się więcej:{" "}
            <a
              href={href}
              className="news__more-host"
              target="_blank"
              rel="noopener noreferrer"
            >
              {hostForExternalHref(href)}
            </a>
          </p>
        ) : (
          <Link href={href} className="news__row-more">
            Czytaj dalej
          </Link>
        );
        return (
          <li key={post.slug} className="news__row">
            <div className="news__row-copy">
              <h3 className="news__row-title">{title}</h3>
              {more}
            </div>
            <div className="news__row-thumb" aria-hidden>
              <Image
                src={post.image}
                alt=""
                fill
                className="news__row-img"
                sizes="9rem"
                unoptimized={
                  post.image.startsWith("/api/") ||
                  post.image.startsWith("http")
                }
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Sekcja home — jedna lista Aktualności (bez zakładki Artykuły).
 */
export async function NewsSection() {
  const all = (await getPagedAktualnosci()).filter(
    (p) => p.slug !== "wpis-z-panelu",
  );
  const desktop = all.slice(0, HOME_COUNT);
  const mobile = all.slice(0, HOME_MOBILE_COUNT);

  return (
    <section
      id="aktualnosci"
      aria-labelledby="news-heading"
      className="news"
    >
      <div className="news__inner">
        <div className="news__desktop">
          <header className="home-head">
            <div className="home-head__bar">
              <h2 id="news-heading" className="home-head__title">
                Aktualności
              </h2>
            </div>
          </header>
          <HomeGrid
            posts={desktop}
            emptyLabel="Brak aktualności. Dodaj wpis w panelu /admin."
          />
          <p className="news__more">
            <Link href="/aktualnosci" className="news__more-link">
              Zobacz wszystkie
            </Link>
          </p>
        </div>

        <div className="news__mobile">
          <section className="news__block" aria-labelledby="news-mobile-akt">
            <header className="home-head">
              <div className="home-head__bar">
                <h2 id="news-mobile-akt" className="home-head__title">
                  Aktualności
                </h2>
              </div>
            </header>
            <HomeMobileList
              posts={mobile}
              emptyLabel="Brak aktualności. Dodaj wpis w panelu /admin."
            />
            <p className="news__more">
              <Link href="/aktualnosci" className="ow-btn ow-btn--sweep">
                <span className="ow-btn__label">ZOBACZ WIĘCEJ</span>
              </Link>
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
