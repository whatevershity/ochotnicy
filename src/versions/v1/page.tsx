/** Archived snapshot — Wersja 1 page composition. Not the live route. */
import { DabrowszczacySectionV1 } from "./DabrowszczacySection";
import { HeroV1 } from "./Hero";

export default function HomeV1() {
  return (
    <main className="flex w-full max-w-[100vw] flex-1 flex-col bg-white">
      <HeroV1 />
      <DabrowszczacySectionV1 />
    </main>
  );
}
