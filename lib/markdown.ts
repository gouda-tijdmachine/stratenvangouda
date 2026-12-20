import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { marked } from "marked";
import { STANDAARDTAAL, type Taal } from "./teksten";

/**
 * Statische teksten (Colofon, Hulp) staan als Markdown in content/ en zijn
 * daarmee door redactionele medewerkers van Die Goude te onderhouden zonder
 * ontwikkelaar (RFP §6.5). Rendering gebeurt tijdens de build.
 *
 * Per taal een eigen bestand: content/hulp.md (Nederlands) en
 * content/hulp.en.md, hulp.de.md, hulp.fr.md. Ontbreekt een vertaling, dan
 * wordt de Nederlandse tekst getoond, gemarkeerd met lang="nl".
 */
export function renderContent(naam: string, taal: Taal = STANDAARDTAAL): string {
  const map = join(process.cwd(), "content");
  const vertaald = join(map, `${naam}.${taal}.md`);
  if (taal !== STANDAARDTAAL && existsSync(vertaald)) {
    return marked.parse(readFileSync(vertaald, "utf8"), { async: false });
  }
  const html = marked.parse(readFileSync(join(map, `${naam}.md`), "utf8"), {
    async: false,
  });
  return taal === STANDAARDTAAL ? html : `<div lang="${STANDAARDTAAL}">${html}</div>`;
}
