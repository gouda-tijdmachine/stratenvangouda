"use client";

import { useEffect, useState } from "react";
import NavFooter from "@/components/NavFooter";
import { TaalProvider } from "@/lib/taal";
import {
  pad,
  splitsPad,
  STANDAARDTAAL,
  teksten,
  type Taal,
} from "@/lib/teksten";

/**
 * Inhoud van de 404-pagina. De webserver serveert voor elke onbekende URL
 * hetzelfde 404.html; de taal volgt daarom pas in de browser uit het pad.
 */
export default function NietGevonden() {
  const [taal, setTaal] = useState<Taal>(STANDAARDTAAL);

  useEffect(() => {
    const [uitPad] = splitsPad(window.location.pathname);
    setTaal(uitPad);
    document.documentElement.lang = uitPad;
    document.title = teksten(uitPad).nietGevondenTitel;
  }, []);

  const t = teksten(taal);
  return (
    <TaalProvider taal={taal}>
      <a href="#inhoud" className="skip-link">
        {t.naarInhoud}
      </a>
      <main id="inhoud" className="pagina">
        <h1>{t.nietGevondenTitel}</h1>
        <p>
          {t.nietGevondenVoor} <a href={pad(taal, "/")}>{t.nietGevondenLink}</a>{" "}
          {t.nietGevondenNa}
        </p>
      </main>
      <NavFooter />
    </TaalProvider>
  );
}
