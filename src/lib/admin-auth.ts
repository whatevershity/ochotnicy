import { createHmac, timingSafeEqual } from "node:crypto";

const COOKIE = "ow_admin";
const MAX_AGE_SEC = 60 * 60 * 24 * 14; // 14 dni

function secret(): string {
  return process.env.ADMIN_PASSWORD?.trim() ?? "";
}

function sign(value: string): string {
  const key = secret() || "local-dev-only";
  return createHmac("sha256", key).update(value).digest("hex");
}

export function adminPasswordConfigured(): boolean {
  return secret() !== "";
}

export function checkAdminPassword(password: string): boolean {
  const expected = secret();
  if (!expected) {
    // lokalnie / bez sekretu — wpuszczamy (mock fallback)
    return true;
  }
  const a = Buffer.from(password);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function makeAdminCookie(): string {
  const payload = `ok.${Date.now()}`;
  const token = `${payload}.${sign(payload)}`;
  const secure =
    process.env.NODE_ENV === "production" ? "; Secure; SameSite=Lax" : "; SameSite=Lax";
  return `${COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; Max-Age=${MAX_AGE_SEC}${secure}`;
}

export function clearAdminCookie(): string {
  return `${COOKIE}=; Path=/; HttpOnly; Max-Age=0; SameSite=Lax`;
}

export function isAdminRequest(request: Request): boolean {
  const expected = secret();
  if (!expected) return true;
  const raw = request.headers.get("cookie") ?? "";
  const match = raw
    .split(";")
    .map((p) => p.trim())
    .find((p) => p.startsWith(`${COOKIE}=`));
  if (!match) return false;
  const token = decodeURIComponent(match.slice(COOKIE.length + 1));
  const parts = token.split(".");
  if (parts.length < 3) return false;
  const sig = parts.pop()!;
  const payload = parts.join(".");
  const want = sign(payload);
  try {
    return timingSafeEqual(Buffer.from(sig), Buffer.from(want));
  } catch {
    return false;
  }
}

/** Dla Server Components — cookie z next/headers */
export function isAdminCookieHeader(cookieHeader: string | null): boolean {
  if (!secret()) return true;
  if (!cookieHeader) return false;
  const fake = new Request("http://local", {
    headers: { cookie: cookieHeader },
  });
  return isAdminRequest(fake);
}
