import type { Metadata } from "next";
import { alleStraten, OG_STANDAARD } from "@/lib/straten";
import StratenLijst from "@/components/StratenLijst";
import {
  alternatieven,
  pad,
  teksten,
  titelMetSite,
  type Taal,
} from "@/lib/teksten";

export function stratenMetadata(taal: Taal): Metadata {
  const t = teksten(taal);
  return {
    title: t.alleStraten,
    description: t.stratenBeschrijving,
    alternates: alternatieven(taal, "/straten/"),
    // Volledig openGraph-blok (incl. eigen url en de vaste deelafbeelding), zodat
    // og:url naar deze pagina wijst en niet naar de startpagina.
    openGraph: {
      title: titelMetSite(t.alleStraten, taal),
      description: t.stratenOgBeschrijving,
      url: pad(taal, "/straten/"),
      type: "website",
      locale: t.ogLocale,
      siteName: t.siteNaam,
      images: [{ url: OG_STANDAARD, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", images: [OG_STANDAARD] },
  };
}

export function StratenPagina({ taal }: { taal: Taal }) {
  const t = teksten(taal);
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
