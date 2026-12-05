"use client";

import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { useI18n } from "@/lib/i18n";

const PHOTOS = [
  "/brand/historia/historia-1.jpg",
  "/brand/historia/historia-2.jpg",
  "/brand/historia/historia-3.jpg",
  "/brand/historia/historia-4.jpg",
] as const;

const PHOTO_ALT_PL = [
  "Grupa Dąbrowszczaków w terenie",
  "Uroczystość przy fladze batalionu",
  "Trzech Dąbrowszczaków z uniesionymi pięściami",
  "Grupa ochotników na tle wzgórza",
] as const;

const PHOTO_ALT_EN = [
  "Group of Dąbrowszczacy in the field",
  "Ceremony by the battalion flag",
  "Three Dąbrowszczacy with raised fists",
  "Group of volunteers against a hillside",
] as const;

export function HistoriaPageContent() {
  const { lang, t } = useI18n();
  const alts = lang === "en" ? PHOTO_ALT_EN : PHOTO_ALT_PL;

  return (
    <main className="post-page">
      <article className="post">
        <header className="post__header">
          <p className="post__category">{t("historia.category")}</p>
          <h1 className="post__title">{t("historia.title")}</h1>
          <p className="post__lead">{t("historia.lead")}</p>
        </header>

        <div className="post__gallery" aria-label={t("historia.gallery")}>
          {PHOTOS.map((src, i) => (
            <figure key={src} className="post__gallery-item">
              <Image
                src={src}
                alt={alts[i]}
                width={900}
                height={675}
                className="post__gallery-img"
                sizes="(max-width: 700px) 94vw, 420px"
              />
              <figcaption className="post__gallery-cap">{alts[i]}</figcaption>
            </figure>
          ))}
        </div>

        <div className="post__body">
          <p>{t("historia.p1")}</p>
          <p>{t("historia.p2")}</p>
          <p>{t("historia.p3")}</p>
        </div>

        <p className="post__back">
          <Link href="/" className="post__back-link">
            {t("historia.back")}
          </Link>
        </p>
      </article>
      <SiteFooter />
    </main>
  );
}
