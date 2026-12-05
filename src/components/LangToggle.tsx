"use client";

import { useI18n } from "@/lib/i18n";

/**
 * Przełącznik języka w menu — pokazuje drugi język (na PL → EN).
 */
export function LangToggle() {
  const { lang, setLang, t } = useI18n();
  const next = lang === "pl" ? "en" : "pl";

  return (
    <button
      type="button"
      className="ow-btn ow-btn--sweep lang-toggle"
      aria-label={lang === "pl" ? t("lang.toEn") : t("lang.toPl")}
      onClick={() => setLang(next)}
    >
      <span className="ow-btn__label">{next.toUpperCase()}</span>
    </button>
  );
}
