"use client";

/**
 * Taalkeuze aan de client-kant. De teksten zelf staan in lib/teksten/ (ook
 * bruikbaar in Server Components); dit bestand voegt alleen de gekozen taal
 * toe: React-context, voorkeur in localStorage en `<html lang>`.
 *
 * Alleen de homepage zit in een TaalProvider. Daarbuiten geeft useTaal() de
 * STANDAARDTAAL terug, zodat elke Client Component hetzelfde patroon gebruikt
 * en vanzelf meegaat zodra een pagina wel een provider krijgt. De inhoud uit
 * het archief (straatbeschrijvingen, fototitels) blijft Nederlands.
 */
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  isTaal,
  STANDAARDTAAL,
  TEKSTEN,
  type Taal,
  type Teksten,
} from "@/lib/teksten";

export type { Taal, Teksten };

type TaalContextType = { taal: Taal; setTaal: (t: Taal) => void; t: Teksten };
const TaalContext = createContext<TaalContextType | null>(null);

export function TaalProvider({ children }: { children: ReactNode }) {
  const [taal, setTaalState] = useState<Taal>(STANDAARDTAAL);

  // Voorkeur uit een eerdere sessie herstellen (na hydratie, geen SSR-mismatch).
  useEffect(() => {
    const opgeslagen = localStorage.getItem("taal");
    if (isTaal(opgeslagen)) setTaalState(opgeslagen);
  }, []);

  useEffect(() => {
    document.documentElement.lang = taal;
  }, [taal]);

  const setTaal = (nieuw: Taal) => {
    setTaalState(nieuw);
    try {
      localStorage.setItem("taal", nieuw);
    } catch {
      /* localStorage kan geblokkeerd zijn; taal blijft dan sessiegebonden */
    }
  };

  return (
    <TaalContext.Provider value={{ taal, setTaal, t: TEKSTEN[taal] }}>
      {children}
    </TaalContext.Provider>
  );
}

// Buiten een TaalProvider: vaste STANDAARDTAAL, taal wisselen kan daar niet.
const STANDAARD_CONTEXT: TaalContextType = {
  taal: STANDAARDTAAL,
  setTaal: () => {},
  t: TEKSTEN[STANDAARDTAAL],
};

export function useTaal(): TaalContextType {
  return useContext(TaalContext) ?? STANDAARD_CONTEXT;
}
