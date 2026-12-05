import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import { SiteMenu } from "@/components/SiteMenu";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Stowarzyszenie Ochotnicy Wolności",
  description:
    "Upowszechniamy wiedzę historyczną i działamy na rzecz pamięci o osobach, organizacjach i ruchach wykluczonych z dominującej narracji historycznej.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" className={`${montserrat.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col bg-white font-sans text-[var(--ow-text)]">
        <LanguageProvider>
          <SiteMenu />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
