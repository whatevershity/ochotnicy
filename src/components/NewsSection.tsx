import Image from "next/image";
import Link from "next/link";
import { AktualnosciTabs } from "@/components/AktualnosciTabs";
import { NewsPostCard } from "@/components/NewsPostCard";
import {
  getPagedAktualnosci,
  isArtykulyKind,
  type Aktualnosc,
} from "@/lib/aktualnosci";

/** Karty na home w każdej zakładce (2 rzędy × 3). */
const HOME_COUNT = 6;

/** Stały baner artykułu zewnętrznego — w zakładce Artykuły. */
const PINNED_ARTICLE = {
  id: "dabrowszczacy-to-dopiero-poczatek",
  title: "Dąbrowszczacy to dopiero początek",
  excerpt:
    "– Dąbrowszczaków zostaje! – takie było hasło młodych ludzi, którzy mimo zimna zorganizowali akcję na ulicach warszawskiej Pragi. W pobliżu Bazaru Różyckiego zbierali podpisy pod petycją i rozdawali ulotki.",
  image: "/aktualnosci/dabrowszczacy-to-dopiero-poczatek.jpg",
  href: "https://www.tygodnikprzeglad.pl/dabrowszczacy-dopiero-poczatek/",
  linkLabel: "tygodnikprzeglad.pl",
} as const;

function HomeGrid({
  posts,
  emptyLabel,
  prependPinned = false,
}: {
  posts: Aktualnosc[];
  emptyLabel: string;
  prependPinned?: boolean;
}) {
  if (posts.length === 0 && !prependPinned) {
    return <p className="news__empty">{emptyLabel}</p>;
  }

  return (
    <ul className="news__grid">
      {prependPinned ? (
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
      ) : null}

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

/**
 * Sekcja home — zakładki Aktualności / Artykuły jak na /aktualnosci.
 */
export async function NewsSection() {
  const all = (await getPagedAktualnosci()).filter(
    (p) => p.slug !== "wpis-z-panelu",
  );
  const aktualnosci = all
    .filter((p) => !isArtykulyKind(p.kind))
    .slice(0, HOME_COUNT);
  const artykuly = all
    .filter((p) => isArtykulyKind(p.kind))
    .slice(0, HOME_COUNT - 1);

  return (
    <section
      id="aktualnosci"
      aria-label="Aktualności i artykuły"
      className="news"
    >
      <div className="news__inner">
        <AktualnosciTabs
          panelAktualnosci={
            <HomeGrid
              posts={aktualnosci}
              emptyLabel="Brak aktualności. Dodaj wpis w panelu /admin."
            />
          }
          panelArtykuly={
            <HomeGrid
              posts={artykuly}
              emptyLabel="Brak artykułów."
              prependPinned
            />
          }
        />

        <p className="news__more">
          <Link href="/aktualnosci" className="news__more-link">
            Zobacz wszystkie
          </Link>
        </p>
      </div>
    </section>
  );
}
