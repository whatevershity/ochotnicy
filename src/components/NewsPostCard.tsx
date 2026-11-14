import Image from "next/image";
import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import {
  formatAktualnoscDate,
  hrefForAktualnoscCard,
  isArtykulyKind,
  labelForExternalHref,
  labelForKind,
  type Aktualnosc,
} from "@/lib/aktualnosci";

/**
 * Długość opisu jak na karcie stałego artykułu (Dąbrowszczacy…)
 * — bez ucinania w pół zdania.
 */
export const NEWS_EXCERPT_TARGET =
  "– Dąbrowszczaków zostaje! – takie było hasło młodych ludzi, którzy mimo zimna zorganizowali akcję na ulicach warszawskiej Pragi. W pobliżu Bazaru Różyckiego zbierali podpisy pod petycją i rozdawali ulotki."
    .length;

export function shortenNewsExcerpt(
  text: string,
  target = NEWS_EXCERPT_TARGET,
): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= target + 12) {
    return clean.replace(/\u2026|\.{3}\s*$/, "").trim();
  }

  const slice = clean.slice(0, target + 24);
  const sentenceEnds = [...slice.matchAll(/[.!?](?=\s|$)/g)];
  if (sentenceEnds.length > 0) {
    const last = sentenceEnds[sentenceEnds.length - 1];
    const end = (last.index ?? 0) + 1;
    if (end >= Math.floor(target * 0.55)) {
      return slice.slice(0, end).trim();
    }
  }

  const wordBreak = slice.lastIndexOf(" ");
  if (wordBreak > Math.floor(target * 0.55)) {
    return `${slice.slice(0, wordBreak).replace(/[.,;:–—-]+$/, "").trim()}…`;
  }

  return `${slice.trim()}…`;
}

type NewsPostCardProps = {
  post: Aktualnosc;
  /** np. szersze karty na archiwum */
  sizes?: string;
  headingLevel?: "h2" | "h3";
};

function CardLink({
  href,
  external,
  className,
  children,
  ...rest
}: {
  href: string;
  external: boolean;
  className?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "className" | "children">) {
  if (external) {
    return (
      <a
        href={href}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} {...rest}>
      {children}
    </Link>
  );
}

/**
 * Karta aktualności — ten sam układ co na stronie głównej
 * (zdjęcie, data/etykieta, tytuł, opis, „czytaj dalej”).
 */
export function NewsPostCard({
  post,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  headingLevel = "h3",
}: NewsPostCardProps) {
  const showKindLabel = isArtykulyKind(post.kind);
  const kindLabel = labelForKind(post.kind);
  const source = (post.excerpt || post.body).replace(/\s+/g, " ").trim();
  const excerpt = shortenNewsExcerpt(source);
  const { href, external } = hrefForAktualnoscCard(post);
  const TitleTag = headingLevel;
  const moreLabel = external ? labelForExternalHref(href) : "czytaj dalej";
  const moreClass = external
    ? "news__more-inline news__more-inline--external"
    : "news__more-inline";

  return (
    <li id={post.slug} className="news__card">
      <article className="news__card-inner">
        <CardLink
          href={href}
          external={external}
          className="news__thumb"
          tabIndex={-1}
          aria-hidden
        >
          <Image
            src={post.image}
            alt=""
            fill
            className="news__thumb-img"
            sizes={sizes}
            unoptimized={
              post.image.startsWith("/api/") || post.image.startsWith("http")
            }
          />
        </CardLink>
        {showKindLabel ? (
          <p className="news__date news__date--kind">{kindLabel}</p>
        ) : (
          <time className="news__date" dateTime={post.date}>
            {formatAktualnoscDate(post.date)}
          </time>
        )}
        <TitleTag className="news__card-title">
          <CardLink href={href} external={external}>
            {post.title}
          </CardLink>
        </TitleTag>
        {excerpt ? <p className="news__excerpt">{excerpt}</p> : null}
        <CardLink href={href} external={external} className={moreClass}>
          {moreLabel}
        </CardLink>
      </article>
    </li>
  );
}
