import { connection } from "next/server";
import { AktualnosciPageClient } from "@/components/AktualnosciPageClient";
import { getAllAktualnosci } from "@/lib/aktualnosci";

export const metadata = {
  title: "Aktualności — Stowarzyszenie Ochotnicy Wolności",
  description: "Najnowsze działania, upamiętnienia i wydarzenia stowarzyszenia.",
};

export const instant = false;

export default async function AktualnosciPage() {
  await connection();
  const posts = (await getAllAktualnosci()).filter(
    (p) => p.slug !== "wpis-z-panelu",
  );

  return <AktualnosciPageClient posts={posts} />;
}
