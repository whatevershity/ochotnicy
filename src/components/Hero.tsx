import Image from "next/image";

const quote = "„Jeśli padnie Madryt, padnie też Warszawa”";

const purpose =
  "Celem Stowarzyszenia Ochotnicy Wolności jest upowszechnianie wiedzy historycznej, działanie na rzecz przywracania pamięci o osobach, organizacjach i ruchach wykluczonych z dominującej narracji historycznej, dbanie o miejsca pamięci oraz budowanie pola do dyskusji na temat pamięci historycznej.";

export function Hero() {
  return (
    <section
      aria-label="Wprowadzenie"
      className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      <Image
        src="/brand/hero-dabrowszczacy.jpg"
        alt="Dąbrowszczacy — historyczne zdjęcie archiwalne"
        fill
        priority
        sizes="100vw"
        className="hero-bg-motion object-cover object-center"
      />

      {/* Overlay jak na starej stronie: navy ~55% — mniej koloru, więcej czytelności */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[var(--ow-navy)]/55"
      />

      <div className="relative z-10 flex w-full flex-col items-center px-5 py-16 text-center sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="hero-copy-motion flex w-full max-w-[42rem] flex-col items-center">
          <Image
            src="/brand/logo-white.png"
            alt="Logo Stowarzyszenia Ochotnicy Wolności"
            width={220}
            height={224}
            priority
            className="h-auto w-[9.5rem] sm:w-[12rem] md:w-[14rem] lg:w-[15.5rem]"
          />

          <p className="mt-8 max-w-[34rem] text-pretty text-lg font-medium italic leading-snug text-white/95 sm:mt-10 sm:text-xl md:text-2xl md:leading-snug">
            {quote}
          </p>

          <h1 className="mt-6 text-balance text-[1.65rem] font-medium leading-[1.2] tracking-tight text-white sm:mt-7 sm:text-3xl md:text-4xl md:leading-[1.15] lg:text-[2.75rem]">
            Stowarzyszenie Ochotnicy Wolności
          </h1>

          <p className="mt-5 max-w-[36rem] text-pretty text-base font-normal leading-relaxed text-white/88 sm:mt-6 sm:text-lg sm:leading-8">
            {purpose}
          </p>

          <a
            href="#wiecej"
            className="hero-cta mt-8 inline-flex min-h-12 items-center justify-center bg-[var(--ow-accent-dark)] px-8 text-sm font-medium tracking-wide text-white transition-[background-color,transform] duration-200 hover:bg-[var(--ow-accent-light)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:translate-y-px sm:mt-10 sm:min-h-[3.25rem] sm:px-9 sm:text-base"
          >
            Dowiedz się więcej
          </a>
        </div>
      </div>
    </section>
  );
}
