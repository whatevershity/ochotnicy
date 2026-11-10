import { DabrowszczacySection } from "@/components/DabrowszczacySection";
import { Hero } from "@/components/Hero";
import { ManifestSection } from "@/components/ManifestSection";

export default function Home() {
  return (
    <main className="flex w-full max-w-[100vw] flex-1 flex-col bg-white">
      <Hero />
      <ManifestSection />
      <DabrowszczacySection />
    </main>
  );
}
