"use client";

import { useState } from "react";
import { NewsPostCard } from "@/components/NewsPostCard";
import type { Aktualnosc } from "@/lib/aktualnosci";

type TabId = "aktualnosci" | "artykuly";

type AktualnosciTabsProps = {
  aktualnosci: Aktualnosc[];
  artykuly: Aktualnosc[];
};

export function AktualnosciTabs({
  aktualnosci,
  artykuly,
}: AktualnosciTabsProps) {
  const [tab, setTab] = useState<TabId>("aktualnosci");
  const posts = tab === "aktualnosci" ? aktualnosci : artykuly;
  const emptyLabel =
    tab === "aktualnosci" ? "Brak aktualności." : "Brak artykułów.";

  return (
    <>
      <header className="news-page__header news-page__header--tabs">
        <div
          className="news-page__tabs"
          role="tablist"
          aria-label="Rodzaj wpisów"
        >
          <button
            type="button"
            role="tab"
            id="tab-aktualnosci"
            aria-selected={tab === "aktualnosci"}
            aria-controls="panel-aktualnosci"
            className={`news-page__tab news__title${
              tab === "aktualnosci" ? " is-active" : ""
            }`}
            onClick={() => setTab("aktualnosci")}
          >
            Aktualności
          </button>
          <button
            type="button"
            role="tab"
            id="tab-artykuly"
            aria-selected={tab === "artykuly"}
            aria-controls="panel-artykuly"
            className={`news-page__tab news__title${
              tab === "artykuly" ? " is-active" : ""
            }`}
            onClick={() => setTab("artykuly")}
          >
            Artykuły
          </button>
        </div>
      </header>

      <div
        role="tabpanel"
        id={tab === "aktualnosci" ? "panel-aktualnosci" : "panel-artykuly"}
        aria-labelledby={
          tab === "aktualnosci" ? "tab-aktualnosci" : "tab-artykuly"
        }
      >
        {posts.length === 0 ? (
          <p className="news__empty">{emptyLabel}</p>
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
    </>
  );
}
