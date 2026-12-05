"use client";

import { formatAktualnoscDate } from "@/lib/aktualnosci-shared";
import { useI18n } from "@/lib/i18n";

export function LocalizedDate({
  iso,
  className,
}: {
  iso: string;
  className?: string;
}) {
  const { lang } = useI18n();
  return (
    <time className={className} dateTime={iso}>
      {formatAktualnoscDate(iso, lang)}
    </time>
  );
}
