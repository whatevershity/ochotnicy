import { DabrowszczacySection } from "@/components/DabrowszczacySection";
import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <DabrowszczacySection />
    </main>
  );
}
