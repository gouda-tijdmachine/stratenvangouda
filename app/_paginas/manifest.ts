import { pad, teksten, type Taal } from "@/lib/teksten";

/**
 * Webmanifest (PWA) per taal: naam, beschrijving en start-URL in die taal.
 * Statisch gegenereerd als /manifest.webmanifest en /{taal}/manifest.webmanifest.
 */
export function manifestAntwoord(taal: Taal): Response {
  const t = teksten(taal);
  const manifest = {
    name: t.siteNaam,
    short_name: t.korteNaam,
    description: t.manifestBeschrijving,
    lang: taal,
    dir: "ltr",
    start_url: pad(taal, "/"),
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#faf8f5",
    theme_color: "#d32016",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
  return new Response(JSON.stringify(manifest, null, 2), {
    headers: { "Content-Type": "application/manifest+json" },
  });
}
