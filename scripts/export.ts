import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  assertNoPrivateLeak,
  buildExports,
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
  console.error("❌ Exportação abortada: validação falhou.");
  for (const err of result.errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

const bundle = buildExports(result.parsedEntries, result.parsedMappings);
assertNoPrivateLeak(bundle, result.parsedEntries);

const publicDir = path.join(rootDir, "dist", "public");
const privateDir = path.join(rootDir, "dist", "private");
fs.mkdirSync(publicDir, { recursive: true });
fs.mkdirSync(privateDir, { recursive: true });

fs.writeFileSync(
  path.join(publicDir, "canon.public.json"),
  JSON.stringify(bundle.publicCanon, null, 2) + "\n",
  "utf-8"
);
fs.writeFileSync(
  path.join(publicDir, "games-index.public.json"),
  JSON.stringify(bundle.publicGamesIndex, null, 2) + "\n",
  "utf-8"
);
fs.writeFileSync(
  path.join(privateDir, "canon.private.json"),
  JSON.stringify(bundle.privateCanon, null, 2) + "\n",
  "utf-8"
);
fs.writeFileSync(
  path.join(privateDir, "games-index.private.json"),
  JSON.stringify(bundle.privateGamesIndex, null, 2) + "\n",
  "utf-8"
);

console.log(
  `✅ Exportação concluída sem vazamentos: public=${bundle.publicCanon.count} verbetes, private=${bundle.privateCanon.count} verbetes.`
);
