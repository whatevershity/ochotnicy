import Image from "next/image";
import Link from "next/link";
import { NewsPostCard } from "@/components/NewsPostCard";
import { getPagedAktualnosci } from "@/lib/aktualnosci";

/** 5 aktualności + 1 stały artykuł = 6 kart (2 rzędy × 3). */
const HOME_COUNT = 5;

/** Stały baner artykułu — zawsze w 3. kolumnie pierwszego rzędu. */
const PINNED_ARTICLE = {
  id: "dabrowszczacy-to-dopiero-poczatek",
  title: "Dąbrowszczacy to dopiero początek",
  excerpt:
    "– Dąbrowszczaków zostaje! – takie było hasło młodych ludzi, którzy mimo zimna zorganizowali akcję na ulicach warszawskiej Pragi. W pobliżu Bazaru Różyckiego zbierali podpisy pod petycją i rozdawali ulotki.",
  image: "/aktualnosci/dabrowszczacy-to-dopiero-poczatek.jpg",
  href: "https://www.tygodnikprzeglad.pl/dabrowszczacy-dopiero-poczatek/",
  linkLabel: "tygodnikprzeglad.pl",
} as const;

/** 0-based index w siatce 3 kolumn: 3. kolumna = 2 */
const PINNED_SLOT = 2;

/**
 * Sekcja 4 — 6 aktualności w siatce 3 kolumn;
 * stały artykuł wstawiony w 3. kolumnie pierwszego rzędu.
 */
export async function NewsSection() {
  const posts = (await getPagedAktualnosci())
    .filter((p) => p.slug !== "wpis-z-panelu")
    .slice(0, HOME_COUNT);
  const before = posts.slice(0, PINNED_SLOT);
  const after = posts.slice(PINNED_SLOT);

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
          <p className="news__lead">
            Akcje, upamiętnienia i walka o pamięć.
          </p>
        </header>

        {posts.length === 0 ? (
          <p className="news__empty">
            Brak wpisów. Dodaj aktualność w panelu{" "}
            <Link href="/admin">/admin</Link>.
          </p>
        ) : (
          <ul className="news__grid">
            {before.map((post) => (
              <NewsPostCard
                key={post.slug}
                post={post}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            ))}

            <li className="news__card news__card--feature news__card--pinned">
              <article className="news__card-inner">
                <a
                  href={PINNED_ARTICLE.href}
                  className="news__thumb"
                  tabIndex={-1}
                  aria-hidden
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src={PINNED_ARTICLE.image}
                    alt=""
                    fill
                    className="news__thumb-img"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </a>
                <p className="news__date news__date--kind">Artykuł</p>
                <h3 className="news__card-title">
                  <a
                    href={PINNED_ARTICLE.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {PINNED_ARTICLE.title}
                  </a>
                </h3>
                <p className="news__excerpt">{PINNED_ARTICLE.excerpt}</p>
                <p className="news__ext">
                  <span className="news__ext-label">Przeczytaj artykuł na:</span>{" "}
                  <a
                    href={PINNED_ARTICLE.href}
                    className="news__ext-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {PINNED_ARTICLE.linkLabel}
                  </a>
                </p>
              </article>
            </li>

            {after.map((post) => (
              <NewsPostCard
                key={post.slug}
                post={post}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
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
