import type { Metadata } from "next";
import { alleStraten, OG_STANDAARD } from "@/lib/straten";
import StratenLijst from "@/components/StratenLijst";
import { SITENAAM, teksten, titelMetSite } from "@/lib/teksten";

const t = teksten();

export const metadata: Metadata = {
  title: t.alleStraten,
  description: t.stratenBeschrijving,
  alternates: { canonical: "/straten/" },
  // Volledig openGraph-blok (incl. eigen url en de vaste deelafbeelding), zodat
  // og:url naar deze pagina wijst en niet naar de startpagina.
  openGraph: {
    title: titelMetSite(t.alleStraten),
    description: t.stratenOgBeschrijving,
    url: "/straten/",
    type: "website",
    locale: t.ogLocale,
    siteName: SITENAAM,
    images: [{ url: OG_STANDAARD, width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: [OG_STANDAARD] },
};

export default function StratenPagina() {
  // Alleen de huidige straten (de verdwenen straten blijven aan de kaart-toggle
  // en het zoeken voorbehouden). Lichte vorm zonder geometrie naar de client.
  const lijst = alleStraten().map((s) => ({
    naam: s.naam,
    slug: s.slug,
    alt: s.altNamen.join(" "),
    buurten: s.buurten,
  }));

  return (
    <main id="inhoud" className="pagina">
      <h1>{t.alleStraten}</h1>
      <p>{t.stratenIntro(lijst.length)}</p>
      <StratenLijst lijst={lijst} />
    </main>
  );
}
