import type { Teksten } from "./types";
import { afstandKomma, maakDatum, maakKaartNaam } from "./hulpfuncties";

const MAANDEN = [
  "Januar",
  "Februar",
  "März",
  "April",
  "Mai",
  "Juni",
  "Juli",
  "August",
  "September",
  "Oktober",
  "November",
  "Dezember",
];

/** Deutsch. */
const de = {
  // --- Site algemeen ---
  siteNaam: "Straßen von Gouda",
  korteNaam: "Straßen Gouda",
  manifestBeschrijving:
    "Entdecken Sie Herkunft, Bedeutung und Geschichte der Straßennamen von Gouda.",
  siteOndertitel: "die Geschichte hinter jedem Straßennamen",
  siteBeschrijving:
    "Entdecken Sie, woher die Straßennamen von Gouda stammen: Herkunft, Bedeutung und historisches Bildmaterial, bereitgestellt vom Geschichtsverein Die Goude und dem Regionalarchiv Streekarchief Midden-Holland.",
  ogLocale: "de_DE",
  naarInhoud: "Direkt zum Inhalt",
  datum: maakDatum(MAANDEN, (dag, maand, jaar) => `${dag}. ${maand} ${jaar}`),

  // --- Homepage ---
  welkom: "Willkommen bei Straßen von Gouda",
  alleStratenLink: "Alle Straßen ansehen (alphabetisch)",
  sluiten: "Schließen",
  introTekst:
    "Entdecken Sie die Geschichte hinter jedem Straßennamen in Gouda. Tippen Sie auf eine Straße auf der Karte oder suchen Sie unten.",
  introHint: "Tippen Sie auf die Karte, um sich umzusehen.",
  startOpLocatie: "An meinem Standort starten",
  ofScheiding: "oder",
  hoofdnavigatie: "Hauptnavigation",
  zoek: "Suchen",
  mijnLocatie: "Mein Standort",
  verdwenen: "Verschwunden",
  verdwenenStraten: "Verschwundene Straßen",
  hulp: "Hilfe",
  colofon: "Impressum",
  kaartlaagKiezen: "Kartenebene wählen",
  kaartlaag: "Kartenebene",
  kaartNu: "jetzt",
  kaartNaam: maakKaartNaam({
    pdok: "Aktuelle Karte",
    braun: "Braun und Hogenberg",
    kad1613: "Katasterkarte",
    kad1832: "Katasterkarte",
  }),
  zoekPlaceholder: "Straßennamen suchen…",
  zoekLabel: "Straßennamen suchen",
  toonOpKaart: (naam) => `${naam} auf der Karte zeigen`,
  stratenInBuurt: "Straßen in meiner Nähe",
  locatieBepalen: "Standort wird ermittelt…",
  locatieNietOndersteund:
    "Standortbestimmung wird von diesem Browser nicht unterstützt.",
  locatieGeweigerd:
    "Standortzugriff wurde verweigert. Sie können auch nach Straßennamen suchen.",
  locatieOnbekend: "Ihr Standort konnte nicht ermittelt werden.",
  locatieHttps:
    "Standortbestimmung funktioniert nur über eine sichere Verbindung (https).",
  stratenlijstFout: "Die Straßenliste konnte nicht geladen werden.",
  afstand: afstandKomma,
  offlineOpslaan: "Alles offline speichern",
  offlineTitel: "Offline verfügbar machen",
  offlineUitleg:
    "Speichern Sie alle Straßenseiten und Kartendaten auf diesem Gerät, damit die App auch ohne Internet funktioniert. Die Fotos bleiben online und werden nicht gespeichert.",
  offlineStart: "Herunterladen",
  offlineBezig: (pct) => `Speichern… ${pct}%`,
  offlineKlaar: "Fertig! Die App funktioniert jetzt offline.",
  offlineFout: "Etwas ist schiefgelaufen. Bitte später erneut versuchen.",

  // --- Kaarten ---
  kaartLabel:
    "Karte von Gouda mit anklickbaren Straßen. Verwenden Sie das Suchfeld als barrierefreie Alternative.",
  kaartMetStraat: (naam) => `Karte mit hervorgehobener Straße ${naam}`,
  kaartBron: "Karte",

  // --- Navigatie ---
  home: "Start",
  terug: "Zurück",

  // --- Straatpagina ---
  sinds: (jaar) => `Seit ${jaar}`,
  sindsUitleg: "Jahr, in dem der Straßenname festgelegt wurde.",
  buurtLabel: () => "Viertel",
  geenBeschrijving:
    "Zur Herkunft dieses Straßennamens ist in der Gouda Tijdmachine noch keine Beschreibung verfügbar.",
  beladenStraatnaam: "Umstrittener Straßenname",
  straatSamenvatting:
    "Entdecken Sie Herkunft und Geschichte dieses Straßennamens in Gouda auf Straßen von Gouda.",
  altNamenLabel: "Alternative Namen und Schreibweisen",
  ookBekendAls: "Auch bekannt als",
  nogNamen: (aantal) =>
    `+ ${aantal} weitere${aantal === 1 ? "r Name" : " Namen"}`,
  delen: "Teilen",
  linkGekopieerd: "Link in die Zwischenablage kopiert",
  leesMeer: "Weiterlesen",
  leesMinder: "Weniger anzeigen",

  // --- Beeldmateriaal ---
  beeldmateriaal: "Bildmaterial",
  beeldmateriaalLabel: (aantal) =>
    `Bildmaterial, ${aantal} ${aantal === 1 ? "Bild" : "Bilder"}`,
  beeldmateriaalVan: (naam) => `Bildmaterial von ${naam}`,
  fotosBeschrijving: (naam) =>
    `Historische Bilder von ${naam} in Gouda, aus der Sammlung des Regionalarchivs Streekarchief Midden-Holland.`,
  afbeeldingenSorteren: "Bilder sortieren",
  sorteerArchief: "Reihenfolge des Archivs",
  sorteerOud: "Älteste zuerst",
  sorteerNieuw: "Neueste zuerst",
  historischeAfbeelding: "Historisches Bild",
  historischeAfbeeldingVan: (naam) => `Historisches Bild von ${naam}`,
  geenBeeldmateriaal: "Für diese Straße ist noch kein Bildmaterial verfügbar.",
  vorigeAfbeelding: "Vorheriges Bild",
  volgendeAfbeelding: "Nächstes Bild",
  inzoomen: "Vergrößern",
  uitzoomen: "Verkleinern",
  inventarisnummer: "Inventarnummer",
  bekijkInBeeldbank: "In der Bilddatenbank ansehen",

  // --- Stratenlijst ---
  alleStraten: "Alle Straßen",
  stratenBeschrijving:
    "Alphabetische Liste aller Straßen in Gouda, mit einem direkten Link zu Herkunft und Geschichte jedes Straßennamens.",
  stratenOgBeschrijving:
    "Alphabetische Liste aller Straßen in Gouda mit einem direkten Link zu jeder Straßenseite.",
  stratenIntro: (aantal) =>
    `Alle ${aantal} Straßen von Gouda in alphabetischer Reihenfolge. Tippen Sie auf eine Straße, um Herkunft und Geschichte des Namens zu sehen. Suchen Sie unten nach Name oder Viertel, oder filtern Sie nach einem Viertel.`,
  zoekenLabel: "Suchen",
  stratenFilterPlaceholder: "Nach Name oder Viertel suchen…",
  alleBuurten: "Alle Viertel",
  aantalStraten: (aantal) => `${aantal} ${aantal === 1 ? "Straße" : "Straßen"}`,
  geenStratenGevonden: "Keine Straßen gefunden.",

  // --- Hulp, colofon, niet gevonden ---
  hulpBeschrijving:
    "Anleitung zur Nutzung von StratenVanGouda.nl: Suche, Karte, Straßen in Ihrer Nähe und das Ansehen von historischem Bildmaterial.",
  colofonBeschrijving:
    "Über StratenVanGouda.nl: eine Initiative des Geschichtsvereins Die Goude und des Regionalarchivs Streekarchief Midden-Holland, ermöglicht durch die Gemeinde Gouda.",
  nietGevondenTitel: "Seite nicht gefunden",
  nietGevondenVoor:
    "Diese Straße oder Seite existiert nicht (mehr). Gehen Sie zurück zur",
  nietGevondenLink: "Karte",
  nietGevondenNa: "und suchen Sie die Straße nach Namen.",
} satisfies Teksten;

export default de;
