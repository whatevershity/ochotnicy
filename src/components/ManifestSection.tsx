"use client";

import { useEffect, useState } from "react";

/**
 * Sekcja centralna — pełny viewport.
 * Tymczasowo: bez tła i gwiazdy — typografia.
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
            <p className="manifest__kicker manifest__reveal manifest__reveal--title-a">
              Stowarzyszenie
            </p>
            <h1 id="manifest-heading" className="manifest__title">
              <span className="manifest__title-line manifest__reveal manifest__reveal--title-b">
                <span className="manifest__title-word">Ochotnicy</span>
                <span className="manifest__title-word">Wolności</span>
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
