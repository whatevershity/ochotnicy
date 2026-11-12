import {
  checkAdminPassword,
  clearAdminCookie,
  makeAdminCookie,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  let body: { password?: string } = {};
  try {
    body = (await request.json()) as { password?: string };
  } catch {
    return Response.json({ error: "Niepoprawne dane." }, { status: 400 });
  }
  if (!checkAdminPassword(String(body.password ?? ""))) {
    return Response.json({ error: "Złe hasło." }, { status: 401 });
  }
  return Response.json(
    { ok: true },
    {
      headers: {
        "set-cookie": makeAdminCookie(),
        "cache-control": "private, no-store",
      },
    },
  );
}

export async function DELETE() {
  return new Response(null, {
    status: 204,
    headers: { "set-cookie": clearAdminCookie() },
  });
}
