"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  PROJEKTY,
  PROJEKTY_DEFAULT_ID,
  PROJEKTY_QUOTE_IMAGE,
  type Projekt,
} from "@/lib/projekty";

function FeaturePanel({ project }: { project: Projekt }) {
  return (
    <div className="projekty__feature">
      <div className="projekty__feature-media">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          className="projekty__feature-img"
          sizes="(max-width: 900px) 94vw, 58vw"
          priority
        />
      </div>
      <div className="projekty__feature-copy">
        <h3 className="projekty__feature-title">{project.title}</h3>
        <div className="projekty__feature-body">
          {project.body.map((p) => (
            <p key={p.slice(0, 48)}>{p}</p>
          ))}
        </div>
        {project.cta ? (
          <p className="projekty__feature-cta">
            <a
              className="news__more-inline"
              href={project.cta.href}
              {...(project.cta.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {project.cta.label}
            </a>
          </p>
        ) : null}
      </div>
    </div>
  );
}

function ThumbCard({
  project,
  active,
  onSelect,
}: {
  project: Projekt;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={`projekty__thumb${active ? " is-active" : ""}`}
      onClick={onSelect}
      aria-pressed={active}
      aria-label={`Pokaż projekt: ${project.title}`}
    >
      <span className="projekty__thumb-media">
        <Image
          src={project.image}
          alt=""
          fill
          className="projekty__thumb-img"
          sizes="(max-width: 900px) 44vw, 22vw"
        />
      </span>
      <span className="projekty__thumb-title">{project.title}</span>
      <span className="projekty__thumb-teaser">{project.teaser}</span>
    </button>
  );
}

/**
 * Sekcja Projekty — duży wyróżniony projekt (domyślnie mural),
 * obok miniatury + cytat jako obraz; klik zamienia wyróżnienie.
 */
export function ProjektySection() {
  const [activeId, setActiveId] = useState(PROJEKTY_DEFAULT_ID);

  const active = useMemo(
    () => PROJEKTY.find((p) => p.id === activeId) ?? PROJEKTY[0],
    [activeId],
  );

  const thumbs = useMemo(
    () => PROJEKTY.filter((p) => p.id !== active.id),
    [active.id],
  );

  return (
    <section id="projekty" aria-labelledby="projekty-heading" className="projekty">
      <div className="projekty__inner">
        <header className="home-head">
          <div className="home-head__bar">
            <h2 id="projekty-heading" className="home-head__title">
              Projekty
            </h2>
          </div>
        </header>

        <div className="projekty__stage">
          <FeaturePanel project={active} />

          <aside className="projekty__side">
            <figure className="projekty__quote">
              <Image
                src={PROJEKTY_QUOTE_IMAGE}
                alt="Cytat z dziennika Bobrusia"
                width={694}
                height={713}
                className="projekty__quote-img"
                sizes="(max-width: 900px) 94vw, 28vw"
              />
            </figure>

            <div className="projekty__thumbs">
              {thumbs.map((project) => (
                <ThumbCard
                  key={project.id}
                  project={project}
                  active={false}
                  onSelect={() => setActiveId(project.id)}
                />
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
