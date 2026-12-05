"use client";

import { useEffect, useState, type ElementType } from "react";
import { useI18n } from "@/lib/i18n";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
};

/**
 * Pokazuje tekst PL; przy EN dociąga auto-tłumaczenie (DeepL + słownik).
 * Bez klucza API zostaje oryginał PL.
 */
export function AutoTranslate({ text, as: Tag = "span", className }: Props) {
  const { lang } = useI18n();
  const [out, setOut] = useState(text);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (lang !== "en") {
      setOut(text);
      setPending(false);
      return;
    }

    const source = text.trim();
    if (!source) {
      setOut(text);
      return;
    }

    let cancelled = false;
    setPending(true);

    fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: source }),
    })
      .then(async (res) => {
        if (!res.ok) throw new Error("translate failed");
        return (await res.json()) as { text?: string };
      })
      .then((data) => {
        if (!cancelled) setOut(data.text?.trim() ? data.text : text);
      })
      .catch(() => {
        if (!cancelled) setOut(text);
      })
      .finally(() => {
        if (!cancelled) setPending(false);
      });

    return () => {
      cancelled = true;
    };
  }, [lang, text]);

  return (
    <Tag
      className={className}
      data-i18n={lang}
      data-i18n-pending={pending ? "1" : undefined}
    >
      {out}
    </Tag>
  );
}
