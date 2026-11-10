import Image from "next/image";

/**
 * Sekcja 3 — pełne tło archiwalne (ochotniczka i towarzysz).
 * Treść na razie krótka; układ pod dalsze wskazówki.
 */
export function SectionThree() {
  return (
    <section
      id="sekcja-3"
      aria-labelledby="sekcja-3-heading"
      className="sec3"
    >
      <div className="sec3__bg" aria-hidden>
        <Image
          src="/brand/section3-bg.png"
          alt=""
          fill
          className="sec3__bg-img"
          sizes="100vw"
          priority={false}
        />
      </div>

      <div className="sec3__inner">
        <h2 id="sekcja-3-heading" className="sec3__title">
          Za wolność waszą i naszą
        </h2>
        <p className="sec3__text">
          Historie ochotniczek i ochotników — tych, których twarze i imiona
          warto przywrócić pamięci.
        </p>
      </div>
    </section>
  );
}
