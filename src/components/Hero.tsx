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

      <div className="relative z-10 flex h-full w-full max-w-[48rem] flex-col items-center justify-center px-[clamp(1.25rem,4vw,3rem)] py-[clamp(1rem,4svh,2.5rem)] text-center">
        <div className="hero-copy-motion flex w-full flex-col items-center">
          <Image
            src="/brand/logo-white.png"
            alt="Logo Stowarzyszenia Ochotnicy Wolności"
            width={220}
            height={224}
            priority
            className="hero-logo h-auto w-auto"
          />

          {/* Cytat: element wspierający, nie konkuruje z H1 */}
          <p className="hero-quote mt-[clamp(1.2rem,3.5svh,1.75rem)] max-w-[36rem] text-pretty font-normal italic text-white/80">
            {quote}
          </p>

          {/* Tytuł: dominanta hierarchii — wyraźnie większy odstęp przed nim */}
          <h1 className="hero-title mt-[clamp(1.6rem,4.75svh,2.75rem)] text-balance font-semibold uppercase tracking-[0.06em] text-white">
            Stowarzyszenie
            <br />
            Ochotnicy Wolności
          </h1>

          <p className="hero-purpose mt-[clamp(1.3rem,4svh,1.95rem)] max-w-[44rem] text-pretty font-normal text-white/88">
            {purpose}
          </p>

          <a
            href="#wiecej"
            className="hero-cta mt-[clamp(2.1rem,6.2svh,3.4rem)] inline-flex items-center justify-center rounded-full bg-[var(--ow-accent-dark)] px-[clamp(1.25rem,3vw,2.25rem)] font-medium tracking-wide text-white transition-[background-color,transform] duration-200 hover:bg-[var(--ow-accent-light)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:translate-y-px"
          >
            Dowiedz się więcej
          </a>
        </div>
      </div>
    </section>
  );
}
