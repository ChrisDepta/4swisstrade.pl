import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.4swisstrade.pl"),
  title: { default: "4 Swiss Trade – ekspresy i serwis 4Swiss", template: "%s | 4 Swiss Trade" },
  description: "Ekspresy 4Swiss, dobór urządzeń oraz autoryzowany serwis. Sprzedaż w ncoffee.pl i profesjonalne zgłoszenia serwisowe w cafixo.pl.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "pl_PL", url: "https://www.4swisstrade.pl", siteName: "4 Swiss Trade", title: "4 Swiss Trade – ekspresy i serwis 4Swiss", description: "Ekspresy 4Swiss, dobór urządzeń oraz autoryzowany serwis. Sprzedaż w ncoffee.pl i profesjonalne zgłoszenia serwisowe w cafixo.pl." },
  icons: { icon: "/images/favicon.png", apple: "/images/favicon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl" suppressHydrationWarning data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
