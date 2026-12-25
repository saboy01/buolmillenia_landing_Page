import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://buolmillenia.com"),
  title: { default: "Buol Millenia | Mitra Digitalisasi Indonesia", template: "%s | Buol Millenia" },
  description: "Buol Millenia membantu bisnis dan instansi bertumbuh melalui software, pengelolaan server, dan pengadaan perangkat digital.",
  keywords: ["Buol Millenia", "software Buol", "digitalisasi Buol", "pengelolaan server", "pengadaan komputer"],
  openGraph: { title: "Buol Millenia — Saatnya Bisnis Bertumbuh Digital", description: "Partner teknologi dari Buol untuk langkah digitalisasi yang lebih terarah.", type: "website", locale: "id_ID" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body className="font-sans antialiased">{children}</body></html>;
}
