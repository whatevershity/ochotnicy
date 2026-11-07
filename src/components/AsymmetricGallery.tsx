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

type Photo = (typeof PHOTOS)[number];

/** Equal columns; asymmetric heights via aspect ratios. Photos repeat for now. */
const COLUMNS: { photo: Photo; aspect: string }[][] = [
  [
    { photo: PHOTOS[0], aspect: "aspect-[3/4]" },
    { photo: PHOTOS[2], aspect: "aspect-[4/5]" },
    { photo: PHOTOS[1], aspect: "aspect-square" },
    { photo: PHOTOS[3], aspect: "aspect-[3/4]" },
  ],
  [
    { photo: PHOTOS[1], aspect: "aspect-[4/5]" },
    { photo: PHOTOS[4], aspect: "aspect-[3/4]" },
    { photo: PHOTOS[0], aspect: "aspect-[5/6]" },
    { photo: PHOTOS[2], aspect: "aspect-square" },
  ],
  [
    { photo: PHOTOS[3], aspect: "aspect-[3/4]" },
    { photo: PHOTOS[0], aspect: "aspect-square" },
    { photo: PHOTOS[4], aspect: "aspect-[4/5]" },
    { photo: PHOTOS[1], aspect: "aspect-[3/4]" },
  ],
  [
    { photo: PHOTOS[2], aspect: "aspect-[5/6]" },
    { photo: PHOTOS[1], aspect: "aspect-[3/4]" },
    { photo: PHOTOS[3], aspect: "aspect-square" },
    { photo: PHOTOS[0], aspect: "aspect-[4/5]" },
  ],
  [
    { photo: PHOTOS[4], aspect: "aspect-[3/4]" },
    { photo: PHOTOS[3], aspect: "aspect-[4/5]" },
    { photo: PHOTOS[2], aspect: "aspect-square" },
    { photo: PHOTOS[1], aspect: "aspect-[5/6]" },
  ],
];

function ColumnStrip({
  items,
  suffix,
}: {
  items: { photo: Photo; aspect: string }[];
  suffix: string;
}) {
  return (
    <div className="flex flex-col gap-[clamp(0.4rem,0.9vw,0.7rem)]" aria-hidden={suffix === "dup" ? true : undefined}>
      {items.map((item, index) => (
        <figure
          key={`${suffix}-${item.photo.src}-${index}`}
          className={`relative w-full overflow-hidden bg-[var(--ow-navy)] ${item.aspect}`}
        >
          <Image
            src={item.photo.src}
            alt={suffix === "dup" ? "" : item.photo.alt}
            fill
            sizes="(max-width: 768px) 30vw, 12vw"
            className="object-cover"
          />
        </figure>
      ))}
    </div>
  );
}

export function AsymmetricGallery() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      root.classList.add("is-static");
      return;
    }

    root.classList.add("is-moving");
  }, []);

  return (
    <div
      ref={ref}
      className="gallery-columns aspect-square w-full overflow-hidden"
      aria-label="Galeria archiwalna"
    >
      {COLUMNS.map((items, colIndex) => {
        const direction = colIndex % 2 === 0 ? "up" : "down";
        return (
          <div key={colIndex} className="gallery-col" data-dir={direction}>
            <div className={`gallery-col__track gallery-col__track--${direction}`}>
              <ColumnStrip items={items} suffix="a" />
              <ColumnStrip items={items} suffix="dup" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
