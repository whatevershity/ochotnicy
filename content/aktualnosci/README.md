# Aktualności — jak dodać wpis

Jeden plik Markdown = jedna aktualność. Nie trzeba panelu CMS — wystarczy dodać plik i zdjęcie, potem wdrożyć stronę.

## Kroki (zwykła aktualność)

1. Skopiuj `_SZABLON.md` i nazwij plik slugiem, np. `spotkanie-w-urzedzie.md`  
   (nazwa pliku = adres `/aktualnosci/spotkanie-w-urzedzie`).
2. Uzupełnij pola między pierwszymi `---`:
   - `title` — tytuł
   - `date` — data `YYYY-MM-DD` (np. `2026-03-15`)
   - `excerpt` — krótki opis na kartę na stronie głównej (1–2 zdania)
   - `image` — ścieżka do zdjęcia w `public/` (np. `/aktualnosci/spotkanie.jpg`)
3. Wrzuć zdjęcie do `public/aktualnosci/` (JPG/WebP, najlepiej poniżej ~500 KB).
4. Pod drugim `---` wpisz treść artykułu (zwykły tekst albo Markdown).
5. Zapisz w `content/aktualnosci/`.
6. Po wdrożeniu / republish wpis pojawi się sam (nowsze `date` wyżej).

Na stronie głównej widać kilka najnowszych; pełna lista: `/aktualnosci`.

### Krótki artykuł (tylko na liście, bez osobnej podstrony)

W nagłówku dodaj:

```yaml
kind: "artykul"
listOnly: true
```

Treść pokazuje się w samym wierszu listy. Dłuższy artykuł z własną stroną: `listOnly: false` (albo pomiń to pole).

## Uwagi

- Nie ruszaj plików zaczynających się od `_`.
- Bez `image` używane jest domyślne zdjęcie z `public/brand/`.
- Kolejność na liście = data (najnowsze pierwsze).
