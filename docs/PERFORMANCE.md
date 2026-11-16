# Performancetoets — StratenVanGouda.nl

Opleverdocument bij RFP §8.1 (uitkomst van de performancetoets met de
meetopstelling). Gemeten: november 2026, tegen de live productie-site.

## Meetopstelling

- **Tool:** Google Lighthouse 13.6.0 (headless Chrome).
- **Doel:** live site `https://stratenvangouda.nl`.
- **Profiel:** mobiel (`--form-factor=mobile`) met Lighthouse-standaard
  **gesimuleerde throttling**: Slow 4G (~1,6 Mbit/s, ~150 ms RTT) en 4× CPU-
  vertraging. Dit is een bewust pessimistische opstelling; op een echt,
  modern toestel en een gewone verbinding liggen de tijden lager.
- **Runs:** één representatieve meting per pagina.
- **Pagina's:** de startpagina (kaart), de alfabetische stratenlijst, een
  foto-rijke straat (de Markt), een straat zonder foto (Columbuslaan) en de
  IIIF-fotoviewer.

## Resultaten

Scores zijn 0–100 (hoger = beter); tijden in milliseconden.

| Pagina | Perf. | Toeg. | Best pr. | SEO | FCP | LCP | TTI | TBT | CLS | Speed Index |
|---|---|---|---|---|---|---|---|---|---|---|
| Startpagina (kaart) | 71 | 100 | 96 | 100 | 1733 | 6602 | 6602 | 263 | 0,00 | 2045 |
| Alle straten (`/straten/`) | 91 | 100 | 100 | 100 | 1107 | 1107 | 2692 | 385 | 0,00 | 1126 |
| Straat — de Markt | 99 | 100 | 92 | 100 | 855 | 855 | 3201 | 103 | 0,00 | 1157 |
| Straat zonder foto — Columbuslaan | 96 | 100 | 100 | 100 | 775 | 775 | 2693 | 221 | 0,00 | 916 |
| Fotoviewer — de Markt | 67 | 100 | 96 | 100 | 785 | 4733 | 4733 | 635 | 0,00 | 1449 |

FCP = First Contentful Paint · LCP = Largest Contentful Paint · TTI = Time to
Interactive · TBT = Total Blocking Time · CLS = Cumulative Layout Shift.

## Toets aan de RFP-normen

RFP-eisen: **FCP < 1,5 s** en **TTI < 3 s**.

| Pagina | FCP < 1,5 s | TTI < 3 s |
|---|---|---|
| Startpagina | 1,73 s — net erover | 6,6 s — niet gehaald |
| Alle straten | 1,11 s — ✅ | 2,69 s — ✅ |
| Straat — de Markt | 0,86 s — ✅ | 3,20 s — net erover |
| Columbuslaan | 0,78 s — ✅ | 2,69 s — ✅ |
| Fotoviewer | 0,79 s — ✅ | 4,73 s — niet gehaald |

**Sterke punten (alle pagina's):** Toegankelijkheid 100, SEO 100,
CLS 0,00 (geen enkele layout-verschuiving), en een snelle **First Contentful
Paint** — de inhoud verschijnt overal binnen ~0,8–1,7 s, zelfs onder Slow-4G.

**Waar de TTI oploopt:** op de **startpagina** (Leaflet-kaart) en de
**fotoviewer** (OpenSeadragon/IIIF). Beide bibliotheken worden bewust pas ná de
eerste paint geladen (`await import()` binnen `useEffect`), zodat de pagina snel
zichtbaar is. Volledige interactiviteit van kaart en deep-zoom komt daardoor
later; de inhoud en links zijn al eerder bruikbaar. De straat- en lijstpagina's
(zonder zware interactieve component) halen de normen wel of nagenoeg.

## Duiding en mogelijke verbeteringen

- De gemeten tijden zijn onder **gesimuleerde Slow-4G + 4× CPU** — een
  worst-case. Op gangbare apparaten/verbindingen zijn de tijden merkbaar lager.
- De hogere TTI op de kaart- en viewerpagina's is een **bewuste afweging** voor
  een rijke kaart- en deep-zoom-ervaring. Wie strenger op TTI wil sturen, kan
  overwegen: de kaart pas initialiseren na een eerste interactie, een lichtere
  initiële kaartweergave, of verdere code-splitting van Leaflet/OpenSeadragon.
- Toegankelijkheid en SEO scoren maximaal; zie `docs/TOEGANKELIJKHEID.md` voor
  de WCAG 2.2 AA-rapportage.
