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

export function colofonMetadata(taal: Taal): Metadata {
  const t = teksten(taal);
  return {
    title: t.colofon,
    description: t.colofonBeschrijving,
    alternates: alternatieven(taal, "/colofon/"),
    ...deelMetadata(taal, {
      url: pad(taal, "/colofon/"),
      title: titelMetSite(t.colofon, taal),
      description: t.colofonBeschrijving,
    }),
  };
}

/** Inhoud uit content/colofon.md (Nederlands) of content/colofon.{taal}.md. */
export function ColofonPagina({ taal }: { taal: Taal }) {
  return (
    <main
      id="inhoud"
      className="pagina"
      dangerouslySetInnerHTML={{ __html: renderContent("colofon", taal) }}
    />
  );
}
