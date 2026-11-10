"use client";

import { useEffect, useState } from "react";

type Lang = "pl" | "en";

/**
 * Przełącznik PL/EN w menu — na razie UI; tłumaczenia dojdą później.
 */
export function LangToggle() {
  const [lang, setLang] = useState<Lang>("pl");

  useEffect(() => {
    const saved = window.localStorage.getItem("ow-lang");
    if (saved === "pl" || saved === "en") setLang(saved);
  }, []);

  function choose(next: Lang) {
    setLang(next);
    window.localStorage.setItem("ow-lang", next);
    document.documentElement.lang = next;
  }

  return (
    <div className="lang-toggle" role="group" aria-label="Wybór języka">
      <button
        type="button"
        className={
          lang === "pl" ? "lang-toggle__btn is-active" : "lang-toggle__btn"
        }
        aria-pressed={lang === "pl"}
        onClick={() => choose("pl")}
      >
        PL
      </button>
      <span className="lang-toggle__sep" aria-hidden>
        /
      </span>
      <button
        type="button"
        className={
          lang === "en" ? "lang-toggle__btn is-active" : "lang-toggle__btn"
        }
        aria-pressed={lang === "en"}
        onClick={() => choose("en")}
      >
        EN
      </button>
    </div>
  );
}
