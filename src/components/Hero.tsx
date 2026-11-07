"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const TITLE = "STOWARZYSZENIE OCHOTNICY WOLNOŚCI";
const QUOTE = "„Jeśli padnie Madryt, padnie też Warszawa”";
const PURPOSE =
  "Celem Stowarzyszenia Ochotnicy Wolności jest upowszechnianie wiedzy historycznej, działanie na rzecz przywracania pamięci o osobach, organizacjach i ruchach wykluczonych z dominującej narracji historycznej, dbanie o miejsca pamięci oraz budowanie pola do dyskusji na temat pamięci historycznej.";

export function Hero() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setPhase(4);
      return;
    }

    const timers = [
      window.setTimeout(() => setPhase(1), 80), // title
      window.setTimeout(() => setPhase(2), 420), // image overlaps
      window.setTimeout(() => setPhase(3), 900), // quote
      window.setTimeout(() => setPhase(4), 1400), // logo + purpose + link
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section
      aria-label="Wprowadzenie"
      className="hero-light relative w-full overflow-hidden bg-white"
    >
      {/* Logo — lewy górny róg, nad wszystkim; wchodzi na końcu z opisem */}
      <div
        className={`hero-glint absolute left-[clamp(1.25rem,4vw,3rem)] top-[clamp(1.25rem,3vw,2rem)] z-30 ${
          phase >= 4 ? "is-in" : ""
        }`}
      >
        <Image
          src="/brand/logo.png"
          alt="Logo Stowarzyszenia Ochotnicy Wolności"
          width={108}
          height={108}
          priority
          className="h-auto w-[clamp(3.75rem,8vw,5.5rem)]"
        />
      </div>

      <div className="relative z-20 mx-auto flex w-full max-w-6xl flex-col px-[clamp(1.25rem,4vw,3rem)] pt-[clamp(6.5rem,14vw,8.5rem)]">
        {/* 1. Tytuł — pierwszy */}
        <h1
          className={`hero-title-light hero-glint whitespace-nowrap text-[clamp(0.92rem,3.9vw,3.25rem)] font-semibold uppercase leading-[1.08] tracking-[0.04em] text-[var(--ow-navy)] sm:tracking-[0.08em] ${
            phase >= 1 ? "is-in" : ""
          }`}
        >
          {TITLE.split("").map((char, index) => (
            <span
              key={`${char}-${index}`}
              className="hero-letter inline-block"
              style={{ animationDelay: `${index * 18}ms` }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>

        {/* Opis + link — razem z logo na końcu */}
        <div
          className={`hero-glint mt-[clamp(1.25rem,3vw,2rem)] max-w-[38rem] ${
            phase >= 4 ? "is-in" : ""
          }`}
        >
          <p className="text-pretty text-[clamp(0.95rem,1.7vw,1.125rem)] font-normal leading-[1.7] text-[var(--ow-text)]">
            {PURPOSE}
          </p>

          <a href="#dabrowszczacy" className="hero-read-link mt-8 inline-flex">
            <span className="hero-read-link__lines">
              <span>Czytaj dalej</span>
            </span>
            <span aria-hidden className="hero-read-link__arrow">
              →
            </span>
          </a>
        </div>

        {/* Cytat script — równowaga, pojawia się w trakcie */}
        <p
          className={`hero-quote-script hero-glint mt-[clamp(2rem,5vw,3.5rem)] max-w-xl self-end text-right text-[clamp(1.35rem,3vw,2rem)] leading-snug text-[var(--ow-navy)]/80 ${
            phase >= 3 ? "is-in" : ""
          }`}
        >
          {QUOTE}
        </p>
      </div>

      {/* Zdjęcie — biała przestrzeń u góry, sekcja kończy się ze zdjęciem */}
      <div
        className={`hero-photo-wrap relative z-10 mt-[clamp(1.5rem,4vw,3rem)] w-full ${
          phase >= 2 ? "is-in" : ""
        }`}
      >
        <div className="hero-photo-fade pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-white to-transparent sm:h-32" />
        <Image
          src="/brand/hero-soldiers-cutout.jpg"
          alt="Dąbrowszczacy z flagami — archiwalne zdjęcie"
          width={1776}
          height={1120}
          priority
          sizes="100vw"
          className="hero-photo block h-auto w-full object-cover object-bottom"
        />
      </div>
    </section>
  );
}
