"use client";

import Image from "next/image";
import Link from "next/link";
import { NewsPostCard } from "@/components/NewsPostCard";
import {
  hostForExternalHref,
  hrefForAktualnoscCard,
  type Aktualnosc,
} from "@/lib/aktualnosci-shared";
import { useI18n } from "@/lib/i18n";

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

function HomeMobileList({
  posts,
  emptyLabel,
}: {
  posts: Aktualnosc[];
  emptyLabel: string;
}) {
  const { t } = useI18n();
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
            {t("news.learnMore")}{" "}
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
            {t("news.readMore")}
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

export function NewsSectionClient({
  desktop,
  mobile,
}: {
  desktop: Aktualnosc[];
  mobile: Aktualnosc[];
}) {
  const { t } = useI18n();

  return (
    <section
      id="aktualnosci"
      aria-labelledby="news-heading"
      className="news"
    >
      <div className="news__inner">
        <div className="news__desktop">
          <header className="home-head home-head--on-dark">
            <div className="home-head__bar">
              <h2 id="news-heading" className="home-head__title">
                {t("news.title")}
              </h2>
            </div>
          </header>
          <HomeGrid posts={desktop} emptyLabel={t("news.empty")} />
          <p className="news__more">
            <Link href="/aktualnosci" className="news__more-link">
              {t("news.more")}
            </Link>
          </p>
        </div>

        <div className="news__mobile">
          <section className="news__block" aria-labelledby="news-mobile-akt">
            <header className="home-head home-head--on-dark">
              <div className="home-head__bar">
                <h2 id="news-mobile-akt" className="home-head__title">
                  {t("news.title")}
                </h2>
              </div>
            </header>
            <HomeMobileList posts={mobile} emptyLabel={t("news.empty")} />
            <p className="news__more">
              <Link href="/aktualnosci" className="ow-btn ow-btn--sweep">
                <span className="ow-btn__label">{t("news.moreBtn")}</span>
              </Link>
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
