/**
 * Woordenboek met alle vaste UI-teksten van de site, in vier talen.
 *
 * Bewust géén "use client": Server Components (pagina's, metadata) en Client
 * Components gebruiken hetzelfde woordenboek.
 * - Server Component: `const t = teksten();` (rendert in STANDAARDTAAL).
 * - Client Component: `const { t } = useTaal();` uit lib/taal.tsx (volgt de
 *   gekozen taal binnen een TaalProvider, anders STANDAARDTAAL).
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

/**
 * Taal waarin Server Components renderen. Er is (nog) geen taal in de URL, dus
 * de statische export is Nederlands; alleen de homepage wisselt client-side.
 */
export const STANDAARDTAAL: Taal = "nl";

/** Merknaam: in elke taal gelijk. */
export const SITENAAM = "Straten van Gouda";

/** Paginatitel plus sitenaam (vast scheidingsteken), voor <title> en Open Graph. */
export const titelMetSite = (titel: string): string => `${titel} — ${SITENAAM}`;

export function isTaal(waarde: unknown): waarde is Taal {
  return typeof waarde === "string" && Object.hasOwn(TEKSTEN, waarde);
}

/** Teksten voor een taal; zonder argument de STANDAARDTAAL. */
export function teksten(taal: Taal = STANDAARDTAAL): Teksten {
  return TEKSTEN[taal];
}
