import type { Teksten } from "./types";
import { afstandKomma, maakDatum, maakKaartNaam } from "./hulpfuncties";

const MAANDEN = [
  "januari",
  "februari",
  "maart",
  "april",
  "mei",
  "juni",
  "juli",
  "augustus",
  "september",
  "oktober",
  "november",
  "december",
];

/** Nederlands: de brontaal van de site. */
const nl = {
  // --- Site algemeen ---
  siteNaam: "Straten van Gouda",
  korteNaam: "Straten Gouda",
  manifestBeschrijving:
    "Ontdek de herkomst, betekenis en geschiedenis van Goudse straatnamen.",
  siteOndertitel: "de geschiedenis achter elke straatnaam",
  siteBeschrijving:
    "Ontdek waar Goudse straatnamen vandaan komen: herkomst, betekenis en historisch beeldmateriaal, verzorgd door Historische Vereniging Die Goude en het Streekarchief Midden-Holland.",
  ogLocale: "nl_NL",
  naarInhoud: "Direct naar inhoud",
  datum: maakDatum(MAANDEN, (dag, maand, jaar) => `${dag} ${maand} ${jaar}`),

  // --- Homepage ---
  welkom: "Welkom bij Straten van Gouda",
  alleStratenLink: "Bekijk alle straten (alfabetisch)",
  sluiten: "Sluiten",
  introTekst:
    "Ontdek de geschiedenis achter elke Goudse straatnaam. Tik op een straat op de kaart of zoek hieronder.",
  introHint: "Tik op de kaart om rond te kijken.",
  startOpLocatie: "Start op mijn locatie",
  ofScheiding: "of",
  hoofdnavigatie: "Hoofdnavigatie",
  zoek: "Zoek",
  mijnLocatie: "Mijn locatie",
  verdwenen: "Verdwenen",
  verdwenenStraten: "Verdwenen straten",
  hulp: "Hulp",
  colofon: "Colofon",
  kaartlaagKiezen: "Kaartlaag kiezen",
  kaartlaag: "Kaartlaag",
  kaartNu: "nu",
  kaartNaam: maakKaartNaam({}),
  zoekPlaceholder: "Zoek een straatnaam…",
  zoekLabel: "Zoek een straatnaam",
  toonOpKaart: (naam) => `${naam} op de kaart tonen`,
  stratenInBuurt: "Straten in mijn buurt",
  locatieBepalen: "Locatie bepalen…",
  locatieNietOndersteund:
    "Locatiebepaling wordt niet ondersteund door deze browser.",
  locatieGeweigerd:
    "Locatietoegang is geweigerd. U kunt ook zoeken op straatnaam.",
  locatieOnbekend: "Uw locatie kon niet bepaald worden.",
  locatieHttps:
    "Locatiebepaling werkt alleen via een beveiligde verbinding (https).",
  stratenlijstFout: "De stratenlijst kon niet geladen worden.",
  afstand: afstandKomma,
  offlineOpslaan: "Alles offline opslaan",
  offlineTitel: "Offline beschikbaar maken",
  offlineUitleg:
    "Sla alle straatpagina's en kaartgegevens op dit apparaat op, zodat de app ook zonder internet werkt. De foto's blijven online en worden niet mee opgeslagen.",
  offlineStart: "Downloaden",
  offlineBezig: (pct) => `Opslaan… ${pct}%`,
  offlineKlaar: "Klaar! De app werkt nu offline.",
  offlineFout: "Er ging iets mis. Probeer het later opnieuw.",

  // --- Kaarten ---
  kaartLabel:
    "Kaart van Gouda met aanklikbare straten. Gebruik het zoekveld als toegankelijk alternatief.",
  kaartMetStraat: (naam) => `Kaart met ${naam} gemarkeerd`,
  kaartBron: "Kaart",

  // --- Navigatie ---
  home: "Home",
  terug: "Terug",

  // --- Straatpagina ---
  sinds: (jaar) => `Sinds ${jaar}`,
  sindsUitleg: "Jaar waarin de straatnaam is vastgesteld.",
  buurtLabel: (aantal) => (aantal > 1 ? "Buurten" : "Buurt"),
  geenBeschrijving:
    "Over de herkomst van deze straatnaam is in de Gouda Tijdmachine nog geen beschrijving beschikbaar.",
  beladenStraatnaam: "Beladen straatnaam",
  straatSamenvatting:
    "Ontdek de herkomst en geschiedenis van deze Goudse straatnaam op Straten van Gouda.",
  altNamenLabel: "Alternatieve namen en schrijfwijzen",
  ookBekendAls: "Ook bekend als",
  nogNamen: (aantal) => `+ nog ${aantal} ${aantal === 1 ? "naam" : "namen"}`,
  delen: "Delen",
  linkGekopieerd: "Link gekopieerd naar het klembord",
  leesMeer: "Lees meer",
  leesMinder: "Lees minder",

  // --- Beeldmateriaal ---
  beeldmateriaal: "Beeldmateriaal",
  beeldmateriaalLabel: (aantal) => `Beeldmateriaal, ${aantal} afbeeldingen`,
  beeldmateriaalVan: (naam) => `Beeldmateriaal van ${naam}`,
  fotosBeschrijving: (naam) =>
    `Historische afbeeldingen van ${naam} in Gouda, uit de collectie van het Streekarchief Midden-Holland.`,
  afbeeldingenSorteren: "Afbeeldingen sorteren",
  sorteerArchief: "Volgorde archief",
  sorteerOud: "Oudste eerst",
  sorteerNieuw: "Nieuwste eerst",
  historischeAfbeelding: "Historische afbeelding",
  historischeAfbeeldingVan: (naam) => `Historische afbeelding van ${naam}`,
  geenBeeldmateriaal: "Voor deze straat is nog geen beeldmateriaal beschikbaar.",
  vorigeAfbeelding: "Vorige afbeelding",
  volgendeAfbeelding: "Volgende afbeelding",
  inzoomen: "Inzoomen",
  uitzoomen: "Uitzoomen",
  inventarisnummer: "Inventarisnummer",
  bekijkInBeeldbank: "Bekijk in de beeldbank",

  // --- Stratenlijst ---
  alleStraten: "Alle straten",
  stratenBeschrijving:
    "Alfabetische lijst van alle Goudse straten, met een directe link naar de herkomst en geschiedenis van elke straatnaam.",
  stratenOgBeschrijving:
    "Alfabetische lijst van alle Goudse straten met een directe link naar elke straatpagina.",
  stratenIntro: (aantal) =>
    `Alle ${aantal} straten van Gouda op alfabetische volgorde. Tik op een straat voor de herkomst en geschiedenis van de naam. Zoek hieronder op naam of buurt, of filter op een buurt.`,
  zoekenLabel: "Zoeken",
  stratenFilterPlaceholder: "Zoek op naam of buurt…",
  alleBuurten: "Alle buurten",
  aantalStraten: (aantal) => `${aantal} ${aantal === 1 ? "straat" : "straten"}`,
  geenStratenGevonden: "Geen straten gevonden.",

  // --- Hulp, colofon, niet gevonden ---
  hulpBeschrijving:
    "Uitleg over het gebruik van StratenVanGouda.nl: zoeken, de kaart, straten in uw buurt en het bekijken van historisch beeldmateriaal.",
  colofonBeschrijving:
    "Over StratenVanGouda.nl: een initiatief van Historische Vereniging Die Goude en het Streekarchief Midden-Holland, mede mogelijk gemaakt door de gemeente Gouda.",
  nietGevondenTitel: "Pagina niet gevonden",
  nietGevondenVoor: "Deze straat of pagina bestaat niet (meer). Ga terug naar",
  nietGevondenLink: "de kaart",
  nietGevondenNa: "en zoek de straat op naam.",
} satisfies Teksten;

export default nl;
