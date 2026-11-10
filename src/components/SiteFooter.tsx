/**
 * Stopka ze danymi kontaktowymi (ze starej strony /kontakt/).
 * Menu „Kontakt” prowadzi tu: /#kontakt
 */
export function SiteFooter() {
  return (
    <footer id="kontakt" className="site-footer" aria-labelledby="kontakt-heading">
      <div className="site-footer__inner">
        <h2 id="kontakt-heading" className="site-footer__title">
          Kontakt
        </h2>

        <div className="site-footer__grid">
          <div className="site-footer__block">
            <p>
              Wyślij nam maila:{" "}
              <a href="mailto:ochotnicywolnosci@gmail.com">
                ochotnicywolnosci@gmail.com
              </a>
            </p>
            <p>
              Strona kampanii „Łapy precz od ul. Dąbrowszczaków” na Facebooku:{" "}
              <a
                href="https://www.facebook.com/Bohaterowie1936"
                target="_blank"
                rel="noopener noreferrer"
              >
                facebook.com/Bohaterowie1936
              </a>
            </p>
            <p>
              Adres do korespondencji:
              <br />
              Stowarzyszenie Ochotnicy Wolności
              <br />
              ul. Świeradowska 47, 02-662 Warszawa
            </p>
            <p className="site-footer__note">
              Zachęcamy rodziny Dąbrowszczaków do kontaktu z nami. Jako
              stowarzyszenie zajmujemy się kwerendą archiwalną w celu
              odnajdywania dokumentów i materiałów dotyczących polskich
              uczestników i uczestniczek hiszpańskiej wojny domowej.
            </p>
          </div>

          <div className="site-footer__block">
            <p className="site-footer__label">Darowizny na działalność statutową</p>
            <p>
              Stowarzyszenie Ochotnicy Wolności
              <br />
              79 1750 0012 0000 0000 3781 8399
            </p>
            <p>
              IBAN: PL79 1750 0012 0000 0000 3781 8399
              <br />
              BIC (SWIFT): PPABPLPKXXX
            </p>
            <p>
              BNP Paribas Bank Polska S.A.
              <br />
              Kasprzaka 2, 01-211 Warszawa
            </p>
            <p className="site-footer__note">
              Prosimy o zawarcie w tytule przelewu słowa „Darowizna”.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
