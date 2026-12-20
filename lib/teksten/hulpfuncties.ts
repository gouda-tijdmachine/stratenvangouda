/** Gedeelde opmaakhulp voor de taalbestanden in lib/teksten/. */

/** Afstand met komma-decimaal (NL, DE, FR): "350 m", "1,2 km". */
export function afstandKomma(m: number): string {
  return m < 1000 ? `${m} m` : `${(m / 1000).toFixed(1).replace(".", ",")} km`;
}

/** Afstand met punt-decimaal (EN): "350 m", "1.2 km". */
export function afstandPunt(m: number): string {
  return m < 1000 ? `${m} m` : `${(m / 1000).toFixed(1)} km`;
}

/**
 * Maakt een `kaartNaam`-functie: vertaalt alleen de generieke kaartnamen;
 * eigennamen (Blaeu, Braun…) vallen terug op de standaardnaam.
 */
export function maakKaartNaam(namen: Record<string, string>) {
  return (id: string, standaard: string): string => namen[id] ?? standaard;
}

/** Maakt een `datum`-functie uit twaalf maandnamen en een volgorde-sjabloon. */
export function maakDatum(
  maanden: readonly string[],
  metDag: (dag: number, maand: string, jaar: string) => string,
  zonderDag: (maand: string, jaar: string) => string = (maand, jaar) =>
    `${maand} ${jaar}`
) {
  return (jaar: string, maand: number, dag?: number): string => {
    const naam = maanden[maand - 1] ?? String(maand);
    return dag ? metDag(dag, naam, jaar) : zonderDag(naam, jaar);
  };
}
