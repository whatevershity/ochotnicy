import Image from "next/image";
import { LangToggle } from "@/components/LangToggle";

/**
 * Górne menu — na każdej stronie.
 */
export function SiteMenu() {
  return (
    <nav className="site-menu" aria-label="Menu główne">
      <div className="site-menu__left">
        <a className="site-menu__home" href="/" aria-label="Strona główna">
          <Image
            src="/brand/menu-star.png"
            alt=""
            width={20}
            height={20}
            className="site-menu__home-icon"
          />
        </a>
        <a className="site-menu__link" href="/aktualnosci">
          Aktualności
        </a>
        <a className="site-menu__link" href="/kampania">
          Kampania „Łapy precz…”
        </a>
      </div>
      <div className="site-menu__right">
        <a className="site-menu__link site-menu__link--kontakt" href="#kontakt">
          <span className="site-menu__kontakt-mark" aria-hidden />
          <span className="site-menu__kontakt-label">Kontakt</span>
        </a>
        <LangToggle />
      </div>
    </nav>
  );
}
