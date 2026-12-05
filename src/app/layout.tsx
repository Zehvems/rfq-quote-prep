import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";

export const metadata: Metadata = {
  title: "RFQ Quote Prep — Ekstrakcja i weryfikacja zapytań ofertowych",
  description:
    "Narzędzie B2B zamieniające maile RFQ w ustrukturyzowane dane do wyceny: ekstrakcja AI, human review i bramka decyzyjna.",
  openGraph: {
    title: "RFQ Quote Prep",
    description:
      "AI wyodrębnia pozycje z zapytań ofertowych, człowiek je weryfikuje i zatwierdza przed wyceną.",
    type: "website",
    locale: "pl_PL",
  },
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pl">
      <body className="bg-[#F8FAFC] text-slate-900 antialiased selection:bg-slate-900 selection:text-white">{children}</body>
    </html>
  );
}
