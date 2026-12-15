import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  assertNoPrivateLeak,
  buildExports,
  loadGameMappings,
  loadLoreEntries,
  stripPrivateBlocks,
  validateCanon,
  type RawGameMappingFile,
  type RawLoreFile,
} from "./lib/canon.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

function makeEntry(overrides: Partial<RawLoreFile> & { fm?: Record<string, unknown> }): RawLoreFile {
  const id = (overrides.fm?.id as string | undefined) ?? "char-teste";
  const category = (overrides.fm?.category as string | undefined) ?? "personagens";
  return {
    relPath: overrides.relPath ?? `lore/${category}/${id}.md`,
    dirCategory: overrides.dirCategory ?? category,
    fileStem: overrides.fileStem ?? id,
    body: overrides.body ?? "Texto piloto de teste.",
    rawFrontmatter: {
      id,
      title: `Título ${id}`,
      category,
      status: "provisorio",
      visibility: "public",
      nature: "fact",
      summary: "Resumo suficientemente longo para cumprir validação.",
      related_ids: [],
      perspectives: [],
      sources: ["sources/biblia-do-universo-v0.1.md"],
      updated_at: "2026-12-13",
      ...overrides.fm,
    },
  };
}

test("repositório real valida sem erros e separa export público/privado sem vazamento", () => {
  const entries = loadLoreEntries(rootDir);
  const mappings = loadGameMappings(rootDir);
  const res = validateCanon(entries, mappings);

  assert.equal(res.ok, true, res.errors.join("\n"));
  assert.ok(res.parsedEntries.length >= 30, `Esperado >= 30 verbetes, recebido ${res.parsedEntries.length}`);

  const bundle = buildExports(res.parsedEntries, res.parsedMappings);
  assert.doesNotThrow(() => assertNoPrivateLeak(bundle, res.parsedEntries));

  const publicIds = new Set(bundle.publicCanon.entries.map((e) => e.id));
  const privateIds = new Set(bundle.privateCanon.entries.map((e) => e.id));
  const byId = new Map(res.parsedEntries.map((e) => [e.frontmatter.id, e.frontmatter]));

  for (const discontinuedId of [
    "civ-casa-vespera-vampiros",
    "civ-confederacao-das-alcateias",
    "loc-vau-da-lua",
    "org-vigilia-do-vau",
    "char-maera",
    "char-iven",
  ]) {
    assert.equal(byId.get(discontinuedId)?.status, "descontinuado", `${discontinuedId} deve estar descontinuado`);
  }

  assert.equal(byId.get("civ-eterianos")?.status, "canonico");
  assert.equal(byId.get("civ-orcs")?.status, "canonico");
  assert.equal(byId.get("char-aldric")?.status, "canonico");
  assert.equal(byId.get("loc-vale-disputado")?.status, "provisorio");

  assert.equal(privateIds.has("mag-verdade-oculta-das-barreiras"), true);
  assert.equal(publicIds.has("mag-verdade-oculta-das-barreiras"), false);
  assert.equal(publicIds.has("char-aldric"), true);
  assert.equal(publicIds.has("char-sylvaris"), true);
  assert.equal(publicIds.has("char-thorgar"), true);
  assert.equal(publicIds.has("loc-vale-disputado"), true);
  assert.equal(publicIds.has("mag-ressonancia-cosmica"), true);
  assert.equal(publicIds.has("mag-eter-primordial"), true);
  assert.equal(publicIds.has("mag-transformacoes-etericas"), true);
  assert.equal(publicIds.has("civ-eterianos"), true);
  assert.equal(publicIds.has("civ-orcs"), true);
  assert.equal(publicIds.has("fil-cosmognosia"), true);
  assert.equal(publicIds.has("fil-primeiros-principios"), true);
  assert.equal(publicIds.has("fil-escolas-de-finalidade"), true);
  assert.equal(publicIds.has("evt-imperio-asterion"), true);
  assert.equal(publicIds.has("evt-revolucao-eterica"), true);
  assert.equal(publicIds.has("mag-crise-ontologica"), true);
  assert.equal(publicIds.has("rel-culto-aos-astros"), true);

  assert.equal(byId.get("evt-imperio-asterion")?.title, "Império de Asterian");
  assert.equal(byId.get("civ-velaria-coroa-humana")?.title, "Reino de Solária");
  assert.equal(byId.get("char-thorgar")?.title, "Thorgar, Guardião das Runas");

  const publicSerialized = JSON.stringify({
    canon: bundle.publicCanon,
    games: bundle.publicGamesIndex,
  }).toLowerCase();
  const privateSerialized = JSON.stringify({
    canon: bundle.privateCanon,
    games: bundle.privateGamesIndex,
  }).toLowerCase();

  assert.equal(publicSerialized.includes("mag-verdade-oculta-das-barreiras"), false);
  assert.equal(publicSerialized.includes("private:start"), false);
  assert.equal(publicSerialized.includes("crianças com afinidade"), false);
  assert.equal(publicSerialized.includes("extrai a energia vital delas"), false);
  assert.equal(publicSerialized.includes("mal ancestral maior"), false);
  assert.equal(publicSerialized.includes("morre pelas mãos do mentor"), false);
  assert.equal(publicSerialized.includes("morre pelas mãos dele"), false);
  assert.equal(publicSerialized.includes("destruição consciente do vilarejo"), false);

  assert.equal(privateSerialized.includes("crianças com afinidade"), true);
  assert.equal(privateSerialized.includes("extrai a energia vital delas"), true);
  assert.equal(privateSerialized.includes("mal ancestral maior"), true);
  assert.equal(privateSerialized.includes("destruição consciente do vilarejo"), true);

  for (const id of ["rel-culto-solar", "civ-velaria-coroa-humana", "org-os-esquecidos", "char-aldric"]) {
    const pubEntry = bundle.publicCanon.entries.find((e) => e.id === id);
    assert.ok(pubEntry, `Verbete público ${id} ausente do export`);
    assert.equal(pubEntry.body.toLowerCase().includes("crianças com afinidade"), false);
    assert.equal(pubEntry.body.toLowerCase().includes("mal ancestral maior"), false);
    assert.equal(pubEntry.body.toLowerCase().includes("morre pelas mãos"), false);
    assert.equal(pubEntry.body.includes("PRIVATE:START"), false);
  }
});

test("stripPrivateBlocks remove blocos privados mantendo texto público intacto", () => {
  const input = [
    "Parte visível inicial.",
    "",
    "<!-- PRIVATE:START -->",
    "Segredo dos criadores.",
    "<!-- PRIVATE:END -->",
    "",
    "Conclusão pública.",
  ].join("\n");

  const stripped = stripPrivateBlocks(input);
  assert.equal(stripped.includes("Segredo dos criadores"), false);
  assert.equal(stripped.includes("Parte visível inicial."), true);
  assert.equal(stripped.includes("Conclusão pública."), true);
});

test("rejeita ID duplicado", () => {
  const a = makeEntry({ fm: { id: "char-a", title: "Personagem A" }, fileStem: "char-a" });
  const b = makeEntry({ fm: { id: "char-a", title: "Personagem B" }, fileStem: "char-a", relPath: "lore/personagens/char-a-2.md" });
  const res = validateCanon([a, b], []);
  assert.equal(res.ok, false);
  assert.ok(res.errors.some((e) => e.includes("ID duplicado")));
});

test("rejeita related_ids inexistente", () => {
  const a = makeEntry({ fm: { id: "char-a", related_ids: ["loc-inexistente"] } });
  const res = validateCanon([a], []);
  assert.equal(res.ok, false);
  assert.ok(res.errors.some((e) => e.includes("related_ids referencia ID inexistente")));
});

test("rejeita verbete público referenciando verbete privado", () => {
  const priv = makeEntry({
    fm: { id: "mag-segredo", category: "magia", visibility: "private", title: "Segredo Arcano" },
  });
  const pub = makeEntry({
    fm: { id: "char-a", visibility: "public", related_ids: ["mag-segredo"] },
  });
  const res = validateCanon([priv, pub], []);
  assert.equal(res.ok, false);
  assert.ok(res.errors.some((e) => e.includes("Vazamento proibido")));
});

test("rejeita intervalo temporal inválido (year_start > year_end)", () => {
  const evt = makeEntry({
    fm: {
      id: "evt-erro",
      category: "cronologia",
      year_start: 137,
      year_end: 0,
    },
  });
  const res = validateCanon([evt], []);
  assert.equal(res.ok, false);
  assert.ok(res.errors.some((e) => e.includes("Intervalo temporal inválido")));
});

test("rejeita bloco PRIVATE não fechado", () => {
  const broken = makeEntry({
    fm: { id: "char-a" },
    body: "Texto\n<!-- PRIVATE:START -->\nEsqueci de fechar.",
  });
  const res = validateCanon([broken], []);
  assert.equal(res.ok, false);
  assert.ok(res.errors.some((e) => e.includes("não foi fechado")));
});

test("rejeita mapeamento público apontando para canon_id privado", () => {
  const priv = makeEntry({
    fm: { id: "mag-segredo", category: "magia", visibility: "private", title: "Segredo Arcano" },
  });
  const badMap: RawGameMappingFile = {
    relPath: "games/rpg/mappings.json",
    raw: {
      game: "rpg",
      repository: "ricsclf/rpg-cronicas-da-arena",
      source_ref: "main",
      note: "Teste",
      entries: [
        {
          game_entity_id: "barreira-segredo",
          game_entity_name: "Segredo",
          entity_type: "lore",
          canon_id: "mag-segredo",
          visibility: "public",
          status: "provisorio",
        },
      ],
    },
  };
  const res = validateCanon([priv], [badMap]);
  assert.equal(res.ok, false);
  assert.ok(res.errors.some((e) => e.includes("mapeamento público")));
});
