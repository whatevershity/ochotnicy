import Image from "next/image";

/**
 * Sekcja centralna — wszystko na środku (jak London Gallery Weekend).
 */
export function ManifestSection() {
  return (
    <section
      aria-labelledby="manifest-heading"
      className="manifest relative isolate grid min-h-[100svh] w-full max-w-[100vw] place-items-center overflow-x-clip bg-[#fafaf7]"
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

      <div className="manifest__grid relative z-10 w-full px-[clamp(1.25rem,5vw,3.5rem)] py-[clamp(6.5rem,16svh,11rem)] sm:py-[clamp(7.5rem,18svh,12rem)]">
        <div className="manifest__eyebrow relative mb-[clamp(3.25rem,7vw,5rem)]">
          <Image
            src="/brand/logo-mark.png"
            alt=""
            width={120}
            height={120}
            className="manifest__mark pointer-events-none absolute object-contain opacity-30"
            aria-hidden
          />
          <p className="manifest__eyebrow-text relative z-10">
            Upowszechnianie wiedzy historycznej
          </p>
        </div>

        <h1 id="manifest-heading" className="manifest__title">
          <span className="block">Stowarzyszenie</span>
          <span className="manifest__title-line block">Ochotnicy Wolności</span>
        </h1>

        <p className="manifest__rule" aria-hidden>
          —
        </p>

        <p className="manifest__red">
          Działamy na rzecz przywracania pamięci
        </p>

        <p className="manifest__note">
          — o osobach, organizacjach i ruchach wykluczonych z dominującej
          narracji historycznej
        </p>
      </div>
    </section>
  );
}
