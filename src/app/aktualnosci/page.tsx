import Image from "next/image";
import Link from "next/link";
import {
  formatAktualnoscDate,
  getAllAktualnosci,
  layoutForIndex,
} from "@/lib/aktualnosci";

export const metadata = {
  title: "Aktualności — Stowarzyszenie Ochotnicy Wolności",
  description: "Najnowsze działania, upamiętnienia i wydarzenia stowarzyszenia.",
};

/** Lista łączy Markdown + bazę — nie da się jej zprerenderować na sztywno. */
export const instant = false;

export default async function AktualnosciPage() {
  const posts = await getAllAktualnosci();

  return (
    <main className="news-page">
      <div className="news-page__inner news-page__inner--list">
        <p className="news-page__back">
          <Link href="/">← Strona główna</Link>
        </p>
        <header className="news-page__header">
          <p className="news__eyebrow">Aktualności</p>
          <h1 className="news-page__title">Wszystkie aktualności</h1>
        </header>

        {posts.length === 0 ? (
          <p className="news__empty">Brak wpisów.</p>
        ) : (
          <ul className="news-list">
            {posts.map((post, index) => {
              const layout = layoutForIndex(index);
              const isArtykul = post.kind === "artykul";
              const rowClass = [
                "news-list__row",
                `news-list__row--${layout}`,
                isArtykul ? "news-list__row--artykul" : "",
                post.listOnly ? "news-list__row--inline" : "",
              ]
                .filter(Boolean)
                .join(" ");

              const media = (
                <div className="news-list__media">
                  <div className="news-list__frame">
                    <Image
                      src={post.image}
                      alt=""
                      width={720}
                      height={480}
                      className="news-list__img"
                      sizes="(max-width: 768px) 100px, 120px"
                      unoptimized={
                        post.image.startsWith("/api/") ||
                        post.image.startsWith("http")
                      }
                    />
                  </div>
                </div>
              );

              const copy = (
                <div className="news-list__copy">
                  <h2 className="news-list__title">{post.title}</h2>
                  {post.listOnly ? (
                    <div className="news-list__inline-body">
                      {post.body.split(/\n\n+/).map((para) => (
                        <p key={para.slice(0, 40)}>{para}</p>
                      ))}
                    </div>
                  ) : null}
                  <div className="news-list__meta">
                    <time className="news__date" dateTime={post.date}>
                      {formatAktualnoscDate(post.date)}
                    </time>
                    {isArtykul ? (
                      <span className="news-list__badge">Artykuł</span>
                    ) : null}
                  </div>
                </div>
              );

              return (
                <li key={post.slug} id={post.slug} className={rowClass}>
                  {post.listOnly ? (
                    <div className="news-list__link news-list__link--static">
                      {media}
                      {copy}
                    </div>
                  ) : (
                    <Link
                      href={`/aktualnosci/${post.slug}`}
                      className="news-list__link"
                    >
                      {media}
                      {copy}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </main>
  );
}
