import Image from "next/image";

/**
 * Sekcja centralna — pełny viewport, kompozycja na środku (lekko podniesiona).
 */
export function ManifestSection() {
  return (
    <section
      aria-labelledby="manifest-heading"
      className="manifest relative isolate grid h-[100svh] w-screen max-w-[100vw] place-items-center overflow-x-clip bg-[#fafaf7]"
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

      <div className="manifest__grid relative z-10 w-full px-[clamp(1.25rem,5vw,3.5rem)]">
        <div className="manifest__eyebrow">
          <Image
            src="/brand/logo-mark.png"
            alt=""
            width={160}
            height={160}
            className="manifest__mark pointer-events-none absolute object-contain"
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

        <hr className="manifest__rule" aria-hidden />

        <p className="manifest__lead">
          <span className="manifest__lead-a">
            Działamy na rzecz przywracania pamięci o osobach, organizacjach
          </span>
          <span className="manifest__lead-b">
            i ruchach wykluczonych z dominującej narracji historycznej
          </span>
        </p>
      </div>
    </section>
  );
}
