# Aktualności — jak dodać wpis

Klient może sam dodawać aktualności: **jeden plik Markdown = jedna aktualność**.

## Kroki

1. Skopiuj plik `_SZABLON.md` i nazwij go po angielsku/slugiem, np. `spotkanie-w-urzedzie.md`  
   (nazwa pliku = adres `/aktualnosci/spotkanie-w-urzedzie`).
2. Uzupełnij pola na górze między `---`:
   - `title` — tytuł
   - `date` — data w formacie `YYYY-MM-DD` (np. `2025-12-17`)
   - `excerpt` — krótki opis na listę (1–2 zdania)
3. Pod drugim `---` wpisz treść artykułu (zwykły tekst / Markdown).
4. Zapisz plik w tym folderze (`content/aktualnosci/`).
5. Po wdrożeniu / republish strona sama pokaże nowy wpis (najnowsze daty na górze).

## Uwagi

- Nie ruszaj plików zaczynających się od `_` (to szablony / instrukcje).
- Im nowsza `date`, tym wyżej na liście.
- Na stronie głównej widać kilka najnowszych; pełna lista jest pod `/aktualnosci`.
