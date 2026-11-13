"use client";

import { useEffect, useState } from "react";

/** Litery jako spany — równy rozkład na szerokość „Stowarzyszenie”. */
function LetterTrack({
  word,
  className,
  spread = false,
}: {
  word: string;
  className?: string;
  spread?: boolean;
}) {
  const letters = Array.from(word);
  return (
    <span
      className={[
        "manifest__track",
        spread ? "manifest__track--spread" : "manifest__track--base",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-label={word}
    >
      {letters.map((ch, i) => (
        <span key={`${ch}-${i}`} className="manifest__letter" aria-hidden>
          {ch}
        </span>
      ))}
    </span>
  );
}

/**
 * Sekcja centralna — pełny viewport, kompozycja na środku.
 * Wejście: zoom tła (jak W1) + mask reveal napisów.
 * Tło jest rodzeństwem sekcji (w main), żeby overflow-x-clip nie ucinał dołu.
 * Menu jest w layoutcie (SiteMenu).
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
      {/* Tymczasowo: bez tła i gwiazdy — tylko typografia */}
      <div
        className={["manifest__bg", "manifest__bg--plain", animClass]
          .filter(Boolean)
          .join(" ")}
        aria-hidden
      />

      <section
        aria-labelledby="manifest-heading"
        className={[
          "manifest relative grid h-[100svh] w-full max-w-[100vw] bg-transparent",
          animClass,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div className="manifest__grid relative z-10 w-full">
          <div className="manifest__copy">
            <h1 id="manifest-heading" className="manifest__title">
              <LetterTrack
                word="Stowarzyszenie"
                className="manifest__reveal manifest__reveal--title-a"
              />
              <span className="manifest__title-line manifest__reveal manifest__reveal--title-b">
                <LetterTrack word="Ochotnicy" spread />
                <LetterTrack word="Wolności" spread />
              </span>
            </h1>

            <p className="manifest__lead manifest__reveal manifest__reveal--lead">
              Przywracamy pamięć o osobach, organizacjach i ruchach, które
              zostały pominięte lub wyparte z głównego nurtu narracji
              historycznej.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
