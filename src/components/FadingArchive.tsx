"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const SOURCES = [
  "/brand/gallery/01.jpg",
  "/brand/gallery/02.png",
  "/brand/gallery/03.png",
  "/brand/gallery/04.png",
  "/brand/hero-dabrowszczacy.jpg",
  "/brand/hero-soldiers-cutout.jpg",
  "/brand/gallery/01.jpg",
  "/brand/gallery/03.png",
  "/brand/gallery/02.png",
  "/brand/gallery/04.png",
] as const;

/** Large placements; --j intentionally bleeds past the right edge */
const PLACES = [
  "fade-shot--a",
  "fade-shot--b",
  "fade-shot--c",
  "fade-shot--d",
  "fade-shot--e",
  "fade-shot--f",
  "fade-shot--g",
  "fade-shot--h",
  "fade-shot--i",
  "fade-shot--j",
] as const;

const HOLD_MS = 4200;
const FADE_MS = 2400;

export function FadingArchive() {
  const [frame, setFrame] = useState<{ active: number; prev: number | null }>({
    active: 0,
    prev: null,
  });
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    setAnimate(true);
    const id = window.setInterval(() => {
      setFrame(({ active }) => ({
        prev: active,
        active: (active + 1) % SOURCES.length,
      }));
    }, HOLD_MS + FADE_MS);

    return () => window.clearInterval(id);
  }, []);

  const { active, prev } = frame;

  return (
    <div
      className={`fade-archive pointer-events-none absolute inset-0 ${
        animate ? "is-living" : "is-static"
      }`}
      aria-hidden
      style={{ ["--fade-ms" as string]: `${FADE_MS}ms` }}
    >
      {SOURCES.map((src, index) => {
        let state = "is-off";
        if (!animate) {
          state = index === 0 || index === 1 ? "is-on" : "is-off";
        } else if (index === active) {
          state = "is-on";
        } else if (prev !== null && index === prev) {
          state = "is-leaving";
        }

        return (
          <div
            key={`${src}-${index}`}
            className={`fade-shot ${PLACES[index]} ${state}`}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="(max-width: 768px) 85vw, 48vw"
              className="object-cover grayscale"
              priority={index < 2}
            />
          </div>
        );
      })}
    </div>
  );
}
