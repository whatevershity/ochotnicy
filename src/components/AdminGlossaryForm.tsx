"use client";

import { useEffect, useState } from "react";

type Entry = { source: string; target: string };

/**
 * Słownik wyjątków do auto-tłumaczenia (PL → EN).
 * DeepL tłumaczy resztę; te hasła są wymuszane.
 */
export function AdminGlossaryForm() {
  const [entries, setEntries] = useState<Entry[]>([{ source: "", target: "" }]);
  const [configured, setConfigured] = useState(false);
  const [status, setStatus] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/glossary")
      .then((r) => r.json())
      .then((data: { entries?: Entry[]; configured?: boolean }) => {
        if (cancelled) return;
        const list = data.entries?.length
          ? data.entries
          : [{ source: "", target: "" }];
        setEntries(list);
        setConfigured(Boolean(data.configured));
      })
      .catch(() => {
        if (!cancelled) setStatus("Nie udało się wczytać słownika.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  function updateRow(index: number, field: keyof Entry, value: string) {
    setEntries((prev) =>
      prev.map((row, i) => (i === index ? { ...row, [field]: value } : row)),
    );
  }

  function addRow() {
    setEntries((prev) => [...prev, { source: "", target: "" }]);
  }

  function removeRow(index: number) {
    setEntries((prev) =>
      prev.length <= 1 ? [{ source: "", target: "" }] : prev.filter((_, i) => i !== index),
    );
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setStatus("Zapisywanie…");
    try {
      const res = await fetch("/api/glossary", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          entries: entries.filter((r) => r.source.trim() && r.target.trim()),
        }),
      });
      const data = (await res.json()) as {
        error?: string;
        entries?: Entry[];
      };
      if (!res.ok) {
        setStatus(data.error || "Błąd zapisu");
        return;
      }
      if (data.entries) setEntries(data.entries);
      setStatus("Zapisano słownik.");
    } catch {
      setStatus("Błąd sieci przy zapisie.");
    }
  }

  if (loading) {
    return <p className="admin-page__lead">Ładowanie słownika…</p>;
  }

  return (
    <form className="admin-glossary" onSubmit={save}>
      <header className="admin-glossary__head">
        <h2 className="admin-glossary__title">Słownik tłumaczeń (PL → EN)</h2>
        <p className="admin-glossary__lead">
          Auto-tłumaczenie treści idzie przez DeepL. Tu wpisujecie wyjątki —
          pojęcia historyczne, które maszyna zwykle psuje (np. Dąbrowszczacy,
          Brygady Międzynarodowe).
        </p>
        <p className="admin-glossary__meta">
          DeepL:{" "}
          {configured ? (
            <strong>podłączony</strong>
          ) : (
            <strong>brak klucza DEEPL_AUTH_KEY</strong>
          )}{" "}
          (Vercel → Environment Variables).
        </p>
      </header>

      <div className="admin-glossary__rows">
        {entries.map((row, index) => (
          <div key={`g-${index}`} className="admin-glossary__row">
            <label className="admin-glossary__field">
              <span>PL</span>
              <input
                value={row.source}
                onChange={(e) => updateRow(index, "source", e.target.value)}
                placeholder="Dąbrowszczacy"
              />
            </label>
            <label className="admin-glossary__field">
              <span>EN</span>
              <input
                value={row.target}
                onChange={(e) => updateRow(index, "target", e.target.value)}
                placeholder="Dąbrowszczacy"
              />
            </label>
            <button
              type="button"
              className="admin-glossary__remove"
              onClick={() => removeRow(index)}
            >
              Usuń
            </button>
          </div>
        ))}
      </div>

      <div className="admin-glossary__actions">
        <button type="button" className="ow-btn ow-btn--sweep" onClick={addRow}>
          <span className="ow-btn__label">Dodaj hasło</span>
        </button>
        <button type="submit" className="ow-btn ow-btn--solid">
          Zapisz słownik
        </button>
      </div>
      {status ? <p className="admin-glossary__status">{status}</p> : null}
    </form>
  );
}
