import Link from "next/link";
import { connection } from "next/server";
import { NewsPostCard } from "@/components/NewsPostCard";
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

  return (
    <main className="news-page">
      <div className="news-page__inner news-page__inner--list">
        <p className="news-page__back">
          <Link href="/">← Strona główna</Link>
        </p>
        <header className="news-page__header">
          <h1 className="news__title">Aktualności</h1>
        </header>

        {posts.length === 0 ? (
          <p className="news__empty">Brak wpisów.</p>
        ) : (
          <ul className="news__grid news__grid--archive">
            {posts.map((post) => (
              <NewsPostCard
                key={post.slug}
                post={post}
                headingLevel="h2"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
