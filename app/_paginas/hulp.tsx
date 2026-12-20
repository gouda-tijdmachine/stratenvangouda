import type { Metadata } from "next";
import { renderContent } from "@/lib/markdown";
import { deelMetadata } from "@/lib/og";
import {
  alternatieven,
  pad,
  teksten,
  titelMetSite,
  type Taal,
} from "@/lib/teksten";

export function hulpMetadata(taal: Taal): Metadata {
  const t = teksten(taal);
  return {
    title: t.hulp,
    description: t.hulpBeschrijving,
    alternates: alternatieven(taal, "/hulp/"),
    ...deelMetadata(taal, {
      url: pad(taal, "/hulp/"),
      title: titelMetSite(t.hulp, taal),
      description: t.hulpBeschrijving,
    }),
  };
}

/** Inhoud uit content/hulp.md (Nederlands) of content/hulp.{taal}.md. */
export function HulpPagina({ taal }: { taal: Taal }) {
  return (
    <main
      id="inhoud"
      className="pagina"
      dangerouslySetInnerHTML={{ __html: renderContent("hulp", taal) }}
    />
  );
}
