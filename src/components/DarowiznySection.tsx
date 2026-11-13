/**
 * Sekcja darowizn — wypukła, pozioma karta z danymi do przelewu.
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

        <p className="darowizny__lead">
          Każda wpłata pomaga nam dbać o pamięć o Dąbrowszczakach —
          o dokumentach, uroczystościach i codziennej pracy Stowarzyszenia.
        </p>

        <aside className="darowizny__card" aria-label="Dane do przelewu">
          <div className="darowizny__card-main">
            <div className="darowizny__card-head">
              <p className="darowizny__badge">Przelew</p>
              <p className="darowizny__org">Stowarzyszenie Ochotnicy Wolności</p>
            </div>

            <div className="darowizny__grid">
              <div className="darowizny__field darowizny__field--wide">
                <p className="darowizny__label">Numer konta</p>
                <p className="darowizny__value darowizny__value--account">
                  79&nbsp;1750&nbsp;0012&nbsp;0000&nbsp;0000&nbsp;3781&nbsp;8399
                </p>
              </div>

              <div className="darowizny__field darowizny__field--wide">
                <p className="darowizny__label">IBAN</p>
                <p className="darowizny__value darowizny__value--account">
                  PL79&nbsp;1750&nbsp;0012&nbsp;0000&nbsp;0000&nbsp;3781&nbsp;8399
                </p>
              </div>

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
          </div>

          <div className="darowizny__card-side">
            <p className="darowizny__callout">
              W tytule przelewu napisz:
              <strong>Darowizna</strong>
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
