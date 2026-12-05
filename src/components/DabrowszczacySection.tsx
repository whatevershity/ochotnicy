import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";

const LEAD =
  "W centrum naszego zainteresowania znajdują się Dąbrowszczacy – antyfaszystki i antyfaszyści z Polski, którzy jako ochotniczki i ochotnicy wzięli udział w hiszpańskiej wojnie domowej (1936-1939) walcząc z faszyzmem w obronie Republiki Hiszpańskiej.";

const ASIDE = [
  "Nasza działalność rozpoczęła się w 2015 roku od inicjatywy „Łapy precz od ul. Dąbrowszczaków”, której celem było powstrzymanie zmiany nazwy ulicy w ramach tzw. dekomunizacji. Organizowaliśmy protesty, debaty, pokazy filmowe, wydarzenia rocznicowe, zbiórki podpisów oraz działania na rzecz przywracania pamięci o Dąbrowszczakach, współpracując również z organizacjami zagranicznymi.",
  "W 2017 roku powołaliśmy Stowarzyszenie Ochotnicy Wolności, poszerzając zakres naszej działalności. Realizowaliśmy m.in. projekty wydawnicze, komiks o Dąbrowszczakach, publikację pamiętników polskich ochotników, mural w Warszawie oraz międzynarodowe projekty badawcze.",
  "Pamięć o ochotnikach Brygad Międzynarodowych, ich odwadze i wartościach, pozostaje dla nas szczególnie ważna wobec narastającego nacjonalizmu, uprzedzeń i nierówności. Wierzymy, że historia Dąbrowszczaków i ich walki „za wolność waszą i naszą” zasługuje na pamięć i pielęgnowanie.",
] as const;

/**
 * „O nas” na stronie głównej.
 * Sekcja „Kim byli Dąbrowszczacy?” jest na podstronie /historia.
 */
export function DabrowszczacySection() {
  return (
    <section
      id="dabrowszczacy"
      aria-labelledby="dabrowszczacy-heading"
      className="dabrow"
    >
      {/* —— Desktop „O nas” —— */}
      <div className="dabrow__inner dabrow__inner--desktop">
        <Reveal>
          <div className="dabrow__intro">
            <header className="home-head">
              <div className="home-head__bar">
                <h2 id="dabrowszczacy-heading" className="home-head__title">
                  Ochotnicy Wolności
                </h2>
              </div>
            </header>

            <div className="dabrow__prose">
              <div className="dabrow__lead-block">
                <p className="dabrow__label">o nas</p>
                <p className="dabrow__lead">{LEAD}</p>
              </div>

              <div className="dabrow__aside-wrap">
                <div className="dabrow__obrys" aria-hidden="true">
                  <Image
                    src="/brand/historia/obrys.png"
                    alt=""
                    width={420}
                    height={900}
                    className="dabrow__obrys-img"
                    unoptimized
                  />
                </div>
                <div className="dabrow__aside">
                  {ASIDE.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                  <p className="dabrow__aside-cta">
                    <Link href="/historia" className="news__more-inline">
                      Kim byli Dąbrowszczacy?
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <figure className="dabrow__photo">
            <div className="dabrow__photo-frame">
              <Image
                src="/brand/onas.jpg"
                alt="Odsłonięcie muralu — flaga republikańska i race na dachu"
                width={1600}
                height={1200}
                className="dabrow__photo-img"
                sizes="(max-width: 900px) 94vw, 1100px"
                priority={false}
              />
            </div>
            <figcaption className="dabrow__photo-cap">
              Odsłonięcie muralu, Warszawa 2025.
            </figcaption>
          </figure>
        </Reveal>
      </div>

      {/* —— Mobile „O nas”: tło zawsze, tekst wjeżdża —— */}
      <div className="dabrow-m" aria-labelledby="dabrowszczacy-heading-m">
        <div className="dabrow-m__bg" aria-hidden="true">
          <div className="dabrow-m__obrys-wrap">
            <Image
              src="/brand/historia/obrys-light-red.png"
              alt=""
              fill
              sizes="80vw"
              className="dabrow-m__obrys"
              unoptimized
            />
          </div>
        </div>
        <Reveal>
          <div className="dabrow-m__copy">
            <p className="dabrow-m__eyebrow">O nas</p>
            <h2 id="dabrowszczacy-heading-m" className="dabrow-m__title">
              Ochotnicy <span>Wolności</span>
            </h2>
            <p className="dabrow-m__lead">
              W centrum naszej działalności znajdują się Dąbrowszczacy – polskie
              ochotniczki i ochotnicy, którzy walczyli z faszyzmem w obronie
              Republiki Hiszpańskiej podczas wojny domowej w latach 1936–1939.
            </p>
            <p className="dabrow-m__lead">
              Działamy od 2015 roku, kiedy powstała inicjatywa „Łapy precz od ul.
              Dąbrowszczaków”, sprzeciwiająca się zmianie nazwy ulicy w ramach tzw.
              dekomunizacji. Organizowaliśmy protesty, debaty, pokazy filmowe i
              wydarzenia rocznicowe, angażując się w przywracanie pamięci o
              Dąbrowszczakach także we współpracy z organizacjami zagranicznymi.
            </p>
            <p className="dabrow-m__lead dabrow-m__lead--last">
              Pamięć o Dąbrowszczakach, ich odwadze i zaangażowaniu, wyrażonym w
              haśle „za wolność waszą i naszą”, pozostaje dla nas ważna i zasługuje
              na pielęgnowanie.
            </p>
            <Link href="/historia" className="ow-btn ow-btn--sweep">
              <span className="ow-btn__label">KIM BYLI DĄBROWSZCZACY?</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
