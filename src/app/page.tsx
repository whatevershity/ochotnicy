import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />

      {/* Kotwica pod CTA — kolejne sekcje one-pagera dojdą później */}
      <section
        id="wiecej"
        className="scroll-mt-8 bg-[var(--ow-bg)] px-5 py-20 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[40rem]">
          <h2 className="text-2xl font-medium tracking-tight text-[var(--ow-heading)] sm:text-3xl">
            Więcej wkrótce
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--ow-text)] sm:text-lg sm:leading-8">
            Tu pojawią się kolejne części strony — aktualności, projekty i
            kampania — w czytelnej kolejności.
          </p>
        </div>
      </section>
    </main>
  );
}
