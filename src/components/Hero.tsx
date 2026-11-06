import Image from "next/image";

const quote = "„Jeśli padnie Madryt, padnie też Warszawa”";

const purpose =
  "Celem Stowarzyszenia Ochotnicy Wolności jest upowszechnianie wiedzy historycznej, działanie na rzecz przywracania pamięci o osobach, organizacjach i ruchach wykluczonych z dominującej narracji historycznej, dbanie o miejsca pamięci oraz budowanie pola do dyskusji na temat pamięci historycznej.";

export function Hero() {
  return (
    <section
      aria-label="Wprowadzenie"
      className="hero relative isolate flex h-[100svh] max-h-[100svh] w-full items-center justify-center overflow-hidden"
    >
      <Image
        src="/brand/hero-dabrowszczacy.jpg"
        alt="Dąbrowszczacy — historyczne zdjęcie archiwalne"
        fill
        priority
        sizes="100vw"
        className="hero-bg-motion object-cover object-center"
      />

      <div aria-hidden className="absolute inset-0 bg-[var(--ow-navy)]/55" />

      <div className="relative z-10 flex h-full w-full max-w-[48rem] flex-col items-center justify-center px-[var(--space-section-x)] py-[clamp(1.25rem,5svh,3rem)] text-center">
        <div className="hero-copy-motion flex w-full flex-col items-center">
          <Image
            src="/brand/logo-white.png"
            alt="Logo Stowarzyszenia Ochotnicy Wolności"
            width={220}
            height={224}
            priority
            className="hero-logo h-auto w-auto"
          />

          <p className="hero-quote mt-[clamp(1.35rem,3.8svh,1.9rem)] max-w-[36rem] text-pretty font-normal italic text-white/80">
            {quote}
          </p>

          <h1 className="hero-title mt-[clamp(1.75rem,5svh,2.9rem)] text-balance font-semibold uppercase tracking-[0.06em] text-white">
            Stowarzyszenie
            <br />
            Ochotnicy Wolności
          </h1>

          <p className="hero-purpose mt-[clamp(1.45rem,4.3svh,2.1rem)] max-w-[44rem] text-pretty font-normal text-white/88">
            {purpose}
          </p>

          <a
            href="#dabrowszczacy"
            className="hero-text-link hero-cta-enter mt-[clamp(2.25rem,6.5svh,3.6rem)]"
          >
            <span>Poznaj historię</span>
            <span aria-hidden className="hero-text-link__arrow">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
