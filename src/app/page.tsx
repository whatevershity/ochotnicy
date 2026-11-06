import { DabrowszczacySection } from "@/components/DabrowszczacySection";
import { Hero } from "@/components/Hero";
import { NewsSection } from "@/components/NewsSection";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <DabrowszczacySection />
      <NewsSection />
    </main>
  );
}
