import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { TopNav } from "@/components/TopNav";
import { Footer } from "@/components/Footer";
import { LangBootstrap } from "@/components/LangBootstrap";

export const metadata: Metadata = {
  metadataBase: new URL("https://daofaziran.psyverse.fun"),
  title: "Dao Fa Ziran · 道法自然 — The Five Planes of Reality",
  description:
    "人法地，地法天，天法道，道法自然 — Five planes (Man · Earth · Heaven · Tao · Nature), five theories (Neo-Confucianism · Market Economy · Dataism · Evolution · String Theory), and the thinkers who built them. A bilingual study from Pythagoras to Witten.",
  keywords: [
    "Dao Fa Ziran",
    "道法自然",
    "Five Planes",
    "五位面",
    "Laozi",
    "Tao Te Ching",
    "Neo-Confucianism",
    "Dataism",
    "evolution",
    "string theory",
    "wuxing",
    "五行",
    "Gewenbo",
    "Psyverse",
    "philosophy of reality",
    "Chinese philosophy",
    "civilization",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Dao Fa Ziran · 道法自然 — The Five Planes" }],
    title: "Dao Fa Ziran · 道法自然 — The Five Planes of Reality",
    description:
      "Man follows Earth · Earth follows Heaven · Heaven follows Tao · Tao follows Nature. Five planes, five theories, twenty-five centuries of thinkers — one map.",
    url: "https://daofaziran.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "Dao Fa Ziran · 道法自然",
    description:
      "Five planes of reality. Five theories. Twenty-five centuries of thinkers — one map.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#0b0a08" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="lang-en">
      <body className="parchment">
        <LangBootstrap />
        <TopNav />
        <main>{children}</main>
        <Footer />
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
