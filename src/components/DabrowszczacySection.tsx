import Image from "next/image";
import { Reveal } from "@/components/Reveal";

const paragraphs = [
  "W lipcu 1936 roku w Hiszpanii wybuchła wojna domowa. Przeciw Republice stanął bunt generała Franco — starcie faszyzmu z siłami broniącymi demokracji i reform społecznych.",
  "__dabrowszczacy__",
  "Walczyli pod Madrytem, nad Jaramą, pod Guadalajarą, Brunete i nad Ebro. Wielu powtarzało: „Jeśli padnie Madryt, padnie też Warszawa”.",
  "Byli robotnikami, emigrantami, ludźmi lewicy. Po wojnie większość nie mogła wrócić do Polski — pozbawiono ich obywatelstwa. Ich historia zasługuje na pamięć.",
] as const;

export function DabrowszczacySection() {
  return (
    <section
      id="dabrowszczacy"
      aria-labelledby="dabrowszczacy-heading"
      className="relative isolate overflow-x-clip bg-[var(--ow-navy)] scroll-mt-8"
    >
      <div className="relative mx-auto max-w-6xl px-[var(--space-section-x)] py-[clamp(7.5rem,12vw,10rem)]">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-6 xl:col-span-5">
            <h2
              id="dabrowszczacy-heading"
              className="text-balance text-4xl font-light tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]"
            >
              Dąbrowszczacy
            </h2>
            <div
              aria-hidden
              className="mt-6 h-px w-16 bg-[var(--ow-accent)] md:mt-7"
            />

            <div className="mt-10 max-w-[40rem] space-y-6 text-pretty text-base leading-[1.7] text-white/84 md:mt-12 md:space-y-7 md:text-[1.05rem] md:leading-[1.75] lg:max-w-[38rem]">
              {paragraphs.map((paragraph, index) => (
                <Reveal key={`${index}-${paragraph.slice(0, 20)}`} delay={90 + index * 70}>
                  <p>
                    {paragraph === "__dabrowszczacy__" ? (
                      <>
                        Na pomoc ruszyli ochotnicy z całego świata. Wśród kilku
                        tysięcy Polaków w Brygadach Międzynarodowych największą
                        jednostką była brygada imienia Jarosława Dąbrowskiego.
                        Od jego nazwiska nazwano ich{" "}
                        <span className="font-medium text-[var(--ow-accent-light)]">
                          Dąbrowszczakami
                        </span>
                        .
                      </>
                    ) : (
                      paragraph
                    )}
                  </p>
                </Reveal>
              ))}
            </div>
          </Reveal>

          <Reveal
            delay={120}
            className="relative lg:col-span-6 xl:col-span-7 lg:mt-8"
          >
            <div className="relative aspect-[4/5] w-full max-w-xl lg:ml-auto lg:max-w-none lg:translate-x-8 xl:translate-x-16 lg:aspect-[5/6]">
              <Image
                src="/brand/hero-dabrowszczacy.jpg"
                alt="Archiwalne zdjęcie Dąbrowszczaków"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover object-center grayscale"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[var(--ow-navy)]/25"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
