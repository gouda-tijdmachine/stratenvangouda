"use client";

/**
 * Taal aan de client-kant. De taal van een pagina staat in de URL ("/" is
 * Nederlands, "/en/", "/de/", "/fr/" de andere talen) en komt via de
 * root-layout als prop binnen; de teksten zelf staan in lib/teksten/.
 *
 * - `useTaal()` geeft `t` (teksten), `taal` en `pad()` voor interne links.
 * - `setTaal()` onthoudt een expliciete keuze in localStorage en opent dezelfde
 *   pagina in de nieuwe taal.
 * - Buiten een TaalProvider (komt in de praktijk niet voor) geldt de
 *   STANDAARDTAAL.
 *
 * Inhoud uit het archief (straatbeschrijvingen, fototitels) blijft Nederlands.
 */
import { createContext, useContext, type ReactNode } from "react";
import {
  isTaal,
  pad,
  splitsPad,
  STANDAARDTAAL,
  TEKSTEN,
  type Taal,
  type Teksten,
} from "@/lib/teksten";

export type { Taal, Teksten };

const SLEUTEL = "taal";

type TaalContextType = {
  taal: Taal;
  t: Teksten;
  /** Intern pad in de huidige taal: pad("/straten/") → "/en/straten/". */
  pad: (p: string) => string;
  setTaal: (t: Taal) => void;
};

/** Expliciet gekozen taal uit een eerder bezoek, of null. */
export function gekozenTaal(): Taal | null {
  try {
    const waarde = localStorage.getItem(SLEUTEL);
    return isTaal(waarde) ? waarde : null;
  } catch {
    return null; // localStorage geblokkeerd
  }
}

function wisselNaar(nieuw: Taal) {
  try {
    localStorage.setItem(SLEUTEL, nieuw);
  } catch {
    /* localStorage geblokkeerd: de keuze geldt dan alleen via de URL */
  }
  const [, kaal] = splitsPad(window.location.pathname);
  window.location.href =
    pad(nieuw, kaal) + window.location.search + window.location.hash;
}

function maakContext(taal: Taal): TaalContextType {
  return {
    taal,
    t: TEKSTEN[taal],
    pad: (p) => pad(taal, p),
    setTaal: wisselNaar,
  };
}

const CONTEXTEN = Object.fromEntries(
  (Object.keys(TEKSTEN) as Taal[]).map((taal) => [taal, maakContext(taal)])
) as Record<Taal, TaalContextType>;

const TaalContext = createContext<TaalContextType | null>(null);

export function TaalProvider({
  taal,
  children,
}: {
  taal: Taal;
  children: ReactNode;
}) {
  return (
    <TaalContext.Provider value={CONTEXTEN[taal]}>
      {children}
    </TaalContext.Provider>
  );
}

export function useTaal(): TaalContextType {
  return useContext(TaalContext) ?? CONTEXTEN[STANDAARDTAAL];
}
