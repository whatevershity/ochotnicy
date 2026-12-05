import { connection } from "next/server";
import { AdminGlossaryForm } from "@/components/AdminGlossaryForm";
import { AdminPostForm } from "@/components/AdminPostForm";
import { adminWritesAllowed, isAdminOpenAccess } from "@/lib/admin-auth";

export const metadata = {
  title: "Dodaj — Ochotnicy Wolności",
  robots: { index: false, follow: false },
};

export const instant = false;

/** Panel dodawania wpisów — hasło z ADMIN_PASSWORD. */
export default async function AdminPage() {
  await connection();

  if (!adminWritesAllowed()) {
    return (
      <main className="admin-page">
        <div className="admin-page__inner">
          <p className="admin-page__lead">
            Panel jest wyłączony: brak skonfigurowanego hasła administratora
            (ustaw ADMIN_PASSWORD w Vercel).
          </p>
        </div>
      </main>
    );
  }

  const needsPassword = !isAdminOpenAccess();

  return (
    <main className="admin-page">
      <div className="admin-page__inner">
        <AdminPostForm
          defaultDate={new Date().toISOString().slice(0, 10)}
          needsPassword={needsPassword}
        >
          <AdminGlossaryForm />
        </AdminPostForm>
      </div>
    </main>
  );
}
