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

    setAnimating(true);
    const t = window.setTimeout(() => setReady(true), 40);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      aria-label="Wprowadzenie"
      className={`hero-cinematic relative isolate flex h-[100svh] max-h-[100svh] w-full items-center overflow-hidden bg-[var(--ow-navy)] ${
        animating ? "hero-animating" : ""
      } ${ready ? "is-ready" : ""}`}
    >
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

      <div className="relative z-10 w-full px-[clamp(1.75rem,6vw,5.5rem)] py-[clamp(2rem,6svh,4rem)]">
        <div className="max-w-4xl">
          <div className="hero-item hero-item--logo mb-[clamp(1.25rem,3.5svh,2.25rem)] size-[clamp(4.25rem,8.5svh,6.5rem)]">
            <Image
              src="/brand/logo-white.png"
              alt="Logo Stowarzyszenia Ochotnicy Wolności"
              width={168}
              height={168}
              priority
              className="size-full object-contain"
            />
          </div>

          <p className="hero-item hero-item--eyebrow max-w-xl text-[clamp(0.9rem,1.5vw,1.1rem)] font-normal leading-snug text-white/80">
            {EYEBROW}
          </p>

          <h1 className="hero-item hero-item--title mt-[clamp(0.85rem,2svh,1.25rem)] text-balance text-[clamp(1.7rem,4.8vw,3.85rem)] font-semibold uppercase leading-[1.05] tracking-[0.03em] text-white sm:tracking-[0.06em]">
            <span className="block">Stowarzyszenie</span>
            <span className="block sm:whitespace-nowrap">
              Ochotnicy Wolności
            </span>
          </h1>

          <p className="hero-item hero-item--body mt-[clamp(1.1rem,2.8svh,1.75rem)] max-w-[36rem] text-pretty text-[clamp(0.9rem,1.4vw,1.05rem)] leading-[1.65] text-white/88">
            {PURPOSE}
          </p>

          <div className="hero-item hero-item--cta mt-[clamp(1.35rem,3.5svh,2.25rem)] flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.72rem] font-medium uppercase tracking-[0.12em] text-white sm:text-[0.8rem] sm:tracking-[0.14em]">
            <a href="#dabrowszczacy" className="hero-text-cta group">
              Kim byli Dąbrowszczacy?
            </a>
            <span aria-hidden className="text-white/45">
              ||
            </span>
            <a href="#co-robimy" className="hero-text-cta group">
              Zobacz, co robimy
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
