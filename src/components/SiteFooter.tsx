/**
 * Stopka: Nawigacja (+ Admin) → Darowizny → Artykuły → Przyjaciele → Media → Kontakt.
 */

const NAV = [
  { href: "/#dabrowszczacy", label: "O nas" },
  { href: "/aktualnosci", label: "Aktualności" },
  { href: "/kampania", label: "Kampania „Łapy precz…”" },
  { href: "/#kontakt", label: "Kontakt" },
] as const;

const MEDIA = [
  {
    href: "https://www.facebook.com/Bohaterowie1936",
    label: "Facebook",
  },
  {
    href: "https://www.youtube.com/@ochotnicywolnosci",
    label: "YouTube",
  },
  {
    href: "https://www.instagram.com/",
    label: "Instagram",
  },
] as const;

const FRIENDS = [
  {
    href: "https://www.brigadasinternacionales.org/",
    label: "AABI — Hiszpania",
  },
  {
    href: "https://www.international-brigades.org.uk/",
    label: "IBMT — Wielka Brytania",
  },
  {
    href: "https://alba-valb.org/",
    label: "ALBA — USA",
  },
] as const;

const ARTYKULY = [
  {
    href: "/aktualnosci#dabrowszczacy-ochotnicy-wolnosci-i-sprawiedliwosci",
    label: "Dąbrowszczacy – ochotnicy wolności…",
  },
  {
    href: "/aktualnosci#co-dalej-z-ulica-dabrowszczakow-w-warszawie",
    label: "Co dalej z ulicą Dąbrowszczaków?",
  },
  {
    href: "/aktualnosci#dabrowszczacy-to-dopiero-poczatek",
    label: "Dąbrowszczacy to dopiero początek",
  },
  {
    href: "/aktualnosci/opor-wobec-dekomunizacji-punkt-zwrotny-w-lewicowej-polityce-historycznej",
    label: "Opór wobec „dekomunizacji”…",
  },
  {
    href: "/aktualnosci#ulica-dabrowszczakow-wraca-na-prage",
    label: "Ulica Dąbrowszczaków wraca na Pragę!",
  },
  {
    href: "/aktualnosci#ulica-dabrowszczakow-zwyciestwo-adamowicza-w-gdansku-tchorzliwosc-platformy-w-warszawie",
    label: "Zwycięstwo Adamowicza / Platforma",
  },
  {
    href: "/aktualnosci#odpieprzcie-sie-od-dabrowszczakow",
    label: "Odpieprzcie się od Dąbrowszczaków!",
  },
  {
    href: "/aktualnosci#o-pamiec-wasza-i-nasza-w-rocznice-wybuchu-hiszpanskiej-wojny-domowej",
    label: "O pamięć waszą i naszą!",
  },
] as const;

export function SiteFooter() {
  return (
    <footer
      id="kontakt"
      className="site-footer"
      aria-labelledby="kontakt-heading"
    >
      <div className="site-footer__inner">
        <h2 id="kontakt-heading" className="sr-only">
          Kontakt i nawigacja
        </h2>

        <div className="site-footer__grid">
          <div className="site-footer__col">
            <p className="site-footer__col-name">Nawigacja</p>
            <hr className="site-footer__rule" aria-hidden />
            <ul className="site-footer__links">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>

            <p className="site-footer__col-name site-footer__col-name--stack">
              Admin
            </p>
            <hr className="site-footer__rule" aria-hidden />
            <ul className="site-footer__links">
              <li>
                <a href="/admin">Dodaj wpis</a>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <p className="site-footer__col-name">Darowizny</p>
            <hr className="site-footer__rule" aria-hidden />
            <p className="site-footer__account">
              79 1750 0012 0000 0000 3781 8399
            </p>
            <p className="site-footer__muted site-footer__tiny">
              BNP Paribas · tytuł: „Darowizna”
            </p>
          </div>

          <div className="site-footer__col">
            <p className="site-footer__col-name">Artykuły</p>
            <hr className="site-footer__rule" aria-hidden />
            <ul className="site-footer__links site-footer__links--quiet">
              {ARTYKULY.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col site-footer__col--quiet">
            <p className="site-footer__col-name">Przyjaciele</p>
            <hr className="site-footer__rule" aria-hidden />
            <ul className="site-footer__links site-footer__links--quiet">
              {FRIENDS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <p className="site-footer__col-name">Media</p>
            <hr className="site-footer__rule" aria-hidden />
            <ul className="site-footer__links site-footer__links--compact">
              {MEDIA.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <p className="site-footer__col-name">Kontakt</p>
            <hr className="site-footer__rule" aria-hidden />
            <ul className="site-footer__links site-footer__links--compact">
              <li>
                <a
                  className="site-footer__mail"
                  href="mailto:ochotnicywolnosci@gmail.com"
                >
                  <span>ochotnicywolnosci</span>
                  <span>@gmail.com</span>
                </a>
              </li>
              <li>
                <span className="site-footer__muted">
                  ul. Świeradowska 47
                  <br />
                  02-662 Warszawa
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
