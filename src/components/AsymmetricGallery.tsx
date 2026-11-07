"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const PHOTOS = [
  { src: "/brand/gallery/01.jpg", alt: "Pielęgniarki przed Hospital Militar" },
  { src: "/brand/gallery/02.png", alt: "Portret ochotnika" },
  { src: "/brand/gallery/03.png", alt: "Golenie w polu" },
  { src: "/brand/gallery/04.png", alt: "Para — portret studyjny" },
  { src: "/brand/hero-dabrowszczacy.jpg", alt: "Dąbrowszczacy — archiwum" },
] as const;

/** Showpiece mosaic — photos repeat until we have a full set */
const TILES = [
  { photo: 0, area: "a" },
  { photo: 1, area: "b" },
  { photo: 2, area: "c" },
  { photo: 3, area: "d" },
  { photo: 4, area: "e" },
  { photo: 0, area: "f" },
  { photo: 2, area: "g" },
  { photo: 1, area: "h" },
  { photo: 3, area: "i" },
  { photo: 4, area: "j" },
] as const;

export function AsymmetricGallery() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      root.classList.add("is-in");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          root.classList.add("is-in");
          observer.unobserve(root);
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="gallery-mosaic aspect-square w-full"
      aria-label="Galeria archiwalna"
    >
      {TILES.map((tile, index) => {
        const photo = PHOTOS[tile.photo];
        return (
          <figure
            key={`${tile.area}-${index}`}
            className={`gallery-tile gallery-tile--${tile.area}`}
            style={{ ["--tile-i" as string]: index }}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 768px) 50vw, 28vw"
              className="object-cover"
            />
          </figure>
        );
      })}
    </div>
  );
}
