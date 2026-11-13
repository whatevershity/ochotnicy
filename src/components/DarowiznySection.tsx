/**
 * Sekcja darowizn — treść ze
 * https://www.ochotnicywolnosci.org/kontakt/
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

        <div className="darowizny__layout">
          <p className="darowizny__lead">
            Darowizny na działalność statutową przyjmujemy na konto:
          </p>

          <div className="darowizny__card">
            <p className="darowizny__org">Stowarzyszenie Ochotnicy Wolności</p>

            <dl className="darowizny__facts">
              <div className="darowizny__fact">
                <dt>Numer konta</dt>
                <dd>
                  <span className="darowizny__account">
                    79 1750 0012 0000 0000 3781 8399
                  </span>
                </dd>
              </div>
              <div className="darowizny__fact">
                <dt>IBAN</dt>
                <dd>PL79 1750 0012 0000 0000 3781 8399</dd>
              </div>
              <div className="darowizny__fact">
                <dt>BIC (SWIFT)</dt>
                <dd>PPABPLPKXXX</dd>
              </div>
              <div className="darowizny__fact">
                <dt>Bank</dt>
                <dd>
                  BNP Paribas Bank Polska S.A.
                  <br />
                  Kasprzaka 2
                  <br />
                  01-211 Warszawa
                </dd>
              </div>
            </dl>

            <p className="darowizny__note">
              Prosimy o zawarcie w tytule przelewu słowa „Darowizna”.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
