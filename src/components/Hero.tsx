/**
 * Live hero — Wersja 2.
 * Wersja 1 (cinematic dark) archived in `src/versions/v1/` (tag `wersja-1`).
 */
import Image from "next/image";

const EYEBROW = "„Jeśli padnie Madryt, padnie też Warszawa”";
const PURPOSE =
  "Celem Stowarzyszenia Ochotnicy Wolności jest upowszechnianie wiedzy historycznej, działanie na rzecz przywracania pamięci o osobach, organizacjach i ruchach wykluczonych z dominującej narracji historycznej, dbanie o miejsca pamięci oraz budowanie pola do dyskusji na temat pamięci historycznej.";

export function Hero() {
  return (
    <section
      aria-label="Wprowadzenie"
      className="hero-v2 relative isolate w-full max-w-[100vw] overflow-x-clip"
    >
      {/* Typografia na papierze — osobno od zdjęcia */}
      <div className="hero-paper relative w-full px-[clamp(2rem,7vw,6rem)] pt-[clamp(2.25rem,6svh,4rem)] pb-[clamp(2rem,5svh,3.25rem)]">
        <div className="mx-auto w-full max-w-4xl">
          <div className="mb-[clamp(1.35rem,3.5svh,2.25rem)] size-[clamp(4.75rem,9vw,6.5rem)]">
            <Image
              src="/brand/logo.png"
              alt="Logo Stowarzyszenia Ochotnicy Wolności"
              width={168}
              height={168}
              priority
              className="size-full object-contain"
            />
          </div>

          <p className="max-w-xl text-[clamp(1rem,1.4vw,1.125rem)] font-normal leading-snug text-[var(--ow-muted)]">
            {EYEBROW}
          </p>

          <h1 className="mt-[clamp(0.85rem,2svh,1.25rem)] text-balance text-[clamp(1.85rem,4.2vw,3.35rem)] font-medium uppercase leading-[1.08] tracking-[0.02em] text-[var(--ow-heading)] sm:tracking-[0.04em]">
            <span className="block">Stowarzyszenie</span>
            <span className="block sm:whitespace-nowrap">
              Ochotnicy Wolności
            </span>
          </h1>

          <div
            aria-hidden
            className="mt-[clamp(1.1rem,2.8svh,1.65rem)] h-px w-14 bg-[var(--ow-accent)]"
          />

          <p className="mt-[clamp(1.15rem,2.8svh,1.75rem)] max-w-[38rem] text-pretty text-[clamp(1.05rem,1.45vw,1.175rem)] leading-[1.7] text-[var(--ow-text)]">
            {PURPOSE}
          </p>

          <div className="mt-[clamp(1.5rem,3.5svh,2.25rem)] flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.88rem] font-medium uppercase tracking-[0.1em] text-[var(--ow-heading)] sm:text-[0.95rem] sm:tracking-[0.12em]">
            <a href="#dabrowszczacy" className="hero-text-cta">
              Kim byli Dąbrowszczacy?
            </a>
            <span aria-hidden className="text-[var(--ow-gray)]">
              ||
            </span>
            <a href="#co-robimy" className="hero-text-cta">
              Zobacz, co robimy
            </a>
          </div>
        </div>
      </div>

      {/* Zdjęcie = atmosfera, nie podium pod literami */}
      <div className="hero-photo relative w-full">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 z-10 h-px bg-[var(--ow-accent)]"
        />
        <div className="relative h-[min(48svh,28rem)] w-full sm:h-[min(52svh,32rem)]">
          <Image
            src="/brand/hero-bg-march.jpg"
            alt="Archiwalne zdjęcie marszu — atmosfera historyczna"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_35%]"
          />
        </div>
      </div>

      <span id="co-robimy" className="absolute bottom-0 left-0 h-0 w-0" />
    </section>
  );
}
