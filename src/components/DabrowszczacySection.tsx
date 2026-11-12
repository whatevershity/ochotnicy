import Image from "next/image";

const ASIDE = [
  "Nasza działalność rozpoczęła się w 2015 roku od inicjatywy „Łapy precz od ul. Dąbrowszczaków”, której celem było powstrzymanie zmiany nazwy ulicy w ramach tzw. dekomunizacji. Organizowaliśmy protesty, debaty, pokazy filmowe, wydarzenia rocznicowe, zbiórki podpisów oraz działania na rzecz przywracania pamięci o Dąbrowszczakach, współpracując również z organizacjami zagranicznymi.",
  "W 2017 roku powołaliśmy Stowarzyszenie Ochotnicy Wolności, poszerzając zakres naszej działalności. Realizowaliśmy m.in. projekty wydawnicze, komiks o Dąbrowszczakach, publikację pamiętników polskich ochotników, mural w Warszawie oraz międzynarodowe projekty badawcze.",
  "Pamięć o ochotnikach Brygad Międzynarodowych, ich odwadze i wartościach, pozostaje dla nas szczególnie ważna wobec narastającego nacjonalizmu, uprzedzeń i nierówności. Wierzymy, że historia Dąbrowszczaków i ich walki „za wolność waszą i naszą” zasługuje na pamięć i pielęgnowanie.",
] as const;

const WHO =
  "W centrum naszego zainteresowania znajdują się Dąbrowszczacy – antyfaszystki i antyfaszyści z Polski, którzy jako ochotniczki i ochotnicy wzięli udział w hiszpańskiej wojnie domowej (1936-1939) walcząc z faszyzmem w obronie Republiki Hiszpańskiej.";

/**
 * Sekcja 2: opis stowarzyszenia (prawa kolumna) + obrys Hiszpanii w tle,
 * zdjęcie pod tekstem (nie full-bleed) z podpisem, potem „kim byli…”.
 */
export function DabrowszczacySection() {
  return (
    <section
      id="dabrowszczacy"
      aria-labelledby="dabrowszczacy-heading"
      className="dabrow"
    >
      <div className="dabrow__map" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/spain-outline.svg"
          alt=""
          className="dabrow__map-img"
        />
      </div>

      <div className="dabrow__inner">
        <h2 id="dabrowszczacy-heading" className="sr-only">
          O nas
        </h2>

        <div className="dabrow__aside">
          {ASIDE.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>

        <figure className="dabrow__photo">
          <Image
            src="/brand/mural-no-pasaran.jpg"
            alt="Mural ¡No Pasarán — Za wolność waszą i naszą, Dąbrowszczacy"
            width={1536}
            height={862}
            className="dabrow__photo-img"
            sizes="(max-width: 900px) 92vw, 58vw"
            priority={false}
          />
          <figcaption className="dabrow__photo-cap">
            lorem ipsum, 2025
          </figcaption>
        </figure>

        <div className="dabrow__who">
          <p className="dabrow__label">kim byli dąbrowszczacy</p>
          <p className="dabrow__lead">{WHO}</p>
        </div>
      </div>
    </section>
  );
}
