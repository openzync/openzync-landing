import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/landing/navbar";
import { AnnouncementBar } from "@/components/landing/announcement-bar";
import { Footer } from "@/components/landing/footer";
import { GaScript } from "@/components/analytics/google-analytics";
import { CookieConsent } from "@/components/analytics/cookie-consent";
import { GeoProvider } from "@/components/analytics/geo-context";
import { JsonLd } from "@/components/json-ld";
import { siteConfig } from "@/content/site-config";
import { EU_COUNTRY_CODES } from "@/lib/geo";
import { buildOrganizationSchema, buildWebSiteSchema } from "@/lib/seo";
import "./globals.css";

/**
 * Consent default runs synchronously in <head> before GA loads. The edge
 * function sets a non-httpOnly `geo` cookie on this same response and hashes
 * this inline script into the CSP; missing/XX country is denied (strict).
 */
const CONSENT_DEFAULT_SCRIPT = `(function () {
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  var match = document.cookie.match(/(?:^|;\\s*)geo=([^;]+)/);
  var code = match ? match[1] : "";
  var eu = ${JSON.stringify(EU_COUNTRY_CODES)};
  var isEU = !code || code === "XX" || eu.indexOf(code) !== -1;
  if (isEU) {
    gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      wait_for_update: 500,
    });
  } else {
    gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
    });
  }
})();`;

/* Display serif — H1/H2 only. UI — body/controls. Mono — data only. */
const display = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-display",
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  icons: { icon: "/favicon.svg" },
  metadataBase: new URL(siteConfig.url),
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || undefined,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  // og:image comes from the file-based opengraph-image routes (and each
  // page's explicit fallback via lib/seo) — never set images here, an
  // explicit value overrides the colocated file convention.
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  other: {
    "theme-color": "#0B0D12",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULT_SCRIPT }} />
      </head>
      <body
        className={`${display.variable} ${plexSans.variable} ${plexMono.variable} font-sans antialiased`}
      >
        <JsonLd data={buildOrganizationSchema()} />
        <JsonLd data={buildWebSiteSchema()} />
        <GeoProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem={false}
            disableTransitionOnChange
          >
            <div className="flex min-h-screen flex-col">
              <AnnouncementBar />
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </ThemeProvider>
          <GaScript />
          <CookieConsent />
        </GeoProvider>
      </body>
    </html>
  );
}
