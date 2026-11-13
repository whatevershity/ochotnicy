import Link from "next/link";
import { connection } from "next/server";
import { AktualnosciTabs } from "@/components/AktualnosciTabs";
import { getAllAktualnosci } from "@/lib/aktualnosci";

/** Wersja pozioma (lista wierszy) zapisana w: `@/components/AktualnosciListPoziom` */

export const metadata = {
  title: "Aktualności — Stowarzyszenie Ochotnicy Wolności",
  description: "Najnowsze działania, upamiętnienia i wydarzenia stowarzyszenia.",
};

export const instant = false;

export default async function AktualnosciPage() {
  await connection();
  const posts = (await getAllAktualnosci()).filter(
    (p) => p.slug !== "wpis-z-panelu",
  );
  const aktualnosci = posts.filter((p) => p.kind !== "artykul");
  const artykuly = posts.filter((p) => p.kind === "artykul");

  return (
    <main className="news-page">
      <div className="news-page__inner news-page__inner--list">
        <p className="news-page__back">
          <Link href="/">← Strona główna</Link>
        </p>
        <AktualnosciTabs aktualnosci={aktualnosci} artykuly={artykuly} />
      </div>
    </main>
  );
}
