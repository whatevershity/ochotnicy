import Image from "next/image";

/**
 * Sekcja centralna — układ jak London Gallery Weekend:
 * jaśniejsze tło, rozjaśnione zdjęcie w tle, duży elegancki tytuł, większe odstępy.
 */
export function ManifestSection() {
  return (
    <section
      aria-labelledby="manifest-heading"
      className="manifest relative isolate w-full max-w-[100vw] overflow-x-clip bg-[#fafaf7]"
    >
      <div className="manifest__bg absolute inset-0" aria-hidden>
        <Image
          src="/brand/manifest-bg-march.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-[0.14] brightness-[1.35] contrast-[0.92] saturate-[0.35]"
        />
        <div className="absolute inset-0 bg-[#fafaf7]/72" />
      </div>

      <div className="manifest__grid relative z-10 mx-auto grid w-full max-w-5xl justify-items-center px-[clamp(1.25rem,5vw,3.5rem)] py-[clamp(6.5rem,16svh,11rem)] text-center sm:py-[clamp(7.5rem,18svh,12rem)]">
        <div className="manifest__eyebrow relative mb-[clamp(3.25rem,7vw,5rem)] grid min-h-[4.5rem] place-items-center sm:min-h-[5.5rem]">
          <Image
            src="/brand/logo-mark.png"
            alt=""
            width={120}
            height={120}
            className="pointer-events-none absolute size-[clamp(4rem,12vw,6.5rem)] object-contain opacity-30"
            aria-hidden
          />
          <p className="relative z-10 max-w-[18rem] text-[0.65rem] font-normal uppercase tracking-[0.2em] text-[#1a1a1a] sm:max-w-none sm:text-[0.72rem] sm:tracking-[0.22em]">
            Upowszechnianie wiedzy historycznej
          </p>
        </div>

        <h1
          id="manifest-heading"
          className="manifest__title text-[clamp(2.35rem,7.5vw,4.75rem)] font-normal uppercase leading-[1.08] tracking-[0.03em] text-[#111] sm:tracking-[0.045em]"
        >
          <span className="block">Stowarzyszenie</span>
          <span className="mt-[0.12em] block whitespace-nowrap">
            Ochotnicy Wolności
          </span>
        </h1>

        <p
          className="mt-[clamp(2.25rem,5vw,3.25rem)] mb-[clamp(2rem,4.5vw,2.85rem)] text-[1.15rem] leading-none text-[#111]"
          aria-hidden
        >
          —
        </p>

        <p className="max-w-[22rem] text-[clamp(1.15rem,2.6vw,1.45rem)] font-normal italic leading-[1.4] text-[var(--ow-accent)] sm:max-w-[28rem]">
          Działamy na rzecz przywracania pamięci
        </p>

        <p className="mt-[clamp(1.75rem,4vw,2.5rem)] max-w-[20rem] text-[clamp(0.95rem,1.6vw,1.05rem)] leading-[1.65] text-[#1a1a1a] sm:max-w-[30rem]">
          — o osobach, organizacjach i ruchach wykluczonych z dominującej
          narracji historycznej
        </p>
      </div>
    </section>
  );
}
