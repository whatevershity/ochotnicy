"use client";

import { useState, type ReactNode } from "react";

type TabId = "aktualnosci" | "artykuly";

type AktualnosciTabsProps = {
  panelAktualnosci: ReactNode;
  panelArtykuly: ReactNode;
};

export function AktualnosciTabs({
  panelAktualnosci,
  panelArtykuly,
}: AktualnosciTabsProps) {
  const [tab, setTab] = useState<TabId>("aktualnosci");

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
            tabIndex={tab === "aktualnosci" ? 0 : -1}
            className={`news-page__tab news-page__tab--left${
              tab === "aktualnosci" ? " is-active" : ""
            }`}
            onClick={() => setTab("aktualnosci")}
          >
            <span className="news-page__tab-shell">
              <span className="news-page__tab-face">Aktualności</span>
            </span>
          </button>
          <button
            type="button"
            role="tab"
            id="tab-artykuly"
            aria-selected={tab === "artykuly"}
            aria-controls="panel-artykuly"
            tabIndex={tab === "artykuly" ? 0 : -1}
            className={`news-page__tab news-page__tab--right${
              tab === "artykuly" ? " is-active" : ""
            }`}
            onClick={() => setTab("artykuly")}
          >
            <span className="news-page__tab-shell">
              <span className="news-page__tab-face">Artykuły</span>
            </span>
          </button>
        </div>
      </header>

      <div
        role="tabpanel"
        id="panel-aktualnosci"
        aria-labelledby="tab-aktualnosci"
        hidden={tab !== "aktualnosci"}
      >
        {panelAktualnosci}
      </div>
      <div
        role="tabpanel"
        id="panel-artykuly"
        aria-labelledby="tab-artykuly"
        hidden={tab !== "artykuly"}
      >
        {panelArtykuly}
      </div>
    </>
  );
}
