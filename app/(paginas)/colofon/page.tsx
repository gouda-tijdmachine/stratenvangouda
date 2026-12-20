import type { Metadata } from "next";
import { renderContent } from "@/lib/markdown";
import { deelMetadata } from "@/lib/og";
import { teksten, titelMetSite } from "@/lib/teksten";

const t = teksten();

const beschrijving = t.colofonBeschrijving;

export const metadata: Metadata = {
  title: t.colofon,
  description: beschrijving,
  alternates: { canonical: "/colofon/" },
  ...deelMetadata({
    url: "/colofon/",
    title: titelMetSite(t.colofon),
    description: beschrijving,
  }),
};

export default function ColofonPagina() {
  return (
    <main
      id="inhoud"
      className="pagina"
      dangerouslySetInnerHTML={{ __html: renderContent("colofon.md") }}
    />
  );
}
