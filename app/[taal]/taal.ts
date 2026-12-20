import { notFound } from "next/navigation";
import { ANDERE_TALEN, isTaal, STANDAARDTAAL, type Taal } from "@/lib/teksten";

/** Alleen de talen met een URL-voorvoegsel; "nl" staat in app/(nl)/. */
export function taalParams() {
  return ANDERE_TALEN.map((taal) => ({ taal }));
}

/** Route-parameter naar Taal; onbekend (of "nl") geeft een 404. */
export function leesTaal(waarde: string): Taal {
  if (!isTaal(waarde) || waarde === STANDAARDTAAL) notFound();
  return waarde;
}
