/**
 * Stopka: Nawigacja (+ Admin) → Darowizny → Przyjaciele | Kontakt (+ media).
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

export function SiteFooter() {
  return (
    <footer
      id="kontakt"
      className="site-footer"
      aria-labelledby="kontakt-heading"
    >
      <div className="site-footer__inner">
        <div className="site-footer__layout">
          <div className="site-footer__cols">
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

            <div className="site-footer__col site-footer__col--quiet">
              <p className="site-footer__col-name">Przyjaciele</p>
              <hr className="site-footer__rule" aria-hidden />
              <ul className="site-footer__links site-footer__links--quiet">
                {FRIENDS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="site-footer__divider" aria-hidden />

          <div className="site-footer__contact">
            <h2 id="kontakt-heading" className="site-footer__contact-title">
              Kontakt
            </h2>

            <div className="site-footer__contact-body">
              <a
                className="site-footer__mail"
                href="mailto:ochotnicywolnosci@gmail.com"
              >
                ochotnicywolnosci@gmail.com
              </a>

              <address className="site-footer__address">
                <span className="site-footer__org">
                  Stowarzyszenie&nbsp;Ochotnicy&nbsp;Wolności
                </span>
                <br />
                ul. Świeradowska 47
                <br />
                02-662 Warszawa
              </address>
            </div>

            <ul className="site-footer__links site-footer__links--compact site-footer__media">
              {MEDIA.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
