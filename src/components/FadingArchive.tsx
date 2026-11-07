"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const PHOTOS = [
  {
    src: "/brand/gallery/01.jpg",
    alt: "",
    className: "fade-shot fade-shot--1",
  },
  {
    src: "/brand/gallery/02.png",
    alt: "",
    className: "fade-shot fade-shot--2",
  },
  {
    src: "/brand/gallery/03.png",
    alt: "",
    className: "fade-shot fade-shot--3",
  },
  {
    src: "/brand/gallery/04.png",
    alt: "",
    className: "fade-shot fade-shot--4",
  },
  {
    src: "/brand/hero-dabrowszczacy.jpg",
    alt: "",
    className: "fade-shot fade-shot--5",
  },
] as const;

export function FadingArchive() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      root.classList.add("is-static");
      return;
    }
    root.classList.add("is-living");
  }, []);

  return (
    <div
      ref={ref}
      className="fade-archive pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    >
      {PHOTOS.map((photo) => (
        <div key={photo.src + photo.className} className={photo.className}>
          <Image
            src={photo.src}
            alt=""
            fill
            sizes="(max-width: 768px) 70vw, 40vw"
            className="object-cover grayscale"
          />
        </div>
      ))}
    </div>
  );
}
