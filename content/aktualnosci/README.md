# Aktualności — jak dodać wpis

Klient może sam dodawać aktualności: **jeden plik Markdown = jedna aktualność**.

Część wpisów została zaimportowana ze starej strony (`source` w nagłówku = oryginalny URL). Nie zmyślamy treści — tylko to, co było na ochotnicywolnosci.org.

## Kroki

1. Skopiuj plik `_SZABLON.md` i nazwij go po angielsku/slugiem, np. `spotkanie-w-urzedzie.md`  
   (nazwa pliku = adres `/aktualnosci/spotkanie-w-urzedzie`).
2. Uzupełnij pola na górze między `---`:
   - `title` — tytuł
   - `date` — data w formacie `YYYY-MM-DD` (np. `2025-12-17`)
   - `excerpt` — krótki opis na listę (1–2 zdania)
   - `image` — ścieżka do zdjęcia w `public/` (np. `/aktualnosci/moje-zdjecie.jpg`)
3. Wrzuć zdjęcie do `public/aktualnosci/` (albo użyj istniejącego z `public/brand/`).
4. Pod drugim `---` wpisz treść artykułu (zwykły tekst / Markdown).
5. Zapisz plik w tym folderze (`content/aktualnosci/`).
6. Po wdrożeniu / republish strona sama pokaże nowy wpis (najnowsze daty na górze).

Układ na podstronie `/aktualnosci` idzie w cyklu: zdjęcie lewo → zdjęcie prawo → zdjęcie na środku.

### Artykuły (ze starej sekcji /artykuly/)

- `kind: "artykul"` — wyróżnienie różowym odcieniem na liście
- `listOnly: true` — krótki tekst: treść w samym wierszu listy, **bez** osobnej podstrony
- `listOnly: false` — dłuższy artykuł z własną stroną `/aktualnosci/slug`

## Uwagi

- Nie ruszaj plików zaczynających się od `_` (to szablony / instrukcje).
- Im nowsza `date`, tym wyżej na liście.
- Na stronie głównej widać kilka najnowszych; pełna lista jest pod `/aktualnosci`.
