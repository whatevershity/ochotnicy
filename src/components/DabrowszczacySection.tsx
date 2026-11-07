import { AsymmetricGallery } from "@/components/AsymmetricGallery";
import { Reveal } from "@/components/Reveal";

const BODY = [
  "W lipcu 1936 roku w Hiszpanii wybuchła wojna domowa. Przeciw Republice stanął bunt generała Franco — starcie faszyzmu z siłami broniącymi demokracji i reform społecznych.",
  "Na pomoc ruszyli ochotnicy z całego świata. Wśród kilku tysięcy Polaków w Brygadach Międzynarodowych największą jednostką była brygada imienia Jarosława Dąbrowskiego. Od jego nazwiska nazwano ich Dąbrowszczakami.",
  "Walczyli pod Madrytem, nad Jaramą, pod Guadalajarą, Brunete i nad Ebro. Wielu powtarzało: „Jeśli padnie Madryt, padnie też Warszawa”.",
  "Byli robotnikami, emigrantami, ludźmi lewicy. Po wojnie większość nie mogła wrócić do Polski — pozbawiono ich obywatelstwa. Ich historia zasługuje na pamięć.",
] as const;

export function DabrowszczacySection() {
  return (
    <section
      id="dabrowszczacy"
      aria-labelledby="dabrowszczacy-heading"
      className="relative isolate overflow-x-clip bg-[var(--ow-surface)] scroll-mt-8"
    >
      {/* Równe marginesy L/P + wyśrodkowany blok (jak na szkicu), miara jak treść hero */}
      <div className="w-full px-[clamp(2rem,7vw,6rem)] py-[clamp(4.5rem,10svh,7.5rem)]">
        <div className="mx-auto w-full max-w-4xl">
          <AsymmetricGallery />

          <Reveal className="mt-[clamp(2.25rem,5vw,3.5rem)]">
            <h2
              id="dabrowszczacy-heading"
              className="text-balance text-center text-[clamp(1.65rem,3.6vw,2.75rem)] font-semibold uppercase leading-[1.12] tracking-[0.04em] text-[var(--ow-heading)]"
            >
              Kim byli Dąbrowszczacy?
            </h2>
          </Reveal>

          <div className="mt-[clamp(1.35rem,3vw,2rem)] space-y-5 text-pretty text-[clamp(0.95rem,1.35vw,1.08rem)] leading-[1.75] text-[var(--ow-text)]">
            {BODY.map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 24)} delay={70 + index * 70}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
