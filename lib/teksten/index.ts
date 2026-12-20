/**
 * Woordenboek met alle vaste UI-teksten van de site, in vier talen.
 *
 * Bewust géén "use client": Server Components (pagina's, metadata) en Client
 * Components gebruiken hetzelfde woordenboek.
 * - Server Component: `const t = teksten(taal);`, met `taal` uit de URL
 *   (route-parameter [taal], of STANDAARDTAAL voor URL's zonder voorvoegsel).
 * - Client Component: `const { t, taal } = useTaal();` uit lib/taal.tsx.
 * - Interne links altijd via `pad(taal, "/straat/x/")`, zodat de taal bij
 *   navigeren behouden blijft.
 *
 * Nieuwe tekst: sleutel toevoegen aan types.ts en in alle vier taalbestanden;
 * TypeScript (`satisfies Teksten`) weigert een taal waarin hij ontbreekt.
 * Inhoud uit de Gouda Tijdmachine (straatbeschrijvingen, fototitels) en de
 * Markdown in content/ vallen hier buiten en zijn alleen Nederlands.
 */
import type { Taal, Teksten } from "./types";
import nl from "./nl";
import en from "./en";
import de from "./de";
import fr from "./fr";

export type { Taal, Teksten };

export const TEKSTEN: Record<Taal, Teksten> = { nl, en, de, fr };

/** Alle talen; de eerste is de STANDAARDTAAL. */
export const TALEN: readonly Taal[] = ["nl", "en", "de", "fr"];

/**
 * Taal van de URL's zonder voorvoegsel: "/straat/x/" is Nederlands, de andere
 * talen staan onder "/en/", "/de/" en "/fr/".
 */
export const STANDAARDTAAL: Taal = "nl";

/** Talen met een eigen URL-voorvoegsel (alles behalve de STANDAARDTAAL). */
export const ANDERE_TALEN: readonly Taal[] = TALEN.filter(
  (taal) => taal !== STANDAARDTAAL
);

/** Paginatitel plus sitenaam (vast scheidingsteken), voor <title> en Open Graph. */
export const titelMetSite = (titel: string, taal: Taal = STANDAARDTAAL): string =>
  `${titel} — ${TEKSTEN[taal].siteNaam}`;

export function isTaal(waarde: unknown): waarde is Taal {
  return typeof waarde === "string" && Object.hasOwn(TEKSTEN, waarde);
}

/** Teksten voor een taal; zonder argument de STANDAARDTAAL. */
export function teksten(taal: Taal = STANDAARDTAAL): Teksten {
  return TEKSTEN[taal];
}

/**
 * Intern pad in een taal: pad("en", "/straat/x/") → "/en/straat/x/";
 * voor de STANDAARDTAAL ongewijzigd. `p` begint altijd met "/".
 */
export function pad(taal: Taal, p: string): string {
  return taal === STANDAARDTAAL ? p : `/${taal}${p}`;
}

/** Splitst een pad in taal en taalloos pad: "/de/hulp/" → ["de", "/hulp/"]. */
export function splitsPad(pathname: string): [Taal, string] {
  const m = /^\/([a-z]{2})(\/.*)?$/.exec(pathname);
  if (m && isTaal(m[1]) && m[1] !== STANDAARDTAAL) return [m[1], m[2] ?? "/"];
  return [STANDAARDTAAL, pathname];
}

/**
 * Taalversies van een pagina voor <link rel="alternate" hreflang>:
 * canonical in de eigen taal, plus alle talen en x-default (Nederlands).
 */
export function alternatieven(taal: Taal, p: string) {
  return {
    canonical: pad(taal, p),
    languages: {
      ...Object.fromEntries(TALEN.map((t) => [t, pad(t, p)])),
      "x-default": pad(STANDAARDTAAL, p),
    },
  };
}

/**
 * Eerste ondersteunde taal uit de taalvoorkeur van de browser (de lijst die
 * hij ook als Accept-Language-header stuurt), bijv. ["de-DE", "en"] → "de".
 * Null als geen enkele voorkeur een ondersteunde taal is.
 */
export function voorkeurTaal(voorkeuren: readonly string[]): Taal | null {
  for (const v of voorkeuren) {
    const code = v.toLowerCase().split("-")[0];
    if (isTaal(code)) return code;
  }
  return null;
}
