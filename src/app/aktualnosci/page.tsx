import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import {
  formatAktualnoscDate,
  getAllAktualnosci,
  layoutForIndex,
} from "@/lib/aktualnosci";
import { firstSentences, hasMoreAfter } from "@/lib/excerpt";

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
          <ul className="news-list">
            {posts.map((post, index) => {
              const layout = layoutForIndex(index);
              const isArtykul = post.kind === "artykul";
              const source = (post.excerpt || post.body).replace(/\s+/g, " ").trim();
              const teaser = firstSentences(source, 2);
              const more =
                !post.listOnly &&
                (hasMoreAfter(source, teaser) ||
                  post.body.replace(/\s+/g, " ").trim().length >
                    teaser.length + 24);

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
                      width={900}
                      height={675}
                      className="news-list__img"
                      sizes="(max-width: 768px) 90vw, 280px"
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
                  <div className="news-list__copy-top">
                    <div className="news-list__meta">
                      {isArtykul ? (
                        <span className="news__date news__date--kind">
                          Artykuł
                        </span>
                      ) : (
                        <time className="news__date" dateTime={post.date}>
                          {formatAktualnoscDate(post.date)}
                        </time>
                      )}
                    </div>
                    <h2 className="news-list__title">{post.title}</h2>
                    {post.listOnly ? (
                      <div className="news-list__inline-body">
                        {post.body.split(/\n\n+/).map((para) => (
                          <p key={para.slice(0, 40)}>{para}</p>
                        ))}
                      </div>
                    ) : teaser ? (
                      <p className="news-list__excerpt">{teaser}</p>
                    ) : null}
                  </div>
                  {more ? (
                    <span className="news-list__more">czytaj dalej</span>
                  ) : null}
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
