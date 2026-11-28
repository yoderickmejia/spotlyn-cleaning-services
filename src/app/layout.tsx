import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import { site } from "@/config/site";
import { JsonLd } from "@/components/JsonLd";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hanken",
  display: "swap",
});

const homeTitle = `House Cleaning in ${site.serviceRegion} | ${site.shortName}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: homeTitle,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  category: "Home Services",
  keywords: [
    `house cleaning ${site.city}`,
    `cleaning services ${site.city} ${site.state}`,
    "Orlando house cleaning",
    "residential cleaning",
    "deep cleaning",
    "recurring cleaning",
    "move out cleaning",
    "Airbnb cleaning",
    "Spotlyn Cleaning Services",
  ],
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    siteName: site.name,
    title: homeTitle,
    description: site.description,
    url: site.url,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/images/logos/spotlyn-logo.svg", type: "image/svg+xml" },
      { url: "/images/logos/spotlyn-logo.png" },
    ],
    apple: "/images/logos/spotlyn-logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f4c5c",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${hanken.variable}`}>
      <body>
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
