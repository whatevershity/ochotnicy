import { connection } from "next/server";
import { NewsPostCard } from "@/components/NewsPostCard";
import { SiteFooter } from "@/components/SiteFooter";
import { getAllAktualnosci } from "@/lib/aktualnosci";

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
        <header className="home-head">
          <div className="home-head__bar">
            <h1 className="home-head__title">Aktualności</h1>
          </div>
        </header>

        {posts.length === 0 ? (
          <p className="news__empty">Brak aktualności.</p>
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
      <SiteFooter />
    </main>
  );
}
