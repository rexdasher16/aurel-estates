import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import DemoBanner from "@/components/DemoBanner";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { siteConfig } from "@/lib/config";
import "./globals.css";

// Fonts live in src/app/fonts and are served from there (no Google download needed).
const display = localFont({
  src: [
    { path: "./fonts/Cormorant-Variable.woff2", style: "normal" },
    { path: "./fonts/Cormorant-Italic-Variable.woff2", style: "italic" },
  ],
  variable: "--nf-display",
  weight: "300 700",
  display: "swap",
});
const body = localFont({ src: "./fonts/Manrope-Variable.woff2", variable: "--nf-body", weight: "200 800", display: "swap" });

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${siteConfig.name} (demo) | ${siteConfig.tagline}`, template: `%s | AUREL ESTATES demo` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  // AUREL is fictional, so we keep it out of search results rather than let it pose as a real agency.
  robots: { index: false, follow: false },
  openGraph: { title: `${siteConfig.name} (demo)`, description: siteConfig.description, siteName: siteConfig.name, locale: "en_NG", type: "website" },
  twitter: { card: "summary_large_image", title: `${siteConfig.name} (demo)`, description: siteConfig.description },
};

export const viewport: Viewport = { themeColor: "#171717" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <a href="#main" className="sr-only z-[60] rounded-sm bg-gold px-4 py-2 text-sm font-semibold text-charcoal focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <DemoBanner />
        <Navbar />
        <div className="flex-1 overflow-x-clip">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
