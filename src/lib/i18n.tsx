"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "pl" | "en";

const STORAGE_KEY = "ow-lang";

type Dict = Record<string, string>;

const pl: Dict = {
  "nav.home": "Strona główna",
  "nav.news": "Aktualności",
  "nav.dabrowszczacy": "Dąbrowszczacy",
  "nav.projects": "Projekty",
  "nav.campaign": "Kampania „Łapy precz…”",
  "nav.donations": "Darowizny",
  "nav.contact": "Kontakt",
  "nav.openMenu": "Otwórz menu",
  "nav.closeMenu": "Zamknij menu",
  "nav.closeMenuScrim": "Zamknij menu",
  "lang.toEn": "Switch to English",
  "lang.toPl": "Przełącz na polski",

  "hero.eyebrow": "Upowszechnianie wiedzy historycznej",
  "hero.titleA": "Stowarzyszenie",
  "hero.titleB1": "Ochotnicy",
  "hero.titleB2": "Wolności",
  "hero.lead":
    "Przywracamy pamięć o osobach, organizacjach i ruchach, które zostały pominięte lub wyparte z głównego nurtu narracji historycznej.",

  "about.label": "o nas",
  "about.title": "Ochotnicy Wolności",
  "about.lead":
    "W centrum naszego zainteresowania znajdują się Dąbrowszczacy – antyfaszystki i antyfaszyści z Polski, którzy jako ochotniczki i ochotnicy wzięli udział w hiszpańskiej wojnie domowej (1936-1939) walcząc z faszyzmem w obronie Republiki Hiszpańskiej.",
  "about.p1":
    "Nasza działalność rozpoczęła się w 2015 roku od inicjatywy „Łapy precz od ul. Dąbrowszczaków”, której celem było powstrzymanie zmiany nazwy ulicy w ramach tzw. dekomunizacji. Organizowaliśmy protesty, debaty, pokazy filmowe, wydarzenia rocznicowe, zbiórki podpisów oraz działania na rzecz przywracania pamięci o Dąbrowszczakach, współpracując również z organizacjami zagranicznymi.",
  "about.p2":
    "W 2017 roku powołaliśmy Stowarzyszenie Ochotnicy Wolności, poszerzając zakres naszej działalności. Realizowaliśmy m.in. projekty wydawnicze, komiks o Dąbrowszczakach, publikację pamiętników polskich ochotników, mural w Warszawie oraz międzynarodowe projekty badawcze.",
  "about.p3":
    "Pamięć o ochotnikach Brygad Międzynarodowych, ich odwadze i wartościach, pozostaje dla nas szczególnie ważna wobec narastającego nacjonalizmu, uprzedzeń i nierówności. Wierzymy, że historia Dąbrowszczaków i ich walki „za wolność waszą i naszą” zasługuje na pamięć i pielęgnowanie.",
  "about.cta": "Kim byli Dąbrowszczacy?",
  "about.photoCap": "Odsłonięcie muralu, Warszawa 2025.",
  "about.mobile.p1":
    "W centrum naszej działalności znajdują się Dąbrowszczacy – polskie ochotniczki i ochotnicy, którzy walczyli z faszyzmem w obronie Republiki Hiszpańskiej podczas wojny domowej w latach 1936–1939.",
  "about.mobile.p2":
    "Działamy od 2015 roku, kiedy powstała inicjatywa „Łapy precz od ul. Dąbrowszczaków”, sprzeciwiająca się zmianie nazwy ulicy w ramach tzw. dekomunizacji. Organizowaliśmy protesty, debaty, pokazy filmowe i wydarzenia rocznicowe, angażując się w przywracanie pamięci o Dąbrowszczakach także we współpracy z organizacjami zagranicznymi.",
  "about.mobile.p3":
    "Pamięć o Dąbrowszczakach, ich odwadze i zaangażowaniu, wyrażonym w haśle „za wolność waszą i naszą”, pozostaje dla nas ważna i zasługuje na pielęgnowanie.",
  "about.mobile.cta": "KIM BYLI DĄBROWSZCZACY?",

  "donations.title": "Darowizny",
  "donations.mobileTitle": "Wesprzyj nas!",
  "donations.lead":
    "Jeśli chcesz wesprzeć opiekę nad dziedzictwem Dąbrowszczaków — badania archiwalne, uroczystości i codzienną pracę Stowarzyszenia — najwygodniej zrobisz to przez BuyCoffee albo klasycznym przelewem.",
  "donations.coffeeBadge": "BuyCoffee",
  "donations.coffeeTitle": "Postaw nam kawę",
  "donations.coffeeText":
    "Szybkie, jednorazowe wsparcie online — bez przepisywania numeru konta. Każda wpłata pomaga utrzymać badania, upamiętnienia i pracę Stowarzyszenia.",
  "donations.coffeeBtn": "Wesprzyj na BuyCoffee",
  "donations.transfer": "Przelew",
  "donations.org": "Stowarzyszenie Ochotnicy Wolności",
  "donations.account": "Numer konta",
  "donations.iban": "IBAN",
  "donations.bank": "Bank",
  "donations.bic": "BIC (SWIFT)",
  "donations.callout": "W tytule przelewu napisz:",
  "donations.calloutWord": "Darowizna",
  "donations.photoAlt":
    "Pięć kobiet w białych fartuchach — historyczne zdjęcie archiwalne",

  "news.title": "Aktualności",
  "news.empty": "Brak aktualności. Dodaj wpis w panelu /admin.",
  "news.more": "Zobacz wszystkie",
  "news.moreBtn": "ZOBACZ WIĘCEJ",
  "news.readMore": "czytaj dalej",
  "news.learnMore": "Dowiedz się więcej:",
  "news.back": "Wróć do aktualności",
  "news.minRead": "min czytania",

  "projects.title": "Nasze projekty",
  "projects.more": "Wszystkie projekty",

  "historia.category": "Historia",
  "historia.title": "Kim byli Dąbrowszczacy?",
  "historia.lead":
    "Dąbrowszczacy to polskie ochotniczki i ochotnicy, którzy w latach 1936–1939 wzięli udział w hiszpańskiej wojnie domowej. Po wybuchu buntu faszystowskich generałów przeciwko Republice Hiszpańskiej do Hiszpanii przybyły dziesiątki tysięcy antyfaszystów z całego świata. Wśród nich znalazło się około 5 tysięcy osób z Polski – jedna z najliczniejszych grup narodowych w Brygadach Międzynarodowych.",
  "historia.p1":
    "Polscy ochotnicy utworzyli własny batalion, a później XIII Brygadę Międzynarodową imienia Jarosława Dąbrowskiego. Od nazwiska patrona zaczęto ich nazywać Dąbrowszczakami. Walczyli w niemal wszystkich najważniejszych bitwach wojny – pod Madrytem, nad Jaramą, pod Brunete czy nad Ebro. Wierzyli, że jeśli padnie Madryt, padnie też Warszawa, i że ich walka jest walką „za wolność waszą i naszą”.",
  "historia.p2":
    "W szeregach Brygad Międzynarodowych znaleźli się ludzie o różnych poglądach – komuniści, socjaliści, anarchiści, demokraci i inni. Łączyła ich przede wszystkim chęć obrony Republiki przed faszyzmem. Wielu z nich nie mogło później wrócić do Polski, bo władze pozbawiły ich obywatelstwa za udział w wojnie w Hiszpanii.",
  "historia.p3":
    "Dziś Stowarzyszenie Ochotnicy Wolności przypomina ich historię i postawy, uznając, że pamięć o tych antyfaszystowskich ochotnikach zasługuje na to, by była pielęgnowana i przywracana.",
  "historia.back": "Wróć do strony głównej",
  "historia.gallery": "Zdjęcia archiwalne",

  "footer.nav": "Nawigacja",
  "footer.admin": "Admin",
  "footer.addPost": "Dodaj wpis",
  "footer.contact": "Kontakt",
  "footer.privacy": "Polityka prywatności",
  "footer.about": "O nas",
  "footer.campaign": "„Łapy precz…”",
};

const en: Dict = {
  "nav.home": "Home",
  "nav.news": "News",
  "nav.dabrowszczacy": "Dąbrowszczacy",
  "nav.projects": "Projects",
  "nav.campaign": "“Hands off…” campaign",
  "nav.donations": "Donate",
  "nav.contact": "Contact",
  "nav.openMenu": "Open menu",
  "nav.closeMenu": "Close menu",
  "nav.closeMenuScrim": "Close menu",
  "lang.toEn": "Switch to English",
  "lang.toPl": "Switch to Polish",

  "hero.eyebrow": "Spreading historical knowledge",
  "hero.titleA": "Association",
  "hero.titleB1": "Volunteers",
  "hero.titleB2": "of Freedom",
  "hero.lead":
    "We restore the memory of people, organisations and movements left out or erased from the dominant historical narrative.",

  "about.label": "about us",
  "about.title": "Volunteers of Freedom",
  "about.lead":
    "At the centre of our work are the Dąbrowszczacy — antifascists from Poland who volunteered in the Spanish Civil War (1936–1939), fighting fascism in defence of the Spanish Republic.",
  "about.p1":
    "Our work began in 2015 with the “Hands off Dąbrowszczaków Street” initiative, opposing the renaming of the street under so-called decommunisation. We organised protests, debates, film screenings, anniversary events, petition drives and other actions to restore the memory of the Dąbrowszczacy, also working with organisations abroad.",
  "about.p2":
    "In 2017 we founded the Volunteers of Freedom Association and broadened our activities: publishing projects, a comic about the Dąbrowszczacy, memoirs of Polish volunteers, a mural in Warsaw, and international research.",
  "about.p3":
    "The memory of International Brigade volunteers, their courage and values, matters especially amid rising nationalism, prejudice and inequality. We believe the history of the Dąbrowszczacy and their fight “for your freedom and ours” deserves to be remembered and cared for.",
  "about.cta": "Who were the Dąbrowszczacy?",
  "about.photoCap": "Mural unveiling, Warsaw 2025.",
  "about.mobile.p1":
    "At the heart of our work are the Dąbrowszczacy — Polish volunteers who fought fascism in defence of the Spanish Republic during the Civil War of 1936–1939.",
  "about.mobile.p2":
    "We have been active since 2015, when the “Hands off Dąbrowszczaków Street” initiative opposed renaming the street under so-called decommunisation. We organised protests, debates, film screenings and anniversary events, also working with organisations abroad.",
  "about.mobile.p3":
    "The memory of the Dąbrowszczacy, their courage and commitment expressed in the slogan “for your freedom and ours”, remains important to us and deserves to be nurtured.",
  "about.mobile.cta": "WHO WERE THE DĄBROWSZCZACY?",

  "donations.title": "Donate",
  "donations.mobileTitle": "Support us!",
  "donations.lead":
    "If you want to support care for the Dąbrowszczacy heritage — archival research, commemorations and the Association’s everyday work — the easiest way is BuyCoffee or a classic bank transfer.",
  "donations.coffeeBadge": "BuyCoffee",
  "donations.coffeeTitle": "Buy us a coffee",
  "donations.coffeeText":
    "Quick one-off online support — no need to copy an account number. Every gift helps sustain research, commemorations and the Association’s work.",
  "donations.coffeeBtn": "Support on BuyCoffee",
  "donations.transfer": "Bank transfer",
  "donations.org": "Volunteers of Freedom Association",
  "donations.account": "Account number",
  "donations.iban": "IBAN",
  "donations.bank": "Bank",
  "donations.bic": "BIC (SWIFT)",
  "donations.callout": "In the transfer title write:",
  "donations.calloutWord": "Donation",
  "donations.photoAlt":
    "Five women in white coats — archival historical photograph",

  "news.title": "News",
  "news.empty": "No news yet. Add a post in /admin.",
  "news.more": "See all",
  "news.moreBtn": "SEE MORE",
  "news.readMore": "read more",
  "news.learnMore": "Learn more:",
  "news.back": "Back to news",
  "news.minRead": "min read",

  "projects.title": "Our projects",
  "projects.more": "All projects",

  "historia.category": "History",
  "historia.title": "Who were the Dąbrowszczacy?",
  "historia.lead":
    "The Dąbrowszczacy were Polish volunteers who took part in the Spanish Civil War in 1936–1939. After fascist generals rebelled against the Spanish Republic, tens of thousands of antifascists from around the world came to Spain. Among them were about 5,000 people from Poland — one of the largest national groups in the International Brigades.",
  "historia.p1":
    "Polish volunteers formed their own battalion and later the XIII International Brigade named after Jarosław Dąbrowski. From their patron’s name they became known as the Dąbrowszczacy. They fought in nearly all the war’s major battles — Madrid, Jarama, Brunete, the Ebro. They believed that if Madrid fell, Warsaw would fall too, and that their fight was “for your freedom and ours”.",
  "historia.p2":
    "The International Brigades included people of many views — communists, socialists, anarchists, democrats and others. What united them was defence of the Republic against fascism. Many could not later return to Poland, stripped of citizenship for fighting in Spain.",
  "historia.p3":
    "Today the Volunteers of Freedom Association recalls their history and stance, believing the memory of these antifascist volunteers deserves to be nurtured and restored.",
  "historia.back": "Back to home",
  "historia.gallery": "Archival photographs",

  "footer.nav": "Navigation",
  "footer.admin": "Admin",
  "footer.addPost": "Add a post",
  "footer.contact": "Contact",
  "footer.privacy": "Privacy policy",
  "footer.about": "About us",
  "footer.campaign": "“Hands off…”",
};

const DICTS: Record<Lang, Dict> = { pl, en };

type I18nContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("pl");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "pl" || saved === "en") {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      /* private mode / blocked storage */
    }
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* private mode / blocked storage */
    }
    document.documentElement.lang = next;
  }, []);

  const t = useCallback(
    (key: string) => DICTS[lang][key] ?? DICTS.pl[key] ?? key,
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within LanguageProvider");
  }
  return ctx;
}
