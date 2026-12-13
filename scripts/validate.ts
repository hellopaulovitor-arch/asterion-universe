import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  loadGameMappings,
  loadLoreEntries,
  validateCanon,
} from "./lib/canon.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const rawEntries = loadLoreEntries(rootDir);
const rawMappings = loadGameMappings(rootDir);
const result = validateCanon(rawEntries, rawMappings);

if (!result.ok) {
  console.error("❌ Validação falhou com os seguintes erros:");
  for (const err of result.errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

const byCategory = new Map<string, number>();
let publicCount = 0;
let privateCount = 0;
for (const e of result.parsedEntries) {
  byCategory.set(e.frontmatter.category, (byCategory.get(e.frontmatter.category) ?? 0) + 1);
  if (e.frontmatter.visibility === "public") publicCount++;
  else privateCount++;
}

console.log(
  `✅ Cânone válido: ${result.parsedEntries.length} verbetes (${publicCount} públicos, ${privateCount} privados) e ${result.parsedMappings.length} mapeamentos de jogos.`
);
console.log(
  "   Categorias:",
  Array.from(byCategory.entries())
    .map(([cat, count]) => `${cat}=${count}`)
    .join(", ")
);
