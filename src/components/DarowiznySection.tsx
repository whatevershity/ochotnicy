"use client";

import Image from "next/image";
import { useI18n } from "@/lib/i18n";

const BUY_COFFEE_URL = "https://buycoffee.to/ochotnicywolnosci";

/**
 * Sekcja darowizn — najpierw BuyCoffee.to, potem przelew.
 */
export function DarowiznySection() {
  const { t } = useI18n();

  return (
    <section
      id="darowizny"
      aria-labelledby="darowizny-heading"
      className="darowizny"
    >
      <div className="darowizny__inner">
        <header className="home-head darowizny__head darowizny__head--desktop">
          <div className="home-head__bar">
            <h2 id="darowizny-heading" className="home-head__title">
              {t("donations.title")}
            </h2>
          </div>
        </header>

        <p className="darowizny__lead">{t("donations.lead")}</p>

        <header className="home-head darowizny__head darowizny__head--mobile">
          <div className="home-head__bar">
            <h2 className="home-head__title">{t("donations.mobileTitle")}</h2>
          </div>
        </header>

        <aside
          className="darowizny__coffee"
          aria-label={t("donations.coffeeTitle")}
        >
          <div className="darowizny__coffee-copy">
            <p className="darowizny__badge darowizny__badge--coffee">
              {t("donations.coffeeBadge")}
            </p>
            <h3 className="darowizny__coffee-title">
              {t("donations.coffeeTitle")}
            </h3>
            <p className="darowizny__coffee-text">{t("donations.coffeeText")}</p>
            <a
              href={BUY_COFFEE_URL}
              className="ow-btn ow-btn--sweep darowizny__coffee-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="ow-btn__label">{t("donations.coffeeBtn")}</span>
            </a>
            <p className="darowizny__coffee-host">
              <a
                href={BUY_COFFEE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="news__more-host"
              >
                buycoffee.to/ochotnicywolnosci
              </a>
            </p>
          </div>
        </aside>

        <aside className="darowizny__card" aria-label={t("donations.transfer")}>
          <div className="darowizny__card-main">
            <div className="darowizny__card-head">
              <p className="darowizny__badge">{t("donations.transfer")}</p>
              <p className="darowizny__org">{t("donations.org")}</p>
            </div>

            <div className="darowizny__fields">
              <div className="darowizny__field">
                <p className="darowizny__label">{t("donations.account")}</p>
                <p className="darowizny__value darowizny__value--account">
                  79&nbsp;1750&nbsp;0012&nbsp;0000&nbsp;0000&nbsp;3781&nbsp;8399
                </p>
              </div>

              <div className="darowizny__field">
                <p className="darowizny__label">{t("donations.iban")}</p>
                <p className="darowizny__value darowizny__value--account">
                  PL79&nbsp;1750&nbsp;0012&nbsp;0000&nbsp;0000&nbsp;3781&nbsp;8399
                </p>
              </div>

              <div className="darowizny__row">
                <div className="darowizny__field">
                  <p className="darowizny__label">{t("donations.bank")}</p>
                  <p className="darowizny__value">
                    BNP Paribas Bank Polska S.A.
                    <span className="darowizny__sub">
                      Kasprzaka 2, 01-211 Warszawa
                    </span>
                  </p>
                </div>

                <div className="darowizny__field">
                  <p className="darowizny__label">{t("donations.bic")}</p>
                  <p className="darowizny__value">PPABPLPKXXX</p>
                </div>
              </div>
            </div>

            <p className="darowizny__callout">
              {t("donations.callout")}{" "}
              <strong>{t("donations.calloutWord")}</strong>
            </p>
          </div>

          <div className="darowizny__card-media">
            <Image
              src="/darowizny/piec-kobiet.jpg"
              alt={t("donations.photoAlt")}
              fill
              sizes="(max-width: 900px) 100vw, 26rem"
              className="darowizny__photo"
            />
          </div>
        </aside>
      </div>
    </section>
  );
}
