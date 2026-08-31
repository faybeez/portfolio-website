import type { Metadata } from "next";
import { inter, sourceSerif, jetbrainsMono } from "@/lib/fonts";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { site } from "@/content/site";
import "./globals.css";

const siteUrl = "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `Faybeata's Portfolio`, template: `%s` },
  description: site.heroIntro,
  keywords: ["Software Development", "Computer Security", "Data Analytics", "Portfolio", site.name],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website", url: siteUrl, title: `${site.name} — ${site.title}`, description: site.heroIntro, siteName: site.name,
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630, alt: `${site.name} portfolio preview` }],
  },
  twitter: { card: "summary_large_image", title: `${site.name} — ${site.title}`, description: site.heroIntro, images: ["/images/og-cover.jpg"] },
  icons: { icon: "/icon.png", shortcut: "/icon.png", apple: "/icon.png" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sourceSerif.variable} ${jetbrainsMono.variable}`}>
      <body className="no-overflow font-sans antialiased">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-ink focus:px-4 focus:py-2 focus:text-cream-50">
          Skip to content
        </a>
        <Nav />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
