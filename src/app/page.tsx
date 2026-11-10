import { DabrowszczacySection } from "@/components/DabrowszczacySection";
import { ManifestSection } from "@/components/ManifestSection";
import { NewsSection } from "@/components/NewsSection";
import { SectionThree } from "@/components/SectionThree";
import { SiteFooter } from "@/components/SiteFooter";

export default function Home() {
  return (
    <main className="relative flex w-full max-w-[100vw] flex-1 flex-col overflow-x-clip bg-[#fafaf7]">
      {/* Hero v1 ukryty — plik zostaje w src/components/Hero.tsx */}
      <ManifestSection />
      <DabrowszczacySection />
      <SectionThree />
      <NewsSection />
      <SiteFooter />
    </main>
  );
}
