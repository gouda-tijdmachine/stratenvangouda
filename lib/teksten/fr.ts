import type { Teksten } from "./types";
import { afstandKomma, maakDatum, maakKaartNaam } from "./hulpfuncties";

const MAANDEN = [
  "janvier",
  "février",
  "mars",
  "avril",
  "mai",
  "juin",
  "juillet",
  "août",
  "septembre",
  "octobre",
  "novembre",
  "décembre",
];

/** Français. */
const fr = {
  // --- Site algemeen ---
  siteNaam: "Rues de Gouda",
  korteNaam: "Rues de Gouda",
  manifestBeschrijving:
    "Découvrez l'origine, la signification et l'histoire des noms de rues de Gouda.",
  siteOndertitel: "l'histoire derrière chaque nom de rue",
  siteBeschrijving:
    "Découvrez l'origine des noms de rues de Gouda : provenance, signification et images historiques, proposées par la société historique Die Goude et les archives régionales Streekarchief Midden-Holland.",
  ogLocale: "fr_FR",
  naarInhoud: "Aller au contenu",
  datum: maakDatum(MAANDEN, (dag, maand, jaar) =>
    `${dag === 1 ? "1er" : dag} ${maand} ${jaar}`
  ),

  // --- Homepage ---
  welkom: "Bienvenue sur Rues de Gouda",
  alleStratenLink: "Voir toutes les rues (par ordre alphabétique)",
  sluiten: "Fermer",
  introTekst:
    "Découvrez l'histoire derrière chaque nom de rue de Gouda. Touchez une rue sur la carte ou lancez une recherche ci-dessous.",
  introHint: "Touchez la carte pour explorer.",
  startOpLocatie: "Démarrer à ma position",
  ofScheiding: "ou",
  hoofdnavigatie: "Navigation principale",
  zoek: "Rechercher",
  mijnLocatie: "Ma position",
  verdwenen: "Disparues",
  verdwenenStraten: "Rues disparues",
  hulp: "Aide",
  colofon: "Crédits",
  kaartlaagKiezen: "Choisir le fond de carte",
  kaartlaag: "Fond de carte",
  kaartNu: "actuel",
  kaartNaam: maakKaartNaam({
    pdok: "Carte actuelle",
    braun: "Braun et Hogenberg",
    kad1613: "Carte cadastrale",
    kad1832: "Carte cadastrale",
  }),
  zoekPlaceholder: "Rechercher un nom de rue…",
  zoekLabel: "Rechercher un nom de rue",
  toonOpKaart: (naam) => `Afficher ${naam} sur la carte`,
  stratenInBuurt: "Rues à proximité",
  locatieBepalen: "Localisation en cours…",
  locatieNietOndersteund:
    "La géolocalisation n'est pas prise en charge par ce navigateur.",
  locatieGeweigerd:
    "L'accès à la localisation a été refusé. Vous pouvez aussi rechercher par nom de rue.",
  locatieOnbekend: "Votre position n'a pas pu être déterminée.",
  locatieHttps:
    "La localisation ne fonctionne que via une connexion sécurisée (https).",
  stratenlijstFout: "La liste des rues n'a pas pu être chargée.",
  afstand: afstandKomma,
  offlineOpslaan: "Tout enregistrer hors ligne",
  offlineTitel: "Rendre disponible hors ligne",
  offlineUitleg:
    "Enregistrez toutes les pages de rues et les données cartographiques sur cet appareil pour que l'application fonctionne sans connexion. Les photos restent en ligne et ne sont pas enregistrées.",
  offlineStart: "Télécharger",
  offlineBezig: (pct) => `Enregistrement… ${pct}%`,
  offlineKlaar: "Terminé ! L'application fonctionne désormais hors ligne.",
  offlineFout: "Une erreur s'est produite. Réessayez plus tard.",

  // --- Kaarten ---
  kaartLabel:
    "Carte de Gouda avec des rues cliquables. Utilisez le champ de recherche comme alternative accessible.",
  kaartMetStraat: (naam) => `Carte avec ${naam} mise en évidence`,
  kaartBron: "Carte",

  // --- Navigatie ---
  home: "Accueil",
  terug: "Retour",

  // --- Straatpagina ---
  sinds: (jaar) => `Depuis ${jaar}`,
  sindsUitleg: "Année où le nom de la rue a été officiellement fixé.",
  buurtLabel: (aantal) => (aantal > 1 ? "Quartiers" : "Quartier"),
  geenBeschrijving:
    "La Gouda Tijdmachine ne propose pas encore de description de l'origine de ce nom de rue.",
  beladenStraatnaam: "Nom de rue controversé",
  straatSamenvatting:
    "Découvrez l'origine et l'histoire de ce nom de rue de Gouda sur Rues de Gouda.",
  altNamenLabel: "Autres noms et graphies",
  ookBekendAls: "Également appelée",
  nogNamen: (aantal) =>
    `+ ${aantal} autre${aantal === 1 ? " nom" : "s noms"}`,
  delen: "Partager",
  linkGekopieerd: "Lien copié dans le presse-papiers",
  leesMeer: "Lire la suite",
  leesMinder: "Réduire",

  // --- Beeldmateriaal ---
  beeldmateriaal: "Images",
  beeldmateriaalLabel: (aantal) =>
    `Images, ${aantal} ${aantal === 1 ? "image" : "images"}`,
  beeldmateriaalVan: (naam) => `Images de ${naam}`,
  fotosBeschrijving: (naam) =>
    `Images historiques de ${naam} à Gouda, issues de la collection des archives régionales Streekarchief Midden-Holland.`,
  afbeeldingenSorteren: "Trier les images",
  sorteerArchief: "Ordre des archives",
  sorteerOud: "Les plus anciennes d'abord",
  sorteerNieuw: "Les plus récentes d'abord",
  historischeAfbeelding: "Image historique",
  historischeAfbeeldingVan: (naam) => `Image historique de ${naam}`,
  geenBeeldmateriaal: "Aucune image n'est encore disponible pour cette rue.",
  vorigeAfbeelding: "Image précédente",
  volgendeAfbeelding: "Image suivante",
  inzoomen: "Zoom avant",
  uitzoomen: "Zoom arrière",
  inventarisnummer: "Numéro d'inventaire",
  bekijkInBeeldbank: "Voir dans la photothèque",

  // --- Stratenlijst ---
  alleStraten: "Toutes les rues",
  stratenBeschrijving:
    "Liste alphabétique de toutes les rues de Gouda, avec un lien direct vers l'origine et l'histoire de chaque nom de rue.",
  stratenOgBeschrijving:
    "Liste alphabétique de toutes les rues de Gouda avec un lien direct vers chaque page de rue.",
  stratenIntro: (aantal) =>
    `Les ${aantal} rues de Gouda par ordre alphabétique. Touchez une rue pour découvrir l'origine et l'histoire de son nom. Recherchez ci-dessous par nom ou par quartier, ou filtrez par quartier.`,
  zoekenLabel: "Rechercher",
  stratenFilterPlaceholder: "Rechercher par nom ou quartier…",
  alleBuurten: "Tous les quartiers",
  aantalStraten: (aantal) => `${aantal} ${aantal === 1 ? "rue" : "rues"}`,
  geenStratenGevonden: "Aucune rue trouvée.",

  // --- Hulp, colofon, niet gevonden ---
  hulpBeschrijving:
    "Comment utiliser StratenVanGouda.nl : la recherche, la carte, les rues à proximité et la consultation d'images historiques.",
  colofonBeschrijving:
    "À propos de StratenVanGouda.nl : une initiative de la société historique Die Goude et des archives régionales Streekarchief Midden-Holland, rendue possible par la commune de Gouda.",
  nietGevondenTitel: "Page introuvable",
  nietGevondenVoor:
    "Cette rue ou cette page n'existe pas (ou plus). Retournez à",
  nietGevondenLink: "la carte",
  nietGevondenNa: "et recherchez la rue par son nom.",
} satisfies Teksten;

export default fr;
