"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { LangToggle } from "@/components/LangToggle";
import { useI18n } from "@/lib/i18n";

/**
 * Górne menu — na desktopie pasek, na mobile hamburger.
 */
export function SiteMenu() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const panelId = useId();

  const links = useMemo(
    () =>
      [
        // Kotwice na home; osobne podstrony tylko: historia + kampania
        { href: "/", label: t("nav.home"), tracking: "wide" as const },
        {
          href: "/#aktualnosci",
          label: t("nav.news"),
          tracking: "wide" as const,
        },
        {
          href: "/historia",
          label: t("nav.dabrowszczacy"),
          tracking: "wider" as const,
        },
        {
          href: "/#projekty",
          label: t("nav.projects"),
          tracking: "wider" as const,
        },
        {
          href: "/kampania",
          label: t("nav.campaign"),
          tracking: "normal" as const,
        },
        {
          href: "/#darowizny",
          label: t("nav.donations"),
          tracking: "wide" as const,
        },
        {
          href: "/#kontakt",
          label: t("nav.contact"),
          tracking: "wider" as const,
        },
      ] as const,
    [t],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 821px)");
    const closeOnWide = () => {
      if (mq.matches) setOpen(false);
    };
    closeOnWide();
    mq.addEventListener("change", closeOnWide);
    return () => mq.removeEventListener("change", closeOnWide);
  }, []);

  return (
    <nav
      className={`site-menu${open ? " is-open" : ""}`}
      aria-label={t("footer.nav")}
    >
      <div className="site-menu__bar">
        <div className="site-menu__desktop">
          <div className="site-menu__left">
            {links.slice(0, -1).map((item) =>
              item.href === "/" ? (
                <a
                  key={item.href}
                  className="ow-btn ow-btn--sweep site-menu__home-pill"
                  href={item.href}
                >
                  <span className="ow-btn__label">{item.label}</span>
                </a>
              ) : (
                <a key={item.href} className="site-menu__link" href={item.href}>
                  {item.label}
                </a>
              ),
            )}
          </div>
          <div className="site-menu__right">
            <a className="site-menu__link" href={links[links.length - 1].href}>
              {links[links.length - 1].label}
            </a>
            <LangToggle />
          </div>
        </div>

        <div className="site-menu__mobile-tools">
          <LangToggle />
          <button
            type="button"
            className="ow-btn ow-btn--sweep site-menu__burger"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="ow-btn__label site-menu__burger-icon" aria-hidden>
              <span className="site-menu__burger-line" />
              <span className="site-menu__burger-line" />
              <span className="site-menu__burger-line" />
            </span>
          </button>
        </div>
      </div>

      <button
        type="button"
        className="site-menu__scrim"
        aria-label={t("nav.closeMenuScrim")}
        tabIndex={open ? 0 : -1}
        hidden={!open}
        onClick={() => setOpen(false)}
      />

      <div id={panelId} className="site-menu__panel" hidden={!open}>
        <ul className="site-menu__panel-list" aria-label={t("footer.nav")}>
          {links.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`site-menu__panel-link site-menu__panel-link--${item.tracking}`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
