"use client";

import { useRef, useState } from "react";

function wrapSelection(
  textarea: HTMLTextAreaElement,
  before: string,
  after: string,
) {
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const value = textarea.value;
  const selected = value.slice(start, end) || "tekst";
  const next = value.slice(0, start) + before + selected + after + value.slice(end);
  textarea.value = next;
  textarea.focus();
  const cursor = start + before.length + selected.length + after.length;
  textarea.setSelectionRange(cursor, cursor);
  textarea.dispatchEvent(new Event("input", { bubbles: true }));
}

export function AdminPostForm({
  defaultDate,
  needsPassword,
}: {
  defaultDate: string;
  needsPassword: boolean;
}) {
  const bodyRef = useRef<HTMLTextAreaElement>(null);
  const [unlocked, setUnlocked] = useState(!needsPassword);
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<
    | { type: "idle" }
    | { type: "loading" }
    | { type: "ok"; href: string; title: string }
    | { type: "error"; message: string }
  >({ type: "idle" });
  const [listOnly, setListOnly] = useState(false);

  async function unlock(e: React.FormEvent) {
    e.preventDefault();
    setStatus({ type: "loading" });
    try {
      const res = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        setStatus({ type: "error", message: json.error || "Złe hasło." });
        return;
      }
      setUnlocked(true);
      setStatus({ type: "idle" });
      setPassword("");
    } catch {
      setStatus({ type: "error", message: "Błąd sieci." });
    }
  }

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

  if (!unlocked) {
    return (
      <form className="admin-form" onSubmit={unlock}>
        <label className="admin-form__field">
          <span>Hasło</span>
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(ev) => setPassword(ev.target.value)}
            required
          />
        </label>
        <button
          type="submit"
          className="admin-form__submit"
          disabled={status.type === "loading"}
        >
          {status.type === "loading" ? "Sprawdzam…" : "Odblokuj panel"}
        </button>
        {status.type === "error" ? (
          <p className="admin-form__msg admin-form__msg--error" role="alert">
            {status.message}
          </p>
        ) : null}
      </form>
    );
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
        <span>Krótki opis</span>
        <textarea name="excerpt" rows={2} maxLength={400} />
      </label>

      <div className="admin-form__field">
        <span>Treść</span>
        <div className="admin-toolbar" role="toolbar" aria-label="Formatowanie">
          <button
            type="button"
            className="admin-toolbar__btn"
            onClick={() => {
              const el = bodyRef.current;
              if (el) wrapSelection(el, "**", "**");
            }}
          >
            B
          </button>
          <button
            type="button"
            className="admin-toolbar__btn admin-toolbar__btn--italic"
            onClick={() => {
              const el = bodyRef.current;
              if (el) wrapSelection(el, "*", "*");
            }}
          >
            I
          </button>
          <button
            type="button"
            className="admin-toolbar__btn"
            onClick={() => {
              const el = bodyRef.current;
              if (!el) return;
              const url = window.prompt("Adres linku (https://…)");
              if (!url) return;
              wrapSelection(el, "[", `](${url})`);
            }}
          >
            Link
          </button>
          <button
            type="button"
            className="admin-toolbar__btn"
            onClick={() => {
              const el = bodyRef.current;
              if (!el) return;
              const start = el.selectionStart;
              const value = el.value;
              el.value = `${value.slice(0, start)}\n\n${value.slice(start)}`;
              el.focus();
              el.setSelectionRange(start + 2, start + 2);
            }}
          >
            ¶
          </button>
        </div>
        <textarea
          ref={bodyRef}
          name="body"
          rows={10}
          required={!listOnly}
          placeholder="Treść wpisu…"
        />
      </div>

      <label className="admin-form__field">
        <span>Zdjęcie</span>
        <input name="image" type="file" accept="image/*" />
      </label>

      <label className="admin-form__field">
        <span>albo URL zdjęcia</span>
        <input name="imageUrl" type="url" placeholder="https://…" inputMode="url" />
      </label>

      <label className="admin-form__check">
        <input
          type="checkbox"
          checked={listOnly}
          onChange={(ev) => setListOnly(ev.target.checked)}
        />
        <span>Krótki artykuł — tylko na liście, bez osobnej strony</span>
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
