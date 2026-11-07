import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <main className="flex min-h-full flex-1 flex-col bg-white">
      <Hero />
      {/* Kotwice pod linki hero — sekcje dojdą kolejno */}
      <div id="dabrowszczacy" className="h-px scroll-mt-8" aria-hidden />
      <div id="co-robimy" className="h-px scroll-mt-8" aria-hidden />
    </main>
  );
}
