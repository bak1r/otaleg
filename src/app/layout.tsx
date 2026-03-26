import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "OTA Hukuk Bürosu | İstanbul Avukatlık & Hukuki Danışmanlık",
  description:
    "OTA Hukuk Bürosu, 2016'dan bu yana İstanbul Etiler'de kapsamlı ve nitelikli hukuki danışmanlık hizmeti sunmaktadır.",
  keywords:
    "avukat istanbul, hukuk bürosu, ota hukuk, etiler avukat, hukuki danışmanlık, aydın tay",
  openGraph: {
    title: "OTA Hukuk Bürosu | İstanbul",
    description: "Evrensel adalet ilkeleri merkezinde, güvenilir ve çözüm odaklı hukuki hizmet.",
    url: "https://otalegal.com",
    siteName: "OTA Legal",
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "https://otalegal.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "OTA Hukuk Bürosu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OTA Hukuk Bürosu | İstanbul",
    description: "Evrensel adalet ilkeleri merkezinde, güvenilir ve çözüm odaklı hukuki hizmet.",
    images: ["https://otalegal.com/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${inter.variable} ${cormorant.variable}`}>
      <head>
        <link rel="icon" href="/icon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/icon.png" />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
