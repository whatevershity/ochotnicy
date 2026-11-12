import Image from "next/image";

const LEAD_BEFORE =
  "W centrum naszego zainteresowania znajdują się ";
const LEAD_AFTER =
  " – antyfaszystki i antyfaszyści z Polski, którzy jako ochotniczki i ochotnicy wzięli udział w hiszpańskiej wojnie domowej (1936-1939) walcząc z faszyzmem w obronie Republiki Hiszpańskiej.";

const ASIDE_AFTER_CAMPAIGN =
  ", której celem było powstrzymanie zmiany nazwy ulicy w ramach tzw. dekomunizacji. Organizowaliśmy protesty, debaty, pokazy filmowe, wydarzenia rocznicowe, zbiórki podpisów oraz działania na rzecz przywracania pamięci o Dąbrowszczakach, współpracując również z organizacjami zagranicznymi.";

const ASIDE_P2_BEFORE =
  "W 2017 roku powołaliśmy Stowarzyszenie Ochotnicy Wolności, poszerzając zakres naszej działalności. Realizowaliśmy m.in. ";
const ASIDE_P2_AFTER =
  " wydawnicze, komiks o Dąbrowszczakach, publikację pamiętników polskich ochotników, mural w Warszawie oraz międzynarodowe projekty badawcze.";

const ASIDE_P3 =
  "Pamięć o ochotnikach Brygad Międzynarodowych, ich odwadze i wartościach, pozostaje dla nas szczególnie ważna wobec narastającego nacjonalizmu, uprzedzeń i nierówności. Wierzymy, że historia Dąbrowszczaków i ich walki „za wolność waszą i naszą” zasługuje na pamięć i pielęgnowanie.";

const HISTORIA_LEAD =
  "Dąbrowszczacy to polskie ochotniczki i ochotnicy, którzy w latach 1936–1939 wzięli udział w hiszpańskiej wojnie domowej. Po wybuchu buntu faszystowskich generałów przeciwko Republice Hiszpańskiej do Hiszpanii przybyły dziesiątki tysięcy antyfaszystów z całego świata. Wśród nich znalazło się około 5 tysięcy osób z Polski – jedna z najliczniejszych grup narodowych w Brygadach Międzynarodowych.";

const HISTORIA_BODY = [
  "Polscy ochotnicy utworzyli własny batalion, a później XIII Brygadę Międzynarodową imienia Jarosława Dąbrowskiego. Od nazwiska patrona zaczęto ich nazywać Dąbrowszczakami. Walczyli w niemal wszystkich najważniejszych bitwach wojny – pod Madrytem, nad Jaramą, pod Brunete czy nad Ebro. Wierzyli, że jeśli padnie Madryt, padnie też Warszawa, i że ich walka jest walką „za wolność waszą i naszą”.",
  "W szeregach Brygad Międzynarodowych znaleźli się ludzie o różnych poglądach – komuniści, socjaliści, anarchiści, demokraci i inni. Łączyła ich przede wszystkim chęć obrony Republiki przed faszyzmem. Wielu z nich nie mogło później wrócić do Polski, bo władze pozbawiły ich obywatelstwa za udział w wojnie w Hiszpanii.",
  "Dziś Stowarzyszenie Ochotnicy Wolności przypomina ich historię i postawy, uznając, że pamięć o tych antyfaszystowskich ochotnikach zasługuje na to, by była pielęgnowana i przywracana.",
] as const;

const HISTORIA_PHOTOS = [
  {
    src: "/brand/historia/historia-1.jpg",
    alt: "Golenie w polowym obozie",
    width: 1000,
    height: 1343,
  },
  {
    src: "/brand/historia/historia-2.jpg",
    alt: "Ochotnik w kurtce polowej",
    width: 1000,
    height: 1323,
  },
  {
    src: "/brand/historia/historia-3.jpg",
    alt: "Trzy ochotniczki w czapkach wojskowych",
    width: 1000,
    height: 747,
  },
] as const;

/**
 * Sekcja 2: o nas + zdjęcie; sekcja 3: historia (zdjęcia | tekst + obrys).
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
            {LEAD_BEFORE}
            <a href="#historia" className="dabrow__hl">
              Dąbrowszczacy
            </a>
            {LEAD_AFTER}
          </h2>
        </div>

        <div className="dabrow__aside">
          <p>
            Nasza działalność rozpoczęła się w 2015 roku od inicjatywy{" "}
            <a href="/kampania" className="dabrow__hl">
              „Łapy precz od ul. Dąbrowszczaków”
            </a>
            {ASIDE_AFTER_CAMPAIGN}
          </p>
          <p>
            {ASIDE_P2_BEFORE}
            <a href="/projekty" className="dabrow__hl">
              projekty
            </a>
            {ASIDE_P2_AFTER}
          </p>
          <p>{ASIDE_P3}</p>
        </div>

        <figure className="dabrow__photo">
          <div className="dabrow__photo-frame">
            <Image
              src="/brand/onas.jpg"
              alt="Odsłonięcie muralu — flaga republikańska i race na dachu"
              width={1600}
              height={1200}
              className="dabrow__photo-img"
              sizes="(max-width: 900px) 90vw, 72vw"
              priority={false}
            />
          </div>
          <figcaption className="dabrow__photo-cap">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor. Odsłonięcie muralu, Warszawa 2025.
          </figcaption>
        </figure>

        <div className="historia" id="historia">
          <div className="historia__stage">
            <ul className="historia__photos">
              {HISTORIA_PHOTOS.map((photo) => (
                <li key={photo.src} className="historia__photo">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    className="historia__photo-img"
                    sizes="(max-width: 860px) 28vw, 14rem"
                  />
                </li>
              ))}
            </ul>

            <div className="historia__copy">
              <Image
                src="/brand/historia/obrys.png"
                alt=""
                width={1280}
                height={1600}
                className="historia__obrys"
                aria-hidden="true"
                sizes="(max-width: 900px) 70vw, 28vw"
              />
              <div className="historia__copy-inner">
                <div className="historia__lead-block">
                  <p className="historia__label">HISTORIA</p>
                  <h2 className="historia__lead">{HISTORIA_LEAD}</h2>
                </div>
                <div className="historia__body">
                  {HISTORIA_BODY.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
