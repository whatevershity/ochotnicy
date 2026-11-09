/** Archived snapshot — Wersja 1. Not mounted in the live app. */
import { FadingArchiveV1 } from "./FadingArchive";

const BODY = [
  "W lipcu 1936 roku w Hiszpanii wybuchła wojna domowa. Przeciw Republice stanął bunt generała Franco — starcie faszyzmu z siłami broniącymi demokracji i reform społecznych.",
  "Na pomoc ruszyli ochotnicy z całego świata. Wśród kilku tysięcy Polaków w Brygadach Międzynarodowych największą jednostką była brygada imienia Jarosława Dąbrowskiego. Od jego nazwiska nazwano ich Dąbrowszczakami.",
  "Walczyli pod Madrytem, nad Jaramą, pod Guadalajarą, Brunete i nad Ebro. Wielu powtarzało: „Jeśli padnie Madryt, padnie też Warszawa”.",
  "Byli robotnikami, emigrantami, ludźmi lewicy. Po wojnie większość nie mogła wrócić do Polski — pozbawiono ich obywatelstwa. Ich historia zasługuje na pamięć.",
] as const;

export function DabrowszczacySectionV1() {
  return (
    <section
      id="dabrowszczacy"
      aria-labelledby="dabrowszczacy-heading"
      className="relative isolate overflow-x-visible bg-[var(--ow-surface)] scroll-mt-8"
    >
      <FadingArchiveV1 />

      <div className="relative z-10 w-full px-[clamp(2rem,7vw,6rem)] py-[clamp(5rem,11svh,8.5rem)]">
        <div className="mx-auto w-full max-w-4xl">
          <div className="max-w-[34rem] lg:max-w-[36rem]">
            <h2
              id="dabrowszczacy-heading"
              className="text-balance text-[clamp(1.65rem,3.6vw,2.75rem)] font-semibold uppercase leading-[1.12] tracking-[0.04em] text-[var(--ow-heading)]"
            >
              Kim byli Dąbrowszczacy?
            </h2>

            <div className="mt-[clamp(1.35rem,3vw,2rem)] space-y-5 text-pretty text-[clamp(0.95rem,1.35vw,1.08rem)] leading-[1.75] text-[var(--ow-text)]">
              {BODY.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
