import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Instrument_Sans, JetBrains_Mono, Newsreader } from "next/font/google";
import { SITE, getAppUrl } from "@/config/site";
import { JsonLd } from "@/components/seo/json-ld";
import "./globals.css";

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

/** Light serif for headlines on the public pages, the same one Rasim Labs uses. */
const newsreader = Newsreader({
  variable: "--font-newsreader",
  weight: ["300", "400"],
  subsets: ["latin"],
  display: "swap",
});

const APP_URL = getAppUrl();

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: {
    default: `${SITE.name} by ${SITE.parent.name}: a private app for couples`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [...SITE.keywords],
  applicationName: SITE.name,
  authors: [{ name: SITE.parent.name, url: SITE.parent.url }],
  creator: SITE.parent.name,
  publisher: SITE.parent.name,
  category: "lifestyle",
  icons: { icon: "/icons/favicon.svg", shortcut: "/icons/favicon.svg" },
  manifest: "/manifest.webmanifest",
  formatDetection: { telephone: false, email: false, address: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name} by ${SITE.parent.name}: a private app for couples`,
    description: SITE.description,
    url: APP_URL,
    locale: SITE.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} by ${SITE.parent.name}: a private app for couples`,
    description: SITE.description,
  },
};

/** Organisation and website facts, so search engines and AI tools know who runs the site. */
const siteJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: APP_URL,
    logo: `${APP_URL}/icons/favicon.svg`,
    description: SITE.description,
    email: SITE.supportEmail,
    telephone: SITE.supportPhone,
    parentOrganization: { "@type": "Organization", name: SITE.parent.name, url: SITE.parent.url },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: APP_URL,
    description: SITE.description,
    inLanguage: "en",
    publisher: { "@type": "Organization", name: SITE.parent.name, url: SITE.parent.url },
  },
];

export const viewport: Viewport = {
  themeColor: "#FAF7F2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${instrument.variable} ${jetbrains.variable} ${newsreader.variable} h-full antialiased`}>
      <body suppressHydrationWarning className="min-h-dvh bg-background text-foreground">
        <JsonLd data={siteJsonLd} />
        {children}
      </body>
    </html>
  );
}
