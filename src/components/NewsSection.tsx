import { NewsSectionClient } from "@/components/NewsSectionClient";
import { getPagedAktualnosci } from "@/lib/aktualnosci";

const HOME_COUNT = 6;
const HOME_MOBILE_COUNT = 3;

/**
 * Sekcja home — jedna lista Aktualności.
 */
export async function NewsSection() {
  const all = (await getPagedAktualnosci()).filter(
    (p) => p.slug !== "wpis-z-panelu",
  );

  return (
    <NewsSectionClient
      desktop={all.slice(0, HOME_COUNT)}
      mobile={all.slice(0, HOME_MOBILE_COUNT)}
    />
  );
}
