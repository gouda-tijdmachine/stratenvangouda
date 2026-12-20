import type { Teksten } from "./types";
import { afstandPunt, maakDatum, maakKaartNaam } from "./hulpfuncties";

const MAANDEN = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** English. */
const en = {
  // --- Site algemeen ---
  siteNaam: "Streets of Gouda",
  korteNaam: "Gouda Streets",
  manifestBeschrijving:
    "Discover the origin, meaning and history of Gouda street names.",
  siteOndertitel: "the history behind every street name",
  siteBeschrijving:
    "Discover where Gouda's street names come from: origin, meaning and historical images, provided by the Die Goude historical society and the Streekarchief Midden-Holland regional archive.",
  ogLocale: "en_GB",
  naarInhoud: "Skip to content",
  datum: maakDatum(MAANDEN, (dag, maand, jaar) => `${dag} ${maand} ${jaar}`),

  // --- Homepage ---
  welkom: "Welcome to Streets of Gouda",
  alleStratenLink: "View all streets (alphabetical)",
  sluiten: "Close",
  introTekst:
    "Discover the history behind every Gouda street name. Tap a street on the map or search below.",
  introHint: "Tap the map to look around.",
  startOpLocatie: "Start at my location",
  ofScheiding: "or",
  hoofdnavigatie: "Main navigation",
  zoek: "Search",
  mijnLocatie: "My location",
  verdwenen: "Vanished",
  verdwenenStraten: "Vanished streets",
  hulp: "Help",
  colofon: "Colophon",
  kaartlaagKiezen: "Choose map layer",
  kaartlaag: "Map layer",
  kaartNu: "now",
  kaartNaam: maakKaartNaam({
    pdok: "Current map",
    braun: "Braun and Hogenberg",
    kad1613: "Cadastral map",
    kad1832: "Cadastral map",
  }),
  zoekPlaceholder: "Search for a street name…",
  zoekLabel: "Search for a street name",
  toonOpKaart: (naam) => `Show ${naam} on the map`,
  stratenInBuurt: "Streets near me",
  locatieBepalen: "Determining location…",
  locatieNietOndersteund: "Location is not supported by this browser.",
  locatieGeweigerd:
    "Location access was denied. You can also search by street name.",
  locatieOnbekend: "Your location could not be determined.",
  locatieHttps: "Location only works over a secure connection (https).",
  stratenlijstFout: "The street list could not be loaded.",
  afstand: afstandPunt,
  offlineOpslaan: "Save everything offline",
  offlineTitel: "Make available offline",
  offlineUitleg:
    "Save all street pages and map data on this device so the app works without internet. Photos stay online and are not stored.",
  offlineStart: "Download",
  offlineBezig: (pct) => `Saving… ${pct}%`,
  offlineKlaar: "Done! The app now works offline.",
  offlineFout: "Something went wrong. Please try again later.",

  // --- Kaarten ---
  kaartLabel:
    "Map of Gouda with clickable streets. Use the search field as an accessible alternative.",
  kaartMetStraat: (naam) => `Map with ${naam} highlighted`,
  kaartBron: "Map",

  // --- Navigatie ---
  home: "Home",
  terug: "Back",

  // --- Straatpagina ---
  sinds: (jaar) => `Since ${jaar}`,
  sindsUitleg: "Year in which the street name was officially established.",
  buurtLabel: (aantal) => (aantal > 1 ? "Neighbourhoods" : "Neighbourhood"),
  geenBeschrijving:
    "The Gouda Tijdmachine does not yet have a description of the origin of this street name.",
  beladenStraatnaam: "Contested street name",
  straatSamenvatting:
    "Discover the origin and history of this Gouda street name on Streets of Gouda.",
  altNamenLabel: "Alternative names and spellings",
  ookBekendAls: "Also known as",
  nogNamen: (aantal) => `+ ${aantal} more ${aantal === 1 ? "name" : "names"}`,
  delen: "Share",
  linkGekopieerd: "Link copied to the clipboard",
  leesMeer: "Read more",
  leesMinder: "Read less",

  // --- Beeldmateriaal ---
  beeldmateriaal: "Images",
  beeldmateriaalLabel: (aantal) =>
    `Images, ${aantal} ${aantal === 1 ? "image" : "images"}`,
  beeldmateriaalVan: (naam) => `Images of ${naam}`,
  fotosBeschrijving: (naam) =>
    `Historical images of ${naam} in Gouda, from the collection of the Streekarchief Midden-Holland regional archive.`,
  afbeeldingenSorteren: "Sort images",
  sorteerArchief: "Archive order",
  sorteerOud: "Oldest first",
  sorteerNieuw: "Newest first",
  historischeAfbeelding: "Historical image",
  historischeAfbeeldingVan: (naam) => `Historical image of ${naam}`,
  geenBeeldmateriaal: "There are no images available for this street yet.",
  vorigeAfbeelding: "Previous image",
  volgendeAfbeelding: "Next image",
  inzoomen: "Zoom in",
  uitzoomen: "Zoom out",
  inventarisnummer: "Inventory number",
  bekijkInBeeldbank: "View in the image bank",

  // --- Stratenlijst ---
  alleStraten: "All streets",
  stratenBeschrijving:
    "Alphabetical list of all streets in Gouda, with a direct link to the origin and history of each street name.",
  stratenOgBeschrijving:
    "Alphabetical list of all streets in Gouda with a direct link to each street page.",
  stratenIntro: (aantal) =>
    `All ${aantal} streets of Gouda in alphabetical order. Tap a street for the origin and history of its name. Search below by name or neighbourhood, or filter by neighbourhood.`,
  zoekenLabel: "Search",
  stratenFilterPlaceholder: "Search by name or neighbourhood…",
  alleBuurten: "All neighbourhoods",
  aantalStraten: (aantal) => `${aantal} ${aantal === 1 ? "street" : "streets"}`,
  geenStratenGevonden: "No streets found.",

  // --- Hulp, colofon, niet gevonden ---
  hulpBeschrijving:
    "How to use StratenVanGouda.nl: searching, the map, streets near you and viewing historical images.",
  colofonBeschrijving:
    "About StratenVanGouda.nl: an initiative of the Die Goude historical society and the Streekarchief Midden-Holland regional archive, made possible by the municipality of Gouda.",
  nietGevondenTitel: "Page not found",
  nietGevondenVoor: "This street or page does not exist (anymore). Go back to",
  nietGevondenLink: "the map",
  nietGevondenNa: "and search for the street by name.",
} satisfies Teksten;

export default en;
