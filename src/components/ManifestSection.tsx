"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { LangToggle } from "@/components/LangToggle";

/**
 * Sekcja centralna — pełny viewport, kompozycja na środku.
 * Wejście: zoom tła (jak W1) + mask reveal napisów.
 * Tło jest rodzeństwem sekcji (w main), żeby overflow-x-clip nie ucinał dołu.
 */
export function ManifestSection() {
  const [animating, setAnimating] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setReady(true);
      return;
    }
    setAnimating(true);
    const t = window.setTimeout(() => setReady(true), 40);
    return () => window.clearTimeout(t);
  }, []);

  const animClass = [
    animating ? "manifest--anim" : "",
    ready ? "is-ready" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      {/* W main: nie w h-[100svh], żeby dół z maską wchodził w sekcję 2 */}
      <div className={["manifest__bg", animClass].filter(Boolean).join(" ")} aria-hidden>
        <Image
          src="/brand/manifest-bg-march.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="manifest__bg-img object-cover object-center brightness-[1.28] contrast-[0.92] saturate-[0.4]"
        />
        <div className="manifest__bg-wash absolute inset-0 bg-[#fafaf7]/58" />
      </div>

      <section
        aria-labelledby="manifest-heading"
        className={[
          "manifest relative grid h-[100svh] w-full max-w-[100vw] place-items-center bg-transparent",
          animClass,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <nav className="site-menu" aria-label="Menu główne">
          <div className="site-menu__left">
            <a
              className="site-menu__home"
              href="/"
              aria-label="Strona główna"
            >
              <Image
                src="/brand/menu-star.png"
                alt=""
                width={20}
                height={20}
                className="site-menu__home-icon"
              />
            </a>
            <a className="site-menu__link" href="/#aktualnosci">
              Aktualności
            </a>
            <a className="site-menu__link" href="/kampania">
              Kampania „Łapy precz…”
            </a>
          </div>
          <div className="site-menu__right">
            <a className="site-menu__link" href="/#kontakt">
              Kontakt
            </a>
            <LangToggle />
          </div>
        </nav>

        <div className="manifest__grid relative z-10 w-full px-[clamp(3.75rem,10vw,7rem)]">
          <div className="manifest__eyebrow manifest__reveal manifest__reveal--eyebrow">
            <Image
              src="/brand/logo-mark.png"
              alt=""
              width={160}
              height={160}
              className="manifest__mark pointer-events-none absolute object-contain"
              aria-hidden
            />
            <p className="manifest__eyebrow-text relative z-10">
              Upowszechnianie wiedzy historycznej
            </p>
          </div>

          <h1 id="manifest-heading" className="manifest__title">
            <span className="manifest__reveal manifest__reveal--title-a block">
              Stowarzyszenie
            </span>
            <span className="manifest__title-line manifest__reveal manifest__reveal--title-b block">
              Ochotnicy Wolności
            </span>
          </h1>

          <hr
            className="manifest__rule manifest__reveal manifest__reveal--rule"
            aria-hidden
          />

          <p className="manifest__lead manifest__reveal manifest__reveal--lead">
            <span className="manifest__lead-red">
              Przywracamy pamięć o osobach, organizacjach i ruchach
            </span>
            , które zostały pominięte lub wyparte z głównego nurtu narracji
            historycznej.
          </p>
        </div>
      </section>
    </>
  );
}
