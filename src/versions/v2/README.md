# v2 — ujednolicone tytuły na stronie głównej

System belki sekcji `.home-head` / `.home-head__bar` / `.home-head__title`.

## Zasada

Każda sekcja treści (poza hero Manifest) otwiera się **tą samą belką**:

1. Cormorant, uppercase, `font-weight: 700`
2. Rozmiar `clamp(1.85rem, 3.6vw, 2.65rem)`
3. Cienka linia pod spodem (`1px`, granat ~16% / na ciemnym tle biel 22%)
4. Ten sam dolny odstęp przed treścią

| Sekcja | Belka |
|--------|--------|
| O nas | `O NAS` |
| Historia | `KIM BYLI DĄBROWSZCZACY?` (wariant `.home-head--on-dark`) |
| Aktualności | taby Aktualności / Artykuły w tej samej belce |

Usunięte drobne etykiety „o nas” / „HISTORIA” obok leadów — tytuł sekcji wystarczy.

## Pliki

- Live: `globals.css` (`.home-head*`), `DabrowszczacySection.tsx`, `AktualnosciTabs.tsx`
- Poprzedni układ: `src/versions/home-titles-current/`

Hero (Manifest) zostaje osobny — to nie jest belka sekcji treści.
EOF

# Also copy key CSS into v2 for reference
sed -n '/v2: wspólna belka/,/Sekcja 2: o nas/p' /workspace/src/app/globals.css | head -n -1 > /workspace/src/versions/v2/home-head.css
