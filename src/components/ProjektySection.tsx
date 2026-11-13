"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PROJEKTY, PROJEKTY_DEFAULT_ID, type Projekt } from "@/lib/projekty";
import { renderInlineMarkdown } from "@/lib/simple-markdown";

function ProjectMedia({
  project,
  sizes,
  priority = false,
  className,
}: {
  project: Projekt;
  sizes: string;
  priority?: boolean;
  className: string;
}) {
  if (!project.image) {
    return (
      <span
        className={`${className} projekty__media-empty`}
        aria-label={project.imageAlt}
        role="img"
      />
    );
  }

  const fitClass =
    project.imageFit === "contain" ? " projekty__img--contain" : "";

  return (
    <Image
      src={project.image}
      alt={project.imageAlt}
      fill
      className={`${className}${fitClass}`}
      sizes={sizes}
      priority={priority}
      unoptimized
    />
  );
}

function FeaturePanel({ project }: { project: Projekt }) {
  const [lead, ...rest] = project.body;

  return (
    <div className="projekty__feature" key={project.id}>
      <div className="projekty__feature-media">
        <ProjectMedia
          project={project}
          className="projekty__feature-img"
          sizes="(max-width: 900px) 94vw, 58vw"
          priority
        />
      </div>

      <div className="projekty__feature-copy">
        <p className="projekty__feature-label">Projekt</p>
        <h3 className="projekty__feature-title">{project.title}</h3>
        {lead ? (
          <p className="projekty__feature-lead">
            {renderInlineMarkdown(lead)}
          </p>
        ) : null}
        {rest.length ? (
          <div className="projekty__feature-body">
            {rest.map((p) => (
              <p key={p.slice(0, 48)}>{renderInlineMarkdown(p)}</p>
            ))}
          </div>
        ) : null}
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
        <ProjectMedia
          project={project}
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
 * Projekty — duże zdjęcie + opis; miniatury bez przetasowania listy.
 */
export function ProjektySection() {
  const [activeId, setActiveId] = useState(PROJEKTY_DEFAULT_ID);
  const [fade, setFade] = useState(true);

  const active = PROJEKTY.find((p) => p.id === activeId) ?? PROJEKTY[0];

  function selectProject(id: string) {
    if (id === activeId) return;
    setFade(false);
    window.setTimeout(() => {
      setActiveId(id);
      setFade(true);
    }, 140);
  }

  useEffect(() => {
    setFade(true);
  }, []);

  return (
    <section id="projekty" aria-labelledby="projekty-heading" className="projekty">
      <div className="projekty__bg" aria-hidden="true">
        <div className="projekty__bg-shade" />
      </div>

      <div className="projekty__inner">
        <header className="home-head home-head--on-dark">
          <div className="home-head__bar">
            <h2 id="projekty-heading" className="home-head__title">
              Nasze projekty
            </h2>
          </div>
        </header>

        <div className="projekty__stage">
          <div
            className={`projekty__feature-wrap${fade ? " is-in" : " is-out"}`}
          >
            <FeaturePanel project={active} />
          </div>

          <aside className="projekty__side">
            <div className="projekty__thumbs">
              {PROJEKTY.map((project) => (
                <ThumbCard
                  key={project.id}
                  project={project}
                  active={project.id === active.id}
                  onSelect={() => selectProject(project.id)}
                />
              ))}
            </div>
          </aside>
        </div>
      </div>

      {/* Telefon: pełnoszerokościowe paski → podstrona projektu */}
      <div className="projekty__stripes" aria-label="Lista projektów">
        {PROJEKTY.map((project) => (
          <Link
            key={project.id}
            href={`/projekty/${project.id}`}
            className={`projekty__stripe${project.stripeFlag ? " projekty__stripe--flag" : ""}`}
          >
            <span className="projekty__stripe-media" aria-hidden>
              {project.stripeFlag ? (
                <span className="projekty__stripe-flag">
                  <span className="projekty__stripe-flag-band projekty__stripe-flag-band--red" />
                  <span className="projekty__stripe-flag-band projekty__stripe-flag-band--yellow" />
                  <span className="projekty__stripe-flag-band projekty__stripe-flag-band--purple" />
                </span>
              ) : (
                <>
                  <ProjectMedia
                    project={project}
                    className="projekty__stripe-img"
                    sizes="100vw"
                  />
                  <span className="projekty__stripe-shade" />
                </>
              )}
            </span>
            <span className="projekty__stripe-title">{project.title}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
