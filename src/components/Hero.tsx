"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const PURPOSE =
  "Celem Stowarzyszenia Ochotnicy Wolności jest upowszechnianie wiedzy historycznej, działanie na rzecz przywracania pamięci o osobach, organizacjach i ruchach wykluczonych z dominującej narracji historycznej, dbanie o miejsca pamięci oraz budowanie pola do dyskusji na temat pamięci historycznej.";

const QUOTE = "„Jeśli padnie Madryt, padnie też Warszawa”";

export function Hero() {
  const [animating, setAnimating] = useState(false);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setPhase(4);
      return;
    }

    setAnimating(true);
    const timers = [
      window.setTimeout(() => setPhase(1), 60),
      window.setTimeout(() => setPhase(2), 380),
      window.setTimeout(() => setPhase(3), 820),
      window.setTimeout(() => setPhase(4), 1250),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section
      aria-label="Wprowadzenie"
      className={`hero-editorial relative w-full overflow-x-clip bg-white ${
        animating ? "hero-animating" : ""
      }`}
    >
      <div className="mx-auto max-w-6xl px-[clamp(1.25rem,4vw,3rem)] pb-[clamp(3rem,8vw,5.5rem)] pt-[clamp(1.5rem,3.5vw,2.25rem)]">
        {/* Logo — lewy górny, spokojne */}
        <div className={`hero-glint mb-[clamp(2.5rem,6vw,4.5rem)] ${phase >= 4 ? "is-in" : ""}`}>
          <Image
            src="/brand/logo.png"
            alt="Logo Stowarzyszenia Ochotnicy Wolności"
            width={88}
            height={88}
            priority
            className="h-auto w-[clamp(3.25rem,6vw,4.5rem)]"
          />
        </div>

        {/* Siatka 12: tekst 5 / zdjęcie 7 */}
        <div className="grid items-start gap-x-10 gap-y-12 lg:grid-cols-12 lg:gap-x-12">
          <div className="flex flex-col lg:col-span-5 lg:min-h-full lg:pb-4">
            <h1
              className={`hero-glint text-[clamp(1.85rem,4.2vw,3.25rem)] font-semibold uppercase leading-[1.08] tracking-[0.06em] text-[var(--ow-navy)] ${
                phase >= 1 ? "is-in" : ""
              }`}
            >
              Stowarzyszenie
              <br />
              <span className="whitespace-nowrap">Ochotnicy Wolności</span>
            </h1>

            <p
              className={`hero-glint mt-[clamp(1.5rem,3vw,2.25rem)] max-w-[34rem] text-pretty text-[clamp(1rem,1.5vw,1.125rem)] leading-[1.7] text-[var(--ow-text)] ${
                phase >= 4 ? "is-in" : ""
              }`}
            >
              {PURPOSE}
            </p>

            <a
              href="#dabrowszczacy"
              className={`hero-read-link hero-glint mt-[clamp(1.75rem,3.5vw,2.5rem)] inline-flex self-start ${
                phase >= 4 ? "is-in" : ""
              }`}
            >
              <span className="hero-read-link__lines">Czytaj dalej</span>
              <span aria-hidden className="hero-read-link__arrow">
                →
              </span>
            </a>
          </div>

          <div className="relative lg:col-span-7">
            <div
              className={`hero-photo-wrap relative lg:-mt-6 lg:translate-x-6 xl:translate-x-10 ${
                phase >= 2 ? "is-in" : ""
              }`}
            >
              <div className="relative aspect-[5/4] w-full overflow-hidden sm:aspect-[4/3] lg:aspect-[5/4]">
                <Image
                  src="/brand/hero-soldiers-cutout.jpg"
                  alt="Dąbrowszczacy z flagami — archiwalne zdjęcie"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="hero-photo object-contain object-right-bottom"
                />
              </div>
            </div>

            <p
              className={`hero-quote-script hero-glint mt-6 max-w-md text-[clamp(1.35rem,2.4vw,1.85rem)] leading-snug text-[var(--ow-navy)]/75 lg:ml-auto lg:mt-8 lg:text-right ${
                phase >= 3 ? "is-in" : ""
              }`}
            >
              {QUOTE}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
