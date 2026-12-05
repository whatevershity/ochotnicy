"use client";

import { NewsPostCard } from "@/components/NewsPostCard";
import { SiteFooter } from "@/components/SiteFooter";
import type { Aktualnosc } from "@/lib/aktualnosci-shared";
import { useI18n } from "@/lib/i18n";

export function AktualnosciPageClient({ posts }: { posts: Aktualnosc[] }) {
  const { t } = useI18n();

  return (
    <main className="news-page">
      <div className="news-page__inner news-page__inner--list">
        <header className="home-head">
          <div className="home-head__bar">
            <h1 className="home-head__title">{t("news.title")}</h1>
          </div>
        </header>

        {posts.length === 0 ? (
          <p className="news__empty">{t("news.empty")}</p>
        ) : (
          <ul className="news__grid news__grid--archive">
            {posts.map((post) => (
              <NewsPostCard
                key={post.slug}
                post={post}
                headingLevel="h2"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            ))}
          </ul>
        )}
      </div>
      <SiteFooter />
    </main>
  );
}
