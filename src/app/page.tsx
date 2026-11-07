import { DabrowszczacySection } from "@/components/DabrowszczacySection";
import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <main className="flex w-full max-w-[100vw] flex-1 flex-col bg-white">
      <Hero />
      <DabrowszczacySection />
    </main>
  );
}
