import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { PROJEKTY } from "@/lib/projekty";

export const metadata = {
  title: "Nasze projekty — Stowarzyszenie Ochotnicy Wolności",
  description:
    "Mural, dziennik, obchody, kwerendy, koszulki, archiwum — projekty Stowarzyszenia Ochotnicy Wolności.",
};

export default function ProjektyIndexPage() {
  return (
    <main className="projekty-index">
      <div className="projekty-index__inner">
        <header className="home-head">
          <div className="home-head__bar">
            <h1 className="home-head__title">Nasze projekty</h1>
          </div>
        </header>

        <ul className="projekty-m__rows" aria-label="Wszystkie projekty">
          {PROJEKTY.map((project) => (
            <li key={project.id} className="projekty-m__row">
              <Link
                href={`/projekty/${project.id}`}
                className="projekty-m__row-link"
              >
                <span className="projekty-m__row-thumb" aria-hidden>
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt=""
                      fill
                      className={`projekty-m__row-img${
                        project.imageFit === "contain"
                          ? " projekty__img--contain"
                          : ""
                      }`}
                      sizes="9rem"
                      unoptimized
                    />
                  ) : (
                    <span className="projekty__media-empty" />
                  )}
                </span>
                <span className="projekty-m__row-copy">
                  <span className="projekty-m__row-title">{project.title}</span>
                  <span className="projekty-m__row-arrow" aria-hidden>
                    <span className="projekty-m__row-arrow-label">⟶</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="post__back">
          <Link className="post__back-link" href="/#projekty">
            Wróć na stronę główną
          </Link>
        </p>
      </div>
      <SiteFooter />
    </main>
  );
}
