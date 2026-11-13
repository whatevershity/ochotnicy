/**
 * Sekcja darowizn — treść ze
 * https://www.ochotnicywolnosci.org/kontakt/
 * Układ jak opis projektu (np. Mural): kreseczka + spokojna typografia.
 */
export function DarowiznySection() {
  return (
    <section
      id="darowizny"
      aria-labelledby="darowizny-heading"
      className="darowizny"
    >
      <div className="darowizny__inner">
        <header className="home-head">
          <div className="home-head__bar">
            <h2 id="darowizny-heading" className="home-head__title">
              Darowizny
            </h2>
          </div>
        </header>

        <div className="darowizny__copy">
          <p className="darowizny__lead">
            Jeśli chcesz wesprzeć naszą pracę na rzecz pamięci o Dąbrowszczakach,
            możesz przekazać darowiznę na działalność statutową Stowarzyszenia
            Ochotnicy Wolności.
          </p>

          <div className="darowizny__body">
            <p>
              Numer konta:{" "}
              <span className="darowizny__account">
                79 1750 0012 0000 0000 3781 8399
              </span>
            </p>
            <p>
              IBAN: PL79 1750 0012 0000 0000 3781 8399
              <br />
              BIC (SWIFT): PPABPLPKXXX
            </p>
            <p>
              BNP Paribas Bank Polska S.A., Kasprzaka 2, 01-211 Warszawa.
            </p>
            <p>
              Prosimy o zawarcie w tytule przelewu słowa „Darowizna”.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
