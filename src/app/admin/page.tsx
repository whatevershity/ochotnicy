import Link from "next/link";
import { connection } from "next/server";
import { headers } from "next/headers";
import { getIdentity } from "../../../cursor/identity";
import { AdminPostForm } from "@/components/AdminPostForm";

export const metadata = {
  title: "Dodaj wpis — Ochotnicy Wolności",
  robots: { index: false, follow: false },
};

/** Panel wymaga identity / headers — nie prerenderuj. */
export const instant = false;

export default async function AdminPage() {
  await connection();
  const headerList = await headers();
  const identity = await getIdentity(headerList);

  if (!identity.verified || identity.kind !== "person") {
    return (
      <main className="admin-page">
        <div className="admin-page__inner">
          <h1 className="admin-page__title">Dodaj aktualność</h1>
          <p className="admin-page__lead">
            Ta strona jest tylko dla osób zalogowanych do aplikacji. Otwórz ją
            po zalogowaniu w Cursor (aplikacja prywatna).
          </p>
          <p className="news-page__back">
            <Link href="/">← Strona główna</Link>
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="admin-page">
      <div className="admin-page__inner">
        <p className="news-page__back">
          <Link href="/">← Strona główna</Link>
        </p>
        <header className="admin-page__header">
          <p className="news__eyebrow">Panel</p>
          <h1 className="admin-page__title">Dodaj aktualność</h1>
          <p className="admin-page__lead">
            Wpisz tytuł, datę i treść, ewentualnie dodaj zdjęcie — i kliknij
            „Opublikuj”. Bez plików Markdown.
          </p>
        </header>
        <AdminPostForm defaultDate={new Date().toISOString().slice(0, 10)} />
      </div>
    </main>
  );
}
