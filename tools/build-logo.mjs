// Baut das Logo "PFLEGE daHEIM" als SVG mit Text in Pfaden nach (Vorlage: Logo der alten Webseite).
// Aufruf: node tools/build-logo.mjs  -> public/logo.svg
// [TODO: Original-Vektordatei bei der Kundin anfragen und diese Nachbildung ersetzen]
import fs from "node:fs";
import opentype from "opentype.js";

const f = (p) => opentype.parse(fs.readFileSync(new URL(`../node_modules/${p}`, import.meta.url)).buffer);
const tinos = f("@fontsource/tinos/files/tinos-latin-400-normal.woff");
const tinosBI = f("@fontsource/tinos/files/tinos-latin-700-italic.woff");
const gotisch = f("@fontsource/grenze-gotisch/files/grenze-gotisch-latin-400-normal.woff");

const RED = "#7E2A2A";
const INK = "#141010";
const YELLOW = "#FFFF1F";
const GREY = "#C9C7C7";

// Text so skalieren, dass er genau die Zielbreite füllt; optional mit Sperrung.
function fit(font, text, x, baseline, width, fill, tracking = 0) {
  let size = 100;
  const measure = (s) => font.getAdvanceWidth(text, s) + tracking * (text.length - 1);
  size = size * (width / measure(size));
  if (!tracking) return font.getPath(text, x, baseline, size).toPathData(2).replace(/^/, `<path fill="${fill}" d="`) + `"/>`;
  let cx = x;
  const parts = [];
  for (const ch of text) {
    parts.push(font.getPath(ch, cx, baseline, size).toPathData(2));
    cx += font.getAdvanceWidth(ch, size) + tracking;
  }
  return `<path fill="${fill}" d="${parts.join(" ")}"/>`;
}

const HEIM_SIZE = 100 * (196 / tinos.getAdvanceWidth("HEIM", 100));
const sized = (font, text, x, baseline, size, fill) => `<path fill="${fill}" d="${font.getPath(text, x, baseline, size).toPathData(2)}"/>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 172" role="img" aria-label="Pflege daHEIM, Ambulante Pflegedienste Kathrin Rulfs">
<rect x="3" y="3" width="760" height="166" rx="16" fill="${GREY}" stroke="${RED}" stroke-width="4"/>
${fit(tinos, "PFLEGE", 14, 98, 268, RED)}
<path d="M308 20 H652 L752 66 L652 112 H308 Z" fill="${YELLOW}" stroke="${INK}" stroke-width="4" stroke-linejoin="miter"/>
${sized(tinosBI, "da", 326, 98, HEIM_SIZE * 1.04, INK)}
${fit(tinos, "HEIM", 414, 98, 200, INK)}
${fit(tinosBI, "Ambulante Pflegedienste", 36, 150, 246, RED)}
${fit(gotisch, "Kathrin  Rulfs", 352, 151, 262, RED, 8)}
</svg>
`;
fs.writeFileSync(new URL("../public/logo.svg", import.meta.url), svg);
console.log("public/logo.svg", svg.length, "bytes");
