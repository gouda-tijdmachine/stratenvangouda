import type { MetadataRoute } from "next";
import { alleStraten, gesyncedOp, SITE_URL } from "@/lib/straten";
import { alternatieven, TALEN } from "@/lib/teksten";

export const dynamic = "force-static";

/**
 * Sitemap.xml gegenereerd op basis van de REST API-data (RFP §5.5): elke pagina
 * in elke taal, met de andere taalversies als hreflang-alternatief.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const laatsteSync = gesyncedOp();
  const lastModified = laatsteSync ? new Date(laatsteSync) : undefined;

  const paginas: { pad: string; priority: number }[] = [
    { pad: "/", priority: 1 },
    { pad: "/straten/", priority: 0.6 },
    { pad: "/colofon/", priority: 0.3 },
    { pad: "/hulp/", priority: 0.3 },
    ...alleStraten().map((straat) => ({
      pad: `/straat/${straat.slug}/`,
      priority: 0.8,
    })),
  ];

  return paginas.flatMap(({ pad, priority }) =>
    TALEN.map((taal) => {
      const { canonical, languages } = alternatieven(taal, pad);
      return {
        url: `${SITE_URL}${canonical}`,
        lastModified,
        priority,
        alternates: {
          languages: Object.fromEntries(
            Object.entries(languages).map(([k, v]) => [k, `${SITE_URL}${v}`])
          ),
        },
      };
    })
  );
}
