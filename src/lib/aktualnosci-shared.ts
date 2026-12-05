/** Typy i helpery bezpieczne dla Client Components (bez Node / pg). */

export type AktualnoscKind =
  | "aktualnosc"
  | "artykul"
  | "historia"
  | "recenzja";

export type GalleryItem = {
  src: string;
  caption?: string;
};

export type Aktualnosc = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  caption?: string;
  gallery?: GalleryItem[];
  source?: string;
  kind: AktualnoscKind;
  listOnly: boolean;
  body: string;
  fromDb?: boolean;
};

export function isArtykulyKind(kind: AktualnoscKind): boolean {
  return kind === "artykul" || kind === "historia" || kind === "recenzja";
}

export function labelForKind(kind: AktualnoscKind): string {
  switch (kind) {
    case "artykul":
      return "Artykuł";
    case "historia":
      return "Historia";
    case "recenzja":
      return "Recenzja";
    default:
      return "Aktualność";
  }
}

export function hrefForAktualnoscCard(
  post: Pick<Aktualnosc, "slug" | "body" | "source" | "listOnly">,
): { href: string; external: boolean } {
  if (!post.listOnly) {
    return { href: `/aktualnosci/${post.slug}`, external: false };
  }

  const fromBody = post.body.match(/\[[^\]]+\]\((https?:\/\/[^)\s]+)\)/);
  if (fromBody?.[1]) {
    return { href: fromBody[1], external: true };
  }

  const source = (post.source ?? "").trim();
  if (/^https?:\/\//i.test(source)) {
    return { href: source, external: true };
  }

  return { href: `/aktualnosci#${post.slug}`, external: false };
}

export function hostForExternalHref(href: string): string {
  try {
    return new URL(href).hostname.replace(/^www\./i, "") || href;
  } catch {
    return href;
  }
}

function formatDatePl(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return iso;
  const months = [
    "stycznia",
    "lutego",
    "marca",
    "kwietnia",
    "maja",
    "czerwca",
    "lipca",
    "sierpnia",
    "września",
    "października",
    "listopada",
    "grudnia",
  ];
  const day = String(Number(m[3]));
  const month = months[Number(m[2]) - 1] ?? m[2];
  return `${day} ${month} ${m[1]}`;
}

function formatDateEn(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return iso;
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const day = String(Number(m[3]));
  const month = months[Number(m[2]) - 1] ?? m[2];
  return `${day} ${month} ${m[1]}`;
}

export function formatAktualnoscDate(iso: string, lang: "pl" | "en" = "pl"): string {
  return lang === "en" ? formatDateEn(iso) : formatDatePl(iso);
}
