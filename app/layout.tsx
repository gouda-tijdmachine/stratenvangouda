import type { Metadata, Viewport } from "next";
import "leaflet/dist/leaflet.css";
import "./globals.css";
import { SITE_URL, OG_STANDAARD } from "@/lib/straten";
import Matomo from "@/components/Matomo";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";
import { SITENAAM, STANDAARDTAAL, teksten } from "@/lib/teksten";

const t = teksten();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITENAAM,
  title: {
    default: `${SITENAAM} — ${t.siteOndertitel}`,
    template: `%s — ${SITENAAM}`,
  },
  description: t.siteBeschrijving,
  // Standaard-deelafbeelding voor alle pagina's zonder eigen openGraph-blok
  // (startpagina, hulp, colofon). Straatpagina's zetten een eigen blok en
  // vallen terug op dezelfde afbeelding als een straat geen foto heeft.
  openGraph: {
    type: "website",
    locale: t.ogLocale,
    siteName: SITENAAM,
    url: "/",
    images: [{ url: OG_STANDAARD, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: [OG_STANDAARD],
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icons/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icons/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  appleWebApp: {
    capable: true,
    title: SITENAAM,
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#d32016",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={STANDAARDTAAL}>
      <body>
        <a href="#inhoud" className="skip-link">
          {t.naarInhoud}
        </a>
        {children}
        <Matomo />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
