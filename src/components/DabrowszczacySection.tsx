import Image from "next/image";
import { Reveal } from "@/components/Reveal";

const paragraphs = [
  "W lipcu 1936 roku w Hiszpanii doszło do buntu wojskowego generała Francisco Franco przeciwko legalnemu rządowi Republiki. Wojna domowa szybko stała się starciem faszyzmu z siłami, które stanęły w obronie demokracji i reform społecznych.",
  "Na pomoc Republice ruszyli ochotnicy z całego świata. Wśród nich znalazło się kilka tysięcy Polaków, którzy walczyli w Brygadach Międzynarodowych. Największą polską jednostką był batalion (a później brygada) imienia Jarosława Dąbrowskiego – generała z czasów Komuny Paryskiej. Od jego nazwiska polskich interbrygadzistów zaczęto nazywać Dąbrowszczakami.",
  "Walczyli w najważniejszych bitwach wojny: w obronie Madrytu, nad rzeką Jarama, pod Guadalajarą, pod Brunete i nad Ebro. Wielu z nich powtarzało wtedy: „Jeśli padnie Madryt, padnie też Warszawa”.",
  "Byli robotnikami, emigrantami, ludźmi lewicy różnych odcieni. Po wojnie większość z nich nie mogła wrócić do Polski – rząd II RP pozbawił ich obywatelstwa. Ich historia przez lata była spychana na margines. My uważamy, że zasługuje na pamięć.",
] as const;

export function DabrowszczacySection() {
  return (
    <section
      id="dabrowszczacy"
      aria-labelledby="dabrowszczacy-heading"
      className="relative isolate mt-[clamp(6.25rem,12vw,8.75rem)] scroll-mt-8 overflow-hidden"
    >
      <Image
        src="/brand/hero-dabrowszczacy.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center opacity-40"
        aria-hidden
      />
      <div aria-hidden className="absolute inset-0 bg-[var(--ow-navy)]/88" />

      <div className="relative z-10 px-[var(--space-section-x)] py-24 md:py-32">
        <Reveal className="mx-auto max-w-3xl text-center">
          <div
            aria-hidden
            className="mx-auto mb-8 h-1 w-12 bg-[var(--ow-accent)] md:mb-10"
          />

          <h2
            id="dabrowszczacy-heading"
            className="text-balance text-3xl font-medium tracking-tight text-white md:text-4xl"
          >
            Kim byli Dąbrowszczacy?
          </h2>

          <div className="mt-10 space-y-7 text-pretty text-base leading-[1.7] text-white/88 md:mt-12 md:space-y-8 md:text-lg md:leading-[1.7]">
            {paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 32)} delay={80 + index * 70}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
