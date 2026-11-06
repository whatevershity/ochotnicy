import { Reveal } from "@/components/Reveal";

const posts = [
  {
    date: "17 grudnia 2025",
    title: "Spotkanie w Urzędzie do Spraw Kombatantów i Osób Represjonowanych",
    excerpt:
      "Przedstawiciele Stowarzyszenia odbyli spotkanie z Zastępcą Szefa Urzędu Michałem Syską.",
    href: "https://www.ochotnicywolnosci.org/spotkanie-w-urzedzie-do-spraw-kombatantow-i-osob-represjonowanych/",
  },
  {
    date: "9 grudnia 2025",
    title: "Adam Lewiński upamiętniony w Katalonii",
    excerpt:
      "Katalońskie władze upamiętniły żołnierzy poległych i zaginionych w bitwie nad Ebro.",
    href: "https://www.ochotnicywolnosci.org/adam-lewinski-upamietniony-w-katalonii/",
  },
  {
    date: "6 grudnia 2025",
    title: "Międzynarodowy Kongres w Barcelonie",
    excerpt:
      "Na Uniwersytecie Barcelońskim odbył się kongres o badaniach i pamięci Brygad Międzynarodowych.",
    href: "https://www.ochotnicywolnosci.org/o-dabrowszczakach-w-barcelonie/",
  },
] as const;

export function NewsSection() {
  return (
    <section
      id="wiecej"
      aria-labelledby="aktualnosci-heading"
      className="ow-section scroll-mt-8 bg-[var(--ow-surface)]"
    >
      <div className="ow-section__inner">
        <Reveal className="ow-section__header">
          <header>
            <p className="mb-[var(--space-3)] text-sm font-medium uppercase tracking-[0.14em] text-[var(--ow-accent-dark)]">
              Aktualności
            </p>
            <h2
              id="aktualnosci-heading"
              className="text-3xl font-medium tracking-tight text-[var(--ow-heading)] sm:text-4xl"
            >
              Co u nas słychać
            </h2>
            <p className="mt-[var(--space-5)] text-base leading-relaxed text-[var(--ow-text)] sm:text-lg sm:leading-8">
              Najnowsze działania, upamiętnienia i wydarzenia — w czytelnej
              kolejności, bez przeładowania.
            </p>
          </header>
        </Reveal>

        <div className="ow-card-grid">
          {posts.map((post, index) => (
            <Reveal key={post.href} delay={index * 90}>
              <article className="ow-card">
                <time className="text-sm font-medium text-[var(--ow-muted)]">
                  {post.date}
                </time>
                <h3 className="text-xl font-medium leading-snug tracking-tight text-[var(--ow-heading)]">
                  {post.title}
                </h3>
                <p className="flex-1 text-base leading-relaxed text-[var(--ow-text)]">
                  {post.excerpt}
                </p>
                <a
                  href={post.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ow-btn ow-btn--ghost ow-btn--on-light mt-[var(--space-2)] self-start"
                >
                  Czytaj dalej
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-[var(--space-stack-lg)] flex justify-center">
          <a
            href="https://www.ochotnicywolnosci.org/aktualnosci/"
            target="_blank"
            rel="noopener noreferrer"
            className="ow-btn ow-btn--on-light"
          >
            Wszystkie aktualności
          </a>
        </Reveal>
      </div>
    </section>
  );
}
