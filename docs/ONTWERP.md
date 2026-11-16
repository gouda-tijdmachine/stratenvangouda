# Technisch ontwerp — StratenVanGouda.nl

Opleverdocument bij RFP §8.1. Er zijn geen losse grafische ontwerpbestanden: de
**visuele richtlijnen (huisstijl, kleuren, logo's, uitgangspunten) zijn door de
opdrachtgever — Historische Vereniging Die Goude — aangeleverd**, afgeleid van
diegoude.nl. Dit document beschrijft daarom het technische ontwerp: de stack,
de architectuur en de belangrijkste ontwerpkeuzes.

Peildatum: november 2026.

## 1. Uitgangspunten

- **Mobile-first**, laagdrempelig, voor een breed publiek.
- **Volledig statische site**, geen server-runtime in productie: alle pagina's
  zijn vooraf gerenderde HTML, geserveerd door gewone nginx/Apache.
- **Geen externe CDN's, geen Google Fonts/Analytics** (contractuele eis); alle
  JS/CSS/fonts/iconen lokaal gebundeld. De enige externe runtime-verzoeken zijn
  kaarttegels (PDOK) en beelden (IIIF/Memorix van het Streekarchief).
- **WCAG 2.2 AA** als streefniveau (zie `docs/TOEGANKELIJKHEID.md`).
- **Huisstijl van de opdrachtgever**: primair rood `#d32016`, papierwit/crème
  achtergronden, systeemlettertype, en de logo's van Die Goude, de Gouda
  Tijdmachine en het Streekarchief Midden-Holland.

## 2. Techniekstack

| Onderdeel | Keuze | Toelichting |
|---|---|---|
| Framework | Next.js (App Router) + React, TypeScript | Statische export (`output: export`); echte, deelbare, indexeerbare URL's |
| Kaart | Leaflet + PDOK BRT-Achtergrondkaart | Straten als aanklikbare lijnen; canvas-renderer voor 1000+ geometrieën |
| Historische kaartlagen | WMTS (GeoWebCache) als overlay op PDOK | Jacob van Deventer, Braun/Hogenberg, Kadaster 1613/1832, Blaeu |
| Beeldmateriaal | OpenSeadragon op de IIIF Image API | Deep-zoom rechtstreeks van de IIIF-server; geen eigen beeldopslag |
| Datacache | SQLite (ingebouwd `node:sqlite`, Node ≥ 22.5) | Dagelijkse verversing uit de Straatnamen-API |
| Statische teksten | Markdown in `content/` | Colofon en hulp, door de redactie te onderhouden |
| Statistiek | Matomo (stats.diegoude.nl), cookieloos | IP-anonimisering; geen tracking-cookies |
| PWA | Web-app-manifest + service worker (network-first) | Installeerbaar; optionele offline-opslag van pagina's en kaartdata |
| Hosting | Statische `out/` op Linux-hosting (Vimexx) | Build + uitrol via GitHub Actions; upload via FTPS |

## 3. Architectuur: de twee-traps-build

De data loopt door twee gescheiden stappen:

```
Gouda Tijdmachine Straatnamen-API            (netwerk, scripts/sync.mjs)
  https://api-straatnamen.goudatijdmachine.nl
        │  /straatnamen (GeoJSON) + /straatnamen/{ark} + /afbeeldingen/{ark}
        ▼
  data/cache.db (SQLite)  ──►  public/data/  (straten.geojson, index.json,
        │                       fotos/{slug}.json)
        ▼  next build  (geen netwerk)
  out/  (statische site: startpagina, ~1200 straatpagina's, fotopagina's,
         /straten, colofon, hulp, sitemap.xml)
        ▼
  webserver Die Goude — tijdens een bezoek laden alleen kaarttegels (PDOK)
  en beelden (IIIF) extern.
```

- **Stap 1 — `scripts/sync.mjs`** (netwerk): haalt de API op naar `cache.db` en
  leidt daaruit de client-databestanden in `public/data/` af. Conditioneel via
  ETag/Last-Modified: bij een ongewijzigde bron (304) wordt de rest overgeslagen.
- **Stap 2 — `next build`** (geen netwerk): leest `cache.db` en pre-rendert alle
  pagina's naar statische HTML. De app raakt tijdens de build en in de browser
  nooit zelf de API.

**Server vs. client:** Server Components (build-time) doen de data-toegang via
`lib/straten.ts` (synchrone, read-only `node:sqlite`); Client Components
(`"use client"`) doen de interactie en `fetch()`en de JSON uit `public/data/`
(zoeken, GPS, fotostrip).

## 4. Belangrijkste ontwerpkeuzes

- **Statische export** i.p.v. een server: maximale eenvoud, snelheid en
  veiligheid op gedeelde hosting zonder Node.js. Prijs: dynamiek gebeurt
  client-side of bij de dagelijkse herbouw.
- **Kaart met canvas-renderer** voor 1000+ lijnen (prestaties). Omdat
  canvaslijnen niet los toetsenbord-focusbaar zijn, is het **zoekveld en de
  alfabetische stratenlijst (`/straten/`)** het gelijkwaardige, toegankelijke
  alternatief.
- **IIIF zonder eigen beeldopslag**: beelden blijven bij het Streekarchief;
  de site toont ze via deep-zoom en linkt naar de beeldbank (inventarisnummer +
  "Bekijk in de beeldbank").
- **Client-zoekindex** (`public/data/index.json`, compact `{n,a,s,c}`) met
  prefix-/substring-match en Levenshtein-typtolerantie.
- **Conditionele dagelijkse sync + keepalive**: dagelijkse verversing die bij
  een ongewijzigde bron niets doet; een keepalive-workflow houdt de geplande
  workflows in de openbare repo actief (GitHub zet die anders na 60 dagen stil).
- **Uitrol via FTPS** (gedeelde hosting zonder SSH/Node): build in GitHub
  Actions, alleen de statische `out/` naar de server; een push naar `main`
  en de dagelijkse cron starten de uitrol.

## 5. Verwante documenten

- `README.md` — bouw- en beheerhandleiding (incl. zelf wijzigen en uitrol).
- `docs/TOEGANKELIJKHEID.md` — WCAG 2.2 AA-rapportage en afwijkingen.
- `docs/PERFORMANCE.md` — uitkomst van de performancetoets met meetopstelling.
- `docs/PROJECT-BRIEFING.md` — scope, API-bevindingen en eisen.
