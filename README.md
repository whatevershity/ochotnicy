# Next.js + Tailwind

Starter aplikacji webowej na **Next.js** (App Router) z **TypeScript** i **Tailwind CSS**.

## Wymagania

- Node.js 20+
- npm

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

Aplikacja działa pod [http://localhost:3456](http://localhost:3456).

## Skrypty

| Komenda        | Opis                          |
|----------------|-------------------------------|
| `npm run dev`  | Serwer deweloperski (port 3456) |
| `npm run build`| Build produkcyjny             |
| `npm run start`| Start buildu produkcyjnego    |
| `npm run lint` | ESLint                        |

## Struktura

- `src/app/` — App Router (layout, strona główna, style)
- `public/` — pliki statyczne
- `/admin` — prosty formularz do dodawania aktualności (dla klienta)
- `content/aktualnosci/` — starsze wpisy w Markdown; zobacz `content/aktualnosci/README.md`
- `tailwind` — Tailwind CSS v4 przez `@import "tailwindcss"` w `globals.css`
