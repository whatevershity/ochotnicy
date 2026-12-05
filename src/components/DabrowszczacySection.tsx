"use client";

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { useI18n } from "@/lib/i18n";

/**
 * „O nas” na stronie głównej.
 * Sekcja „Kim byli Dąbrowszczacy?” jest na podstronie /historia.
 */
export function DabrowszczacySection() {
  const { t } = useI18n();
  const aside = [t("about.p1"), t("about.p2"), t("about.p3")];

  return (
    <section
      id="dabrowszczacy"
      aria-labelledby="dabrowszczacy-heading"
      className="dabrow"
    >
      <div className="dabrow__inner dabrow__inner--desktop">
        <Reveal>
          <div className="dabrow__intro">
            <header className="home-head">
              <div className="home-head__bar">
                <h2 id="dabrowszczacy-heading" className="home-head__title">
                  {t("about.title")}
                </h2>
              </div>
            </header>

            <div className="dabrow__prose">
              <div className="dabrow__lead-block">
                <p className="dabrow__label">{t("about.label")}</p>
                <p className="dabrow__lead">{t("about.lead")}</p>
              </div>

              <div className="dabrow__aside-wrap">
                <div className="dabrow__obrys" aria-hidden="true">
                  <Image
                    src="/brand/historia/obrys.png"
                    alt=""
                    width={420}
                    height={900}
                    className="dabrow__obrys-img"
                    unoptimized
                  />
                </div>
                <div className="dabrow__aside">
                  {aside.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                  <p className="dabrow__aside-cta">
                    <Link href="/historia" className="news__more-inline">
                      {t("about.cta")}
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <figure className="dabrow__photo">
            <div className="dabrow__photo-frame">
              <Image
                src="/brand/onas.jpg"
                alt={t("about.photoCap")}
                width={1600}
                height={1200}
                className="dabrow__photo-img"
                sizes="(max-width: 900px) 94vw, 36rem"
                priority={false}
              />
            </div>
            <figcaption className="dabrow__photo-cap">
              {t("about.photoCap")}
            </figcaption>
          </figure>
        </Reveal>
      </div>

      <div className="dabrow-m" aria-labelledby="dabrowszczacy-heading-m">
        <div className="dabrow-m__bg" aria-hidden="true">
          <div className="dabrow-m__obrys-wrap">
            <Image
              src="/brand/historia/obrys-light-red.png"
              alt=""
              fill
              sizes="80vw"
              className="dabrow-m__obrys"
              unoptimized
            />
          </div>
        </div>
        <Reveal>
          <div className="dabrow-m__copy">
            <p className="dabrow-m__eyebrow">{t("about.label")}</p>
            <h2 id="dabrowszczacy-heading-m" className="dabrow-m__title">
              {t("about.title")}
            </h2>
            <p className="dabrow-m__lead">{t("about.mobile.p1")}</p>
            <p className="dabrow-m__lead">{t("about.mobile.p2")}</p>
            <p className="dabrow-m__lead dabrow-m__lead--last">
              {t("about.mobile.p3")}
            </p>
            <Link href="/historia" className="ow-btn ow-btn--sweep">
              <span className="ow-btn__label">{t("about.mobile.cta")}</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
