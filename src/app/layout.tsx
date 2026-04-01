import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "JUYO - Agence de communication & marketing digital",
  description: "JUYO est une agence de communication & marketing digital spécialisée dans le développement web, le marketing, et les campagnes publicitaires.",
  keywords: ["Agence de communication", "marketing digital", "développement web", "publicité", "JUYO"],
  openGraph: {
    title: "JUYO - Agence de communication & marketing digital",
    description: "Découvrez notre agence de communication et de marketing digital. Expertise en développement, marketing et ads.",
    url: "https://juyo-agence.fr",
    siteName: "JUYO Agence",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gradient-to-br from-slate-50 to-slate-100 text-slate-900 font-sans">
        {children}
      </body>
    </html>
  );
}
