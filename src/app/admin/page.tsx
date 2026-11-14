import Link from "next/link";
import { connection } from "next/server";
import { cookies, headers } from "next/headers";
import { getIdentity } from "../../../cursor/identity";
import { AdminPostForm } from "@/components/AdminPostForm";
import {
  adminPasswordConfigured,
  adminWritesAllowed,
  isAdminCookieHeader,
  isHostedApp,
} from "@/lib/admin-auth";

export const metadata = {
  title: "Dodaj wpis — Ochotnicy Wolności",
  robots: { index: false, follow: false },
};

export const instant = false;

export default async function AdminPage() {
  await connection();
  const h = await headers();
  const viewer = await getIdentity(h);

  if (!viewer.verified || viewer.kind !== "person") {
    return (
      <main className="admin-page">
        <div className="admin-page__inner">
          <header className="home-head admin-page__head">
            <div className="home-head__bar">
              <h1 className="home-head__title">Dodaj aktualność</h1>
            </div>
          </header>
          <p className="admin-page__lead">
            Ta strona jest tylko dla osób zalogowanych do aplikacji.
          </p>
          <p className="post__back">
            <Link className="post__back-link" href="/">
              Wróć na stronę główną
            </Link>
          </p>
        </div>
      </main>
    );
  }

  if (!adminWritesAllowed()) {
    return (
      <main className="admin-page">
        <div className="admin-page__inner">
          <header className="home-head admin-page__head">
            <div className="home-head__bar">
              <h1 className="home-head__title">Dodaj aktualność</h1>
            </div>
          </header>
          <p className="admin-page__lead">
            Panel jest wyłączony: brak skonfigurowanego hasła administratora.
          </p>
          <p className="post__back">
            <Link className="post__back-link" href="/">
              Wróć na stronę główną
            </Link>
          </p>
        </div>
      </main>
    );
  }

  const jar = await cookies();
  const cookieHeader = jar
    .getAll()
    .map((c) => `${c.name}=${encodeURIComponent(c.value)}`)
    .join("; ");
  const needsPassword =
    (adminPasswordConfigured() || isHostedApp()) &&
    !isAdminCookieHeader(cookieHeader || null, viewer.sub);

  return (
    <main className="admin-page">
      <div className="admin-page__inner">
        <p className="post__back">
          <Link className="post__back-link" href="/">
            Wróć na stronę główną
          </Link>
        </p>
        <header className="home-head admin-page__head">
          <div className="home-head__bar">
            <h1 className="home-head__title">Dodaj aktualność</h1>
          </div>
        </header>
        <AdminPostForm
          defaultDate={new Date().toISOString().slice(0, 10)}
          needsPassword={needsPassword}
        />
      </div>
    </main>
  );
}
