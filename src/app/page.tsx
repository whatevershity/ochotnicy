import { DabrowszczacySection } from "@/components/DabrowszczacySection";
import { ManifestSection } from "@/components/ManifestSection";

export default function Home() {
  return (
    <main className="flex w-full max-w-[100vw] flex-1 flex-col bg-white">
      {/* Hero v1 ukryty — plik zostaje w src/components/Hero.tsx */}
      <ManifestSection />
      <DabrowszczacySection />
    </main>
  );
}
