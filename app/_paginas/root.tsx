import type { Metadata, Viewport } from "next";
import "leaflet/dist/leaflet.css";
import "../globals.css";
import { SITE_URL, OG_STANDAARD } from "@/lib/straten";
import Matomo from "@/components/Matomo";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";
import { TaalProvider } from "@/lib/taal";
import { alternatieven, pad, teksten, type Taal } from "@/lib/teksten";

/**
 * Gedeelde root-layout voor beide route-trees: app/(nl)/ (Nederlands, URL's
 * zonder voorvoegsel) en app/[taal]/ (/en/, /de/, /fr/). Elke tree is een
 * eigen root-layout, zodat <html lang> al in de statische HTML klopt.
 */
export function rootMetadata(taal: Taal): Metadata {
  const t = teksten(taal);
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: t.siteNaam,
    title: {
      default: `${t.siteNaam} — ${t.siteOndertitel}`,
      template: `%s — ${t.siteNaam}`,
    },
    description: t.siteBeschrijving,
    alternates: alternatieven(taal, "/"),
    // Standaard-deelafbeelding voor alle pagina's zonder eigen openGraph-blok
    // (startpagina, hulp, colofon). Straatpagina's zetten een eigen blok en
    // vallen terug op dezelfde afbeelding als een straat geen foto heeft.
    openGraph: {
      type: "website",
      locale: t.ogLocale,
      siteName: t.siteNaam,
      url: pad(taal, "/"),
      images: [{ url: OG_STANDAARD, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      images: [OG_STANDAARD],
    },
    manifest: pad(taal, "/manifest.webmanifest"),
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
      title: t.siteNaam,
      statusBarStyle: "default",
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#d32016",
};

export function RootLayout({
  taal,
  children,
}: Readonly<{ taal: Taal; children: React.ReactNode }>) {
  const t = teksten(taal);
  return (
    <html lang={taal}>
      <body>
        <a href="#inhoud" className="skip-link">
          {t.naarInhoud}
        </a>
        <TaalProvider taal={taal}>{children}</TaalProvider>
        <Matomo />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
