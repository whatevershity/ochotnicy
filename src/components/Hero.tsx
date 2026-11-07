"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const EYEBROW = "„Jeśli padnie Madryt, padnie też Warszawa”";
const TITLE = "STOWARZYSZENIE OCHOTNICY WOLNOŚCI";
const PURPOSE =
  "Celem Stowarzyszenia Ochotnicy Wolności jest upowszechnianie wiedzy historycznej, działanie na rzecz przywracania pamięci o osobach, organizacjach i ruchach wykluczonych z dominującej narracji historycznej, dbanie o miejsca pamięci oraz budowanie pola do dyskusji na temat pamięci historycznej.";

export function Hero() {
  const [animating, setAnimating] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setReady(true);
      return;
    }

    // Start hidden only after mount so SSR stays readable
    setAnimating(true);
    const t = window.setTimeout(() => setReady(true), 40);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      aria-label="Wprowadzenie"
      className={`hero-cinematic relative isolate flex min-h-[100svh] w-full items-end overflow-hidden bg-[var(--ow-navy)] ${
        animating ? "hero-animating" : ""
      } ${ready ? "is-ready" : ""}`}
    >
      {/* Tło: wyłanianie + lekki ken-burns */}
      <div className="hero-bg absolute inset-0" aria-hidden>
        <Image
          src="/brand/hero-bg-march.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-bg__img object-cover object-[center_35%]"
        />
        <div className="hero-bg__shade absolute inset-0" />
      </div>

      <div className="relative z-10 w-full px-[clamp(1.75rem,6vw,5.5rem)] pb-[clamp(3.5rem,9vw,6rem)] pt-[clamp(5.5rem,12vw,7rem)]">
        <div className="max-w-4xl">
          <div className="hero-item hero-item--logo mb-10 size-[clamp(4.75rem,9vw,7rem)]">
            <Image
              src="/brand/logo-white.png"
              alt="Logo Stowarzyszenia Ochotnicy Wolności"
              width={168}
              height={168}
              priority
              className="size-full object-contain"
            />
          </div>

          {/* Eyebrow = cytat (jak linia lokalizacji na i-creativ) */}
          <p className="hero-item hero-item--eyebrow max-w-xl text-[clamp(0.95rem,1.6vw,1.125rem)] font-normal leading-snug text-white/80">
            {EYEBROW}
          </p>

          {/* Główny nagłówek */}
          <h1 className="hero-item hero-item--title mt-5 text-balance text-[clamp(1.85rem,5.2vw,4.25rem)] font-semibold uppercase leading-[1.05] tracking-[0.03em] text-white sm:tracking-[0.06em]">
            <span className="block">Stowarzyszenie</span>
            <span className="block sm:whitespace-nowrap">
              Ochotnicy Wolności
            </span>
          </h1>

          {/* Opis */}
          <p className="hero-item hero-item--body mt-8 max-w-[36rem] text-pretty text-[clamp(0.95rem,1.5vw,1.0625rem)] leading-[1.7] text-white/88">
            {PURPOSE}
          </p>

          {/* CTA w stylu tekstowym, jak na referencji */}
          <div className="hero-item hero-item--cta mt-10 flex flex-wrap items-center gap-x-4 gap-y-3 text-[0.8rem] font-medium uppercase tracking-[0.14em] text-white sm:text-[0.85rem]">
            <a href="#dabrowszczacy" className="hero-text-cta group">
              Czytaj dalej
              <span aria-hidden className="hero-text-cta__arrow">
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
