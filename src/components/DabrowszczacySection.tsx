import Image from "next/image";

const LEAD =
  "W centrum naszego zainteresowania znajdują się Dąbrowszczacy – antyfaszystki i antyfaszyści z Polski, którzy jako ochotniczki i ochotnicy wzięli udział w hiszpańskiej wojnie domowej (1936-1939) walcząc z faszyzmem w obronie Republiki Hiszpańskiej.";

const ASIDE = [
  "Nasza działalność rozpoczęła się w 2015 roku od inicjatywy „Łapy precz od ul. Dąbrowszczaków”, której celem było powstrzymanie zmiany nazwy ulicy w ramach tzw. dekomunizacji. Organizowaliśmy protesty, debaty, pokazy filmowe, wydarzenia rocznicowe, zbiórki podpisów oraz działania na rzecz przywracania pamięci o Dąbrowszczakach, współpracując również z organizacjami zagranicznymi.",
  "W 2017 roku powołaliśmy Stowarzyszenie Ochotnicy Wolności, poszerzając zakres naszej działalności. Realizowaliśmy m.in. projekty wydawnicze, komiks o Dąbrowszczakach, publikację pamiętników polskich ochotników, mural w Warszawie oraz międzynarodowe projekty badawcze.",
  "Pamięć o ochotnikach Brygad Międzynarodowych, ich odwadze i wartościach, pozostaje dla nas szczególnie ważna wobec narastającego nacjonalizmu, uprzedzeń i nierówności. Wierzymy, że historia Dąbrowszczaków i ich walki „za wolność waszą i naszą” zasługuje na pamięć i pielęgnowanie.",
] as const;

/**
 * Sekcja „o nas” — układ BB; tło zdjęcia dochodzi z powiększonego hero bg.
 * Na końcu: mural full-bleed, od krawędzi do krawędzi.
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
            {LEAD}
          </h2>
        </div>

        <div className="dabrow__aside">
          {ASIDE.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>
      </div>

      <figure className="dabrow__mural">
        <Image
          src="/brand/mural-no-pasaran.jpg"
          alt="Mural ¡No Pasarán — Za wolność waszą i naszą, Dąbrowszczacy"
          width={1024}
          height={521}
          className="dabrow__mural-img"
          sizes="100vw"
          priority={false}
        />
      </figure>
    </section>
  );
}
