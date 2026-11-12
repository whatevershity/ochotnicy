import Image from "next/image";
import Link from "next/link";
import {
  formatAktualnoscDate,
  getPagedAktualnosci,
  type Aktualnosc,
} from "@/lib/aktualnosci";

/** 7 aktualności + 1 stały artykuł = 8 kart (2 rzędy × 4), jak wcześniej. */
const HOME_COUNT = 7;

/** Stały baner artykułu — zawsze w 3. kolumnie pierwszego rzędu. */
const PINNED_ARTICLE = {
  id: "dabrowszczacy-to-dopiero-poczatek",
  kind: "Artykuł",
  title: "Dąbrowszczacy to dopiero początek",
  excerpt:
    "– Dąbrowszczaków zostaje! – takie było hasło młodych ludzi, którzy mimo zimna zorganizowali akcję na ulicach warszawskiej Pragi. W pobliżu Bazaru Różyckiego zbierali podpisy pod petycją i rozdawali ulotki.",
  image: "/aktualnosci/dabrowszczacy-to-dopiero-poczatek.jpg",
  href: "https://www.tygodnikprzeglad.pl/dabrowszczacy-dopiero-poczatek/",
  linkLabel: "tygodnikprzeglad.pl",
} as const;

/** 0-based index w siatce 4 kolumn: 3. kolumna = 2 */
const PINNED_SLOT = 2;

function hasContinuation(post: Aktualnosc): boolean {
  const body = post.body.replace(/\s+/g, " ").trim();
  const excerpt = post.excerpt.replace(/\s+/g, " ").trim();
  if (!body) return false;
  if (/…|\.\.\.\s*$/.test(excerpt)) return true;
  return body.length > excerpt.length + 24;
}

function NewsCard({ post }: { post: Aktualnosc }) {
  const more = hasContinuation(post);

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
        <p className="news__excerpt">
          {post.excerpt}
          {more ? (
            <>
              {" "}
              <Link href={`/aktualnosci/${post.slug}`} className="news__more-inline">
                czytaj dalej
              </Link>
            </>
          ) : null}
        </p>
      </article>
    </li>
  );
}

/**
 * Sekcja 4 — 8 aktualności w siatce 4 kolumn;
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
        </header>

        {posts.length === 0 ? (
          <p className="news__empty">
            Brak wpisów. Dodaj aktualność w panelu{" "}
            <Link href="/admin">/admin</Link>.
          </p>
        ) : (
          <ul className="news__grid">
            {before.map((post) => (
              <NewsCard key={post.slug} post={post} />
            ))}

            <li className="news__card news__card--feature news__card--pinned">
              <article className="news__card-inner">
                <p className="news__kind">{PINNED_ARTICLE.kind}</p>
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
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </a>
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
              <NewsCard key={post.slug} post={post} />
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
