"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";

export function NewsBackLink() {
  const { t } = useI18n();
  return (
    <p className="kampania__back">
      <Link
        className="kampania__follow-link kampania__follow-link--ghost"
        href="/aktualnosci"
      >
        {t("news.back")}
      </Link>
    </p>
  );
}

export function ReadingTimeLabel({ minutes }: { minutes: number }) {
  const { t } = useI18n();
  return (
    <span>
      {minutes} {t("news.minRead")}
    </span>
  );
}
