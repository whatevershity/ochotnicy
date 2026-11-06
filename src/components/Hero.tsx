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

      <div className="relative z-10 flex h-full w-full max-w-[42rem] flex-col items-center justify-center px-[clamp(1.25rem,4vw,3rem)] py-[clamp(1.25rem,5svh,3rem)] text-center">
        <div className="hero-copy-motion flex w-full flex-col items-center gap-[clamp(0.85rem,3svh,1.75rem)]">
          <Image
            src="/brand/logo-white.png"
            alt="Logo Stowarzyszenia Ochotnicy Wolności"
            width={220}
            height={224}
            priority
            className="hero-logo h-auto w-auto"
          />

          <p className="hero-quote max-w-[34rem] text-pretty font-medium italic text-white/95">
            {quote}
          </p>

          <h1 className="hero-title text-balance font-medium uppercase tracking-[0.04em] text-white">
            Stowarzyszenie
            <br />
            Ochotnicy Wolności
          </h1>

          <p className="hero-purpose max-w-[36rem] text-pretty font-normal text-white/88">
            {purpose}
          </p>

          <a
            href="#wiecej"
            className="hero-cta inline-flex items-center justify-center bg-[var(--ow-accent-dark)] px-[clamp(1.25rem,3vw,2.25rem)] font-medium tracking-wide text-white transition-[background-color,transform] duration-200 hover:bg-[var(--ow-accent-light)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:translate-y-px"
          >
            Dowiedz się więcej
          </a>
        </div>
      </div>
    </section>
  );
}
