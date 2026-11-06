import Image from "next/image";

const purpose =
  "Celem Stowarzyszenia Ochotnicy Wolności jest upowszechnianie wiedzy historycznej, działanie na rzecz przywracania pamięci o osobach, organizacjach i ruchach wykluczonych z dominującej narracji historycznej, dbanie o miejsca pamięci oraz budowanie pola do dyskusji na temat pamięci historycznej.";

export function Hero() {
  return (
    <section
      aria-label="Wprowadzenie"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      <Image
        src="/brand/hero-mural.png"
        alt="Mural upamiętniający Dąbrowszczaków"
        fill
        priority
        sizes="100vw"
        className="hero-bg-motion object-cover object-center"
      />

      {/* Gradient tylko dla czytelności — nie karty, nie nakładki-badge */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-[rgba(1,22,39,0.88)] via-[rgba(1,22,39,0.72)] to-[rgba(1,22,39,0.35)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-[rgba(1,22,39,0.55)] via-transparent to-[rgba(1,22,39,0.25)]"
      />

      <header className="relative z-10 flex items-center px-5 pt-6 sm:px-8 lg:px-12 lg:pt-8">
        <a
          href="/"
          className="inline-flex items-center gap-3 rounded-sm outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          <Image
            src="/brand/logo-white.png"
            alt=""
            width={48}
            height={49}
            className="h-10 w-10 sm:h-12 sm:w-12"
            priority
          />
          <span className="sr-only">Stowarzyszenie Ochotnicy Wolności</span>
        </a>
      </header>

      <div className="relative z-10 flex flex-1 flex-col justify-center px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="hero-copy-motion mx-auto w-full max-w-[40rem] self-start lg:mx-0 lg:max-w-[38rem]">
          <h1 className="text-balance text-[1.85rem] font-bold leading-[1.15] tracking-tight text-white sm:text-4xl md:text-[2.65rem] lg:text-[3.15rem] lg:leading-[1.1]">
            Stowarzyszenie Ochotnicy Wolności
          </h1>

          <p className="mt-6 max-w-[36rem] text-pretty text-base leading-relaxed text-white/90 sm:mt-8 sm:text-lg sm:leading-8">
            {purpose}
          </p>

          <div className="mt-9 sm:mt-11">
            <a
              href="#wiecej"
              className="hero-cta inline-flex min-h-12 items-center justify-center bg-[var(--ow-accent)] px-7 text-sm font-bold tracking-wide text-white transition-[background-color,transform] duration-200 hover:bg-[var(--ow-accent-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:translate-y-px sm:min-h-[3.25rem] sm:px-8 sm:text-base"
            >
              Dowiedz się więcej
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
