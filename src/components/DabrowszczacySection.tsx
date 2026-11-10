const LEAD =
  "W centrum naszego zainteresowania znajdują się Dąbrowszczacy – antyfaszystki i antyfaszyści z Polski, którzy jako ochotniczki i ochotnicy wzięli udział w hiszpańskiej wojnie domowej (1936-1939) walcząc z faszyzmem w obronie Republiki Hiszpańskiej.";

const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.";

/**
 * Druga sekcja — lewy górny lead + prawy dolny opis (kolumny).
 * Nie ruszać hero.
 */
export function DabrowszczacySection() {
  return (
    <section
      id="dabrowszczacy"
      aria-labelledby="dabrowszczacy-heading"
      className="dabrow"
    >
      <div className="dabrow__inner">
        <div className="dabrow__lead-block">
          <p className="dabrow__label">o nas</p>
          <h2 id="dabrowszczacy-heading" className="dabrow__lead">
            {LEAD}
          </h2>
        </div>

        <p className="dabrow__aside">{LOREM}</p>
      </div>
    </section>
  );
}
