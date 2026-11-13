/**
 * Sekcja darowizn — czytelna dla osób starszych.
 * Dane ze https://www.ochotnicywolnosci.org/kontakt/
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

        <div className="darowizny__stage">
          <div className="darowizny__intro">
            <p className="darowizny__eyebrow">Wsparcie stowarzyszenia</p>
            <p className="darowizny__lead">
              Każda wpłata pomaga nam dbać o pamięć o Dąbrowszczakach —
              o dokumentach, uroczystościach i codziennej pracy Stowarzyszenia.
            </p>
            <p className="darowizny__hint">
              Przelew na konto poniżej. W tytule wpisz słowo{" "}
              <strong>„Darowizna”</strong>.
            </p>
          </div>

          <aside className="darowizny__panel" aria-label="Dane do przelewu">
            <p className="darowizny__panel-title">Dane do przelewu</p>
            <p className="darowizny__org">Stowarzyszenie Ochotnicy Wolności</p>

            <div className="darowizny__field">
              <p className="darowizny__label">Numer konta</p>
              <p className="darowizny__value darowizny__value--account">
                79&nbsp;1750&nbsp;0012&nbsp;0000&nbsp;0000&nbsp;3781&nbsp;8399
              </p>
            </div>

            <div className="darowizny__field">
              <p className="darowizny__label">IBAN</p>
              <p className="darowizny__value darowizny__value--account">
                PL79&nbsp;1750&nbsp;0012&nbsp;0000&nbsp;0000&nbsp;3781&nbsp;8399
              </p>
            </div>

            <div className="darowizny__row">
              <div className="darowizny__field">
                <p className="darowizny__label">BIC (SWIFT)</p>
                <p className="darowizny__value">PPABPLPKXXX</p>
              </div>
              <div className="darowizny__field">
                <p className="darowizny__label">Bank</p>
                <p className="darowizny__value">
                  BNP Paribas Bank Polska S.A.
                  <span className="darowizny__sub">
                    Kasprzaka 2, 01-211 Warszawa
                  </span>
                </p>
              </div>
            </div>

            <p className="darowizny__callout">
              W tytule przelewu napisz: <strong>Darowizna</strong>
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
