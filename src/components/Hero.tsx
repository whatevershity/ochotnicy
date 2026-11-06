import Image from "next/image";

const quote = "„Jeśli padnie Madryt, padnie też Warszawa”";

const purpose =
  "Upowszechniamy wiedzę historyczną i działamy na rzecz pamięci o osobach, organizacjach i ruchach wykluczonych z dominującej narracji — w tym o Dąbrowszczakach.";

export function Hero() {
  return (
    <section
      aria-label="Wprowadzenie"
      className="hero relative isolate flex h-[100svh] max-h-[100svh] w-full overflow-hidden"
    >
      <Image
        src="/brand/hero-dabrowszczacy.jpg"
        alt="Dąbrowszczacy — historyczne zdjęcie archiwalne"
        fill
        priority
        sizes="100vw"
        className="hero-bg-motion object-cover object-center"
      />
      <div aria-hidden className="absolute inset-0 bg-[var(--ow-navy)]/70" />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-[var(--ow-navy)]/50 via-transparent to-[var(--ow-navy)]/35"
      />

      <div className="relative z-10 flex h-full w-full flex-col px-[var(--space-section-x)] pb-[clamp(2rem,8svh,4rem)] pt-[clamp(1.5rem,5svh,2.5rem)]">
        <div className="hero-stagger-1 mx-auto w-full max-w-6xl">
          <Image
            src="/brand/logo-white.png"
            alt="Logo Stowarzyszenia Ochotnicy Wolności"
            width={160}
            height={163}
            priority
            className="hero-logo h-auto w-auto"
          />
        </div>

        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end">
          <p className="hero-stagger-2 hero-quote max-w-xl text-pretty font-normal italic text-white/65">
            {quote}
          </p>

          <h1 className="hero-stagger-3 hero-title mt-[clamp(1.25rem,3.5svh,2rem)] max-w-3xl text-balance font-semibold uppercase text-white">
            Stowarzyszenie
            <br />
            Ochotnicy Wolności
          </h1>

          <p className="hero-stagger-4 hero-purpose mt-[clamp(1.1rem,3svh,1.65rem)] max-w-[34rem] text-pretty font-normal text-white/85">
            {purpose}
          </p>

          <a
            href="#dabrowszczacy"
            className="hero-stagger-5 hero-text-link mt-[clamp(1.75rem,5svh,2.75rem)] self-start"
          >
            <span>Czytaj dalej</span>
            <span aria-hidden className="hero-text-link__arrow">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
