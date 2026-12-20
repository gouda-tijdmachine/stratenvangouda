import type { Metadata } from "next";
import { renderContent } from "@/lib/markdown";
import { deelMetadata } from "@/lib/og";
import { teksten, titelMetSite } from "@/lib/teksten";

const t = teksten();

const beschrijving = t.hulpBeschrijving;

export const metadata: Metadata = {
  title: t.hulp,
  description: beschrijving,
  alternates: { canonical: "/hulp/" },
  ...deelMetadata({
    url: "/hulp/",
    title: titelMetSite(t.hulp),
    description: beschrijving,
  }),
};

export default function HulpPagina() {
  return (
    <main
      id="inhoud"
      className="pagina"
      dangerouslySetInnerHTML={{ __html: renderContent("hulp.md") }}
    />
  );
}
