import type { Metadata, Viewport } from "next";
import { Playfair_Display } from "next/font/google";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { FavoritesProvider } from "@/context/FavoritesContext";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aurelis Developments | Serein Residences, Surat",
  description:
    "An architectural atelier creating quiet luxury residences in Gujarat, India. Discover Serein Residences — an exercise in understated restraint, light wells, and natural limestone.",
  keywords: [
    "Aurelis Developments",
    "Serein Residences",
    "Luxury Real Estate Surat",
    "Architectural Homes Gujarat",
    "NovaCreatives Architecture Showcase",
  ],
  authors: [{ name: "NovaCreatives & Aurelis Developments" }],
  openGraph: {
    title: "Aurelis Developments | Serein Residences",
    description:
      "Sculptural residences defined by light, proportion, and bespoke limestone architecture. Surat, Gujarat.",
    siteName: "Aurelis Developments",
    locale: "en_IN",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f9f8f5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f9f8f5] text-[#121314]">
        <FavoritesProvider>
          {children}
        </FavoritesProvider>
      </body>
    </html>
  );
}
