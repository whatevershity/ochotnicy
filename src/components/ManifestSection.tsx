import Image from "next/image";

/**
 * Sekcja wg szkicu 1: ciepłobiałe tło, wszystko do środka, grid.
 * Znak 30% za pierwszym napisem.
 */
export function ManifestSection() {
  return (
    <section
      aria-labelledby="manifest-heading"
      className="manifest relative w-full max-w-[100vw] bg-[var(--ow-paper)]"
    >
      <div className="manifest__grid mx-auto grid w-full max-w-3xl justify-items-center px-[clamp(1.5rem,5vw,3rem)] py-[clamp(4.5rem,12svh,7.5rem)] text-center">
        <div className="manifest__eyebrow relative mb-[clamp(2rem,4vw,2.75rem)] grid min-h-[5.5rem] place-items-center">
          <Image
            src="/brand/logo-mark.png"
            alt=""
            width={96}
            height={96}
            className="pointer-events-none absolute size-[4.75rem] object-contain opacity-30"
            aria-hidden
          />
          <p className="relative z-10 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#111]">
            Upowszechnianie wiedzy historycznej
          </p>
        </div>

        <h2
          id="manifest-heading"
          className="manifest__title text-balance text-[clamp(1.85rem,5vw,2.85rem)] font-bold uppercase leading-[1.05] tracking-[0.04em] text-[#111]"
        >
          <span className="block">Stowarzyszenie</span>
          <span className="block">Ochotnicy Wolności</span>
        </h2>

        <p className="my-[clamp(1.15rem,2.5vw,1.35rem)] text-[1.1rem] leading-none text-[#111]" aria-hidden>
          —
        </p>

        <p className="max-w-[28rem] text-[clamp(1.05rem,2.2vw,1.25rem)] font-normal italic leading-[1.35] text-[var(--ow-accent)]">
          Działamy na rzecz przywracania pamięci
        </p>

        <p className="mt-[clamp(1rem,2vw,1.15rem)] max-w-[28rem] text-[0.92rem] leading-[1.55] text-[#111]">
          — o osobach, organizacjach i ruchach wykluczonych z dominującej
          narracji historycznej
        </p>
      </div>
    </section>
  );
}
