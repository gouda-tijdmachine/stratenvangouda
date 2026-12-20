/**
 * Ruimt de statische export (out/) op na `next build`.
 *
 * Next.js schrijft naast elke index.html een reeks RSC-payloads
 * (index.txt en __next.*.txt). Die zijn alleen nodig voor client-side
 * navigatie via next/link of de router; deze site gebruikt uitsluitend
 * gewone <a>-links (volledige paginaladingen), dus ze worden nooit
 * opgevraagd. Met vier talen zijn het ruim 110.000 bestanden (91% van de
 * export), die de FTPS-uitrol voorbij de tijdslimiet zouden duwen.
 *
 * Alleen bestanden met precies die namen worden verwijderd; robots.txt en
 * andere .txt-bestanden uit public/ blijven staan.
 */
import { readdirSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT = join(process.cwd(), "out");
const IS_RSC = (naam) => naam === "index.txt" || /^__next\..*\.txt$/.test(naam);

let aantal = 0;
let bytes = 0;
const loop = (map) => {
  for (const item of readdirSync(map, { withFileTypes: true })) {
    const pad = join(map, item.name);
    if (item.isDirectory()) {
      if (pad !== join(OUT, "_next")) loop(pad);
    } else if (IS_RSC(item.name)) {
      bytes += statSync(pad).size;
      rmSync(pad);
      aantal++;
    }
  }
};
loop(OUT);
console.log(
  `RSC-payloads verwijderd: ${aantal} bestanden, ${(bytes / 1048576).toFixed(0)} MB`
);
