import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site, socials } from "@/data/site";

import "./globals.css";

/**
 * arcadia → Inter (the substitute DESIGN.md names).
 * arcadiaDisplay → Archivo. Its nominated substitute, Söhne Breit, is a
 * licensed face; Archivo is the closest freely-available match — a variable
 * grotesque whose width axis gives display copy the wide-set, architectural
 * quality the type philosophy calls for.
 *
 * Both are variable fonts, which is what makes the intermediate weight axis
 * (360 / 420 / 480 / 530) reachable at all.
 */
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  axes: ["opsz"],
});

const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-archivo",
  axes: ["wdth"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  keywords: [
    site.name,
    "ML Engineer",
    "Product Manager",
    "Machine Learning",
    "Portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    creator: "@GauthamHolla",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  themeColor: "#171721",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

/**
 * Person schema, built only from values present in portfolio-content.md.
 */
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  description: site.intro,
  email: `mailto:${site.email}`,
  jobTitle: site.professionalTitle,
  url: site.url,
  sameAs: socials.map((social) => social.href),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${archivo.variable} no-js`}>
      <body>
        {/* Removes the no-JS reveal fallback before first paint, so animated
            content never flashes in already-visible. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.remove('no-js')`,
          }}
        />

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-16 focus:left-16 focus:z-[100] focus:rounded-3xl focus:bg-obsidian-button focus:px-20 focus:py-12 focus:text-ivory-text"
        >
          Skip to content
        </a>

        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
