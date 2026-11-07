import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <main className="flex min-h-full flex-1 flex-col bg-white">
      <Hero />
      {/* Kotwica docelowa dla „Czytaj dalej” — kolejne sekcje dojdą później */}
      <div id="dabrowszczacy" className="h-px scroll-mt-8" aria-hidden />
    </main>
  );
}
