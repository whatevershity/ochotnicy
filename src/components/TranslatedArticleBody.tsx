"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useI18n } from "@/lib/i18n";

/**
 * PL: bogaty markup z serwera.
 * EN: auto-tłumaczenie surowego tekstu (DeepL + słownik), paragrafy.
 */
export function TranslatedArticleBody({
  source,
  children,
  className,
}: {
  source: string;
  children: ReactNode;
  className?: string;
}) {
  const { lang } = useI18n();
  const [enText, setEnText] = useState<string | null>(null);

  useEffect(() => {
    if (lang !== "en") {
      setEnText(null);
      return;
    }
    const trimmed = source.trim();
    if (!trimmed) return;

    let cancelled = false;
    fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: trimmed }),
    })
      .then(async (res) => {
        if (!res.ok) throw new Error("fail");
        return (await res.json()) as { text?: string };
      })
      .then((data) => {
        if (!cancelled) setEnText(data.text?.trim() || null);
      })
      .catch(() => {
        if (!cancelled) setEnText(null);
      });

    return () => {
      cancelled = true;
    };
  }, [lang, source]);

  if (lang === "en" && enText) {
    const paragraphs = enText
      .split(/\n{2,}/)
      .map((p) => p.replace(/\n/g, " ").trim())
      .filter(Boolean);
    return (
      <div className={className}>
        {paragraphs.map((p) => (
          <p key={p.slice(0, 48)}>{p}</p>
        ))}
      </div>
    );
  }

  return <div className={className}>{children}</div>;
}
