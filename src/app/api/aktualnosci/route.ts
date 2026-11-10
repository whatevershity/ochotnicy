import { randomUUID } from "node:crypto";
import { requireIdentity } from "../../../../cursor/identity";
import {
  DEFAULT_IMAGE,
  slugExists,
  slugifyTitle,
} from "@/lib/aktualnosci";
import { sql } from "@/lib/db";

const MAX_IMAGE_BYTES = 1_500_000;

export async function POST(request: Request) {
  const identity = await requireIdentity(request);
  if (identity instanceof Response) return identity;
  if (identity.kind === "key") {
    return Response.json({ error: "Niedozwolone." }, { status: 403 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "Niepoprawne dane." }, { status: 400 });
  }

  const title = String(form.get("title") ?? "").trim();
  const date = String(form.get("date") ?? "").trim();
  const excerpt = String(form.get("excerpt") ?? "").trim();
  const body = String(form.get("body") ?? "").trim();
  const imageUrlRaw = String(form.get("imageUrl") ?? "").trim();
  const listOnly = form.get("listOnly") === "on" || form.get("listOnly") === "true";
  const kind =
    form.get("kind") === "artykul" || listOnly ? "artykul" : "aktualnosc";

  if (!title) {
    return Response.json({ error: "Podaj tytuł." }, { status: 400 });
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return Response.json(
      { error: "Data musi być w formacie RRRR-MM-DD." },
      { status: 400 },
    );
  }
  if (!listOnly && !body) {
    return Response.json({ error: "Podaj treść wpisu." }, { status: 400 });
  }

  let slug = slugifyTitle(title);
  if (!slug) slug = `wpis-${date}`;
  if (await slugExists(slug)) {
    slug = `${slug}-${date}`;
  }
  if (await slugExists(slug)) {
    slug = `${slug}-${randomUUID().slice(0, 8)}`;
  }

  let imageUrl: string | null = null;
  let imageBytes: Buffer | null = null;
  let imageMime: string | null = null;

  const file = form.get("image");
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_IMAGE_BYTES) {
      return Response.json(
        { error: "Zdjęcie jest za duże (max ok. 1,5 MB)." },
        { status: 400 },
      );
    }
    const mime = file.type || "image/jpeg";
    if (!mime.startsWith("image/")) {
      return Response.json(
        { error: "Plik musi być obrazem." },
        { status: 400 },
      );
    }
    imageBytes = Buffer.from(await file.arrayBuffer());
    imageMime = mime;
  } else if (imageUrlRaw) {
    if (!/^https?:\/\//i.test(imageUrlRaw) && !imageUrlRaw.startsWith("/")) {
      return Response.json(
        { error: "Adres zdjęcia musi zaczynać się od http(s) lub /." },
        { status: 400 },
      );
    }
    imageUrl = imageUrlRaw;
  }

  const id = randomUUID();
  await sql(
    `insert into posts (
       id, slug, title, date, excerpt, body, kind, list_only,
       image_url, image_bytes, image_mime
     ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
    [
      id,
      slug,
      title,
      date,
      excerpt,
      body || excerpt,
      kind,
      listOnly,
      imageUrl,
      imageBytes,
      imageMime,
    ],
  );

  const image =
    imageBytes != null
      ? `/api/media/${id}`
      : imageUrl ?? DEFAULT_IMAGE;

  return Response.json(
    {
      ok: true,
      slug,
      href: listOnly ? `/aktualnosci#${slug}` : `/aktualnosci/${slug}`,
      image,
    },
    { headers: { "cache-control": "private, no-store" } },
  );
}
