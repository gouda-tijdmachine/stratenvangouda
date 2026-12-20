/**
 * Vorm van het woordenboek. Elke taal in lib/teksten/{taal}.ts moet aan dit
 * type voldoen (`satisfies Teksten`), dus TypeScript meldt een ontbrekende of
 * verkeerd getypte sleutel per taal.
 *
 * Teksten met een variabele zijn functies (bijv. `sinds(jaar)`), ook voor
 * meervoud (`aantalStraten(n)`), zodat elke taal zelf woordvolgorde en
 * meervoudsvorm bepaalt.
 */
export type Taal = "nl" | "en" | "de" | "fr";

export type Teksten = {
  // --- Site algemeen ---
  /** Merknaam in deze taal ("Straten van Gouda", "Streets of Gouda"…). */
  siteNaam: string;
  /** Korte naam onder het app-icoon (webmanifest short_name). */
  korteNaam: string;
  /** Beschrijving in het webmanifest. */
  manifestBeschrijving: string;
  /** Ondertitel achter de sitenaam in de standaard-<title>. */
  siteOndertitel: string;
  siteBeschrijving: string;
  /** Open Graph-locale, bijv. "nl_NL". */
  ogLocale: string;
  naarInhoud: string;
  /** Leesbare datum; maand 1-12, dag optioneel (dan "maand jaar"). */
  datum: (jaar: string, maand: number, dag?: number) => string;

  // --- Homepage (StartScherm, Zoekveld, GpsKnop, OfflineDownload) ---
  welkom: string;
  alleStratenLink: string;
  sluiten: string;
  introTekst: string;
  introHint: string;
  startOpLocatie: string;
  ofScheiding: string;
  hoofdnavigatie: string;
  zoek: string;
  mijnLocatie: string;
  verdwenen: string;
  verdwenenStraten: string;
  hulp: string;
  colofon: string;
  kaartlaagKiezen: string;
  kaartlaag: string;
  kaartNu: string;
  /** Vertaalde naam van een generieke kaartlaag; eigennamen (Blaeu) blijven. */
  kaartNaam: (id: string, standaard: string) => string;
  zoekPlaceholder: string;
  zoekLabel: string;
  toonOpKaart: (naam: string) => string;
  stratenInBuurt: string;
  locatieBepalen: string;
  locatieNietOndersteund: string;
  locatieGeweigerd: string;
  locatieOnbekend: string;
  locatieHttps: string;
  stratenlijstFout: string;
  afstand: (meters: number) => string;
  offlineOpslaan: string;
  offlineTitel: string;
  offlineUitleg: string;
  offlineStart: string;
  offlineBezig: (pct: number) => string;
  offlineKlaar: string;
  offlineFout: string;

  // --- Kaarten (Kaart, StraatKaart) ---
  kaartLabel: string;
  kaartMetStraat: (naam: string) => string;
  /** Voorvoegsel in de bronvermelding van de achtergrondkaart ("Kaart: PDOK"). */
  kaartBron: string;

  // --- Navigatie (NavFooter) ---
  home: string;
  terug: string;

  // --- Straatpagina ---
  sinds: (jaar: string) => string;
  sindsUitleg: string;
  buurtLabel: (aantal: number) => string;
  geenBeschrijving: string;
  beladenStraatnaam: string;
  /** Meta-beschrijving als een straat geen "genoemd naar"-tekst heeft. */
  straatSamenvatting: string;
  altNamenLabel: string;
  ookBekendAls: string;
  nogNamen: (aantal: number) => string;
  delen: string;
  linkGekopieerd: string;
  leesMeer: string;
  leesMinder: string;

  // --- Beeldmateriaal (FotoStrip, FotoViewer, fotopagina) ---
  beeldmateriaal: string;
  beeldmateriaalLabel: (aantal: number) => string;
  beeldmateriaalVan: (naam: string) => string;
  fotosBeschrijving: (naam: string) => string;
  afbeeldingenSorteren: string;
  sorteerArchief: string;
  sorteerOud: string;
  sorteerNieuw: string;
  historischeAfbeelding: string;
  historischeAfbeeldingVan: (naam: string) => string;
  geenBeeldmateriaal: string;
  vorigeAfbeelding: string;
  volgendeAfbeelding: string;
  inzoomen: string;
  uitzoomen: string;
  inventarisnummer: string;
  bekijkInBeeldbank: string;

  // --- Stratenlijst (/straten/) ---
  alleStraten: string;
  stratenBeschrijving: string;
  stratenOgBeschrijving: string;
  stratenIntro: (aantal: number) => string;
  zoekenLabel: string;
  stratenFilterPlaceholder: string;
  alleBuurten: string;
  aantalStraten: (aantal: number) => string;
  geenStratenGevonden: string;

  // --- Hulp, colofon, niet gevonden ---
  hulpBeschrijving: string;
  colofonBeschrijving: string;
  nietGevondenTitel: string;
  /** Zin rond de link naar de kaart: {voor} <a>{link}</a> {na}. */
  nietGevondenVoor: string;
  nietGevondenLink: string;
  nietGevondenNa: string;
};
