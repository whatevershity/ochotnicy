"use client";

import { useState } from "react";

export function AdminPostForm({ defaultDate }: { defaultDate: string }) {
  const [status, setStatus] = useState<
    | { type: "idle" }
    | { type: "loading" }
    | { type: "ok"; href: string; title: string }
    | { type: "error"; message: string }
  >({ type: "idle" });
  const [listOnly, setListOnly] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ type: "loading" });
    try {
      const data = new FormData(form);
      if (listOnly) data.set("listOnly", "true");
      const res = await fetch("/api/aktualnosci", {
        method: "POST",
        body: data,
      });
      const json = (await res.json()) as {
        error?: string;
        href?: string;
        slug?: string;
      };
      if (!res.ok) {
        setStatus({
          type: "error",
          message: json.error || "Nie udało się zapisać.",
        });
        return;
      }
      setStatus({
        type: "ok",
        href: json.href || "/aktualnosci",
        title: String(data.get("title") || "Wpis"),
      });
      form.reset();
      setListOnly(false);
    } catch {
      setStatus({
        type: "error",
        message: "Błąd sieci. Spróbuj jeszcze raz.",
      });
    }
  }

  return (
    <form className="admin-form" onSubmit={onSubmit}>
      <label className="admin-form__field">
        <span>Tytuł</span>
        <input name="title" type="text" required maxLength={200} />
      </label>

      <label className="admin-form__field">
        <span>Data</span>
        <input name="date" type="date" required defaultValue={defaultDate} />
      </label>

      <label className="admin-form__field">
        <span>Krótki opis (na stronę główną)</span>
        <textarea name="excerpt" rows={2} maxLength={400} />
      </label>

      <label className="admin-form__field">
        <span>Treść</span>
        <textarea
          name="body"
          rows={10}
          required={!listOnly}
          placeholder="Tekst wpisu…"
        />
      </label>

      <label className="admin-form__field">
        <span>Zdjęcie (opcjonalnie, max ~1,5 MB)</span>
        <input name="image" type="file" accept="image/*" />
      </label>

      <label className="admin-form__field">
        <span>albo adres zdjęcia (URL)</span>
        <input
          name="imageUrl"
          type="url"
          placeholder="https://…"
          inputMode="url"
        />
      </label>

      <label className="admin-form__check">
        <input
          type="checkbox"
          checked={listOnly}
          onChange={(ev) => setListOnly(ev.target.checked)}
        />
        <span>
          Krótki artykuł — tylko na liście, bez osobnej strony
        </span>
      </label>

      <button
        type="submit"
        className="admin-form__submit"
        disabled={status.type === "loading"}
      >
        {status.type === "loading" ? "Zapisywanie…" : "Opublikuj wpis"}
      </button>

      {status.type === "error" ? (
        <p className="admin-form__msg admin-form__msg--error" role="alert">
          {status.message}
        </p>
      ) : null}
      {status.type === "ok" ? (
        <p className="admin-form__msg admin-form__msg--ok" role="status">
          Gotowe: „{status.title}”.{" "}
          <a href={status.href}>Zobacz na stronie</a>
        </p>
      ) : null}
    </form>
  );
}
