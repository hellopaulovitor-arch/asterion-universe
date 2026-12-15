import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  entryFrontmatterSchema,
  type EntryFrontmatter,
} from "../../schemas/entry.schema.js";
import {
  gameMappingFileSchema,
  type GameMappingFile,
} from "../../schemas/game-mapping.schema.js";

export const PRIVATE_START_TAG = "<!-- PRIVATE:START -->";
export const PRIVATE_END_TAG = "<!-- PRIVATE:END -->";

export interface RawLoreFile {
  relPath: string;
  dirCategory: string;
  fileStem: string;
  rawFrontmatter: Record<string, unknown>;
  body: string;
}

export interface ParsedLoreEntry {
  relPath: string;
  frontmatter: EntryFrontmatter;
  body: string;
}

export interface RawGameMappingFile {
  relPath: string;
  raw: unknown;
}

export interface ParsedGameMapping {
  relPath: string;
  data: GameMappingFile;
}

export interface ValidationResult {
  ok: boolean;
  errors: string[];
  parsedEntries: ParsedLoreEntry[];
  parsedMappings: ParsedGameMapping[];
}

export interface PublicExportEntry extends EntryFrontmatter {
  body: string;
}

export interface CanonExportBundle {
  publicCanon: {
    schema_version: string;
    visibility: "public";
    count: number;
    entries: PublicExportEntry[];
  };
  publicGamesIndex: {
    schema_version: string;
    visibility: "public";
    games: GameMappingFile[];
  };
  privateCanon: {
    schema_version: string;
    visibility: "private";
    count: number;
    entries: Array<EntryFrontmatter & { body: string }>;
  };
  privateGamesIndex: {
    schema_version: string;
    visibility: "private";
    games: GameMappingFile[];
  };
}

/** Valida que todas as tags de bloco privado estão devidamente fechadas e aninhadas sem sobreposição. */
export function validatePrivateMarkers(markdown: string): string | null {
  let cursor = 0;
  let insidePrivate = false;

  while (cursor < markdown.length) {
    const nextStart = markdown.indexOf(PRIVATE_START_TAG, cursor);
    const nextEnd = markdown.indexOf(PRIVATE_END_TAG, cursor);

    if (nextStart === -1 && nextEnd === -1) {
      break;
    }

    if (nextEnd !== -1 && (nextStart === -1 || nextEnd < nextStart)) {
      if (!insidePrivate) {
        return `Marcador "${PRIVATE_END_TAG}" encontrado sem "${PRIVATE_START_TAG}" correspondente.`;
      }
      insidePrivate = false;
      cursor = nextEnd + PRIVATE_END_TAG.length;
    } else {
      if (insidePrivate) {
        return `Marcador "${PRIVATE_START_TAG}" aninhado antes de fechar o bloco anterior.`;
      }
      insidePrivate = true;
      cursor = nextStart + PRIVATE_START_TAG.length;
    }
  }

  if (insidePrivate) {
    return `Marcador "${PRIVATE_START_TAG}" não foi fechado com "${PRIVATE_END_TAG}".`;
  }
  return null;
}

/** Remove blocos privados delimitados por <!-- PRIVATE:START --> ... <!-- PRIVATE:END -->. */
export function stripPrivateBlocks(markdown: string): string {
  const err = validatePrivateMarkers(markdown);
  if (err) {
    throw new Error(err);
  }
  const stripped = markdown.replace(
    /<!-- PRIVATE:START -->[\s\S]*?<!-- PRIVATE:END -->\n?/g,
    ""
  );
  return stripped.replace(/\n{3,}/g, "\n\n").trim();
}

export function loadLoreEntries(rootDir: string): RawLoreFile[] {
  const loreDir = path.join(rootDir, "lore");
  if (!fs.existsSync(loreDir)) {
    return [];
  }

  const dirs = fs
    .readdirSync(loreDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  const out: RawLoreFile[] = [];
  for (const dirCategory of dirs) {
    const catPath = path.join(loreDir, dirCategory);
    const files = fs
      .readdirSync(catPath, { withFileTypes: true })
      .filter((f) => f.isFile() && f.name.endsWith(".md"))
      .map((f) => f.name)
      .sort();

    for (const fileName of files) {
      const fullPath = path.join(catPath, fileName);
      const relPath = path.relative(rootDir, fullPath).replace(/\\/g, "/");
      const rawText = fs.readFileSync(fullPath, "utf-8");
      const parsed = matter(rawText);
      out.push({
        relPath,
        dirCategory,
        fileStem: fileName.slice(0, -3),
        rawFrontmatter: parsed.data as Record<string, unknown>,
        body: parsed.content.trim(),
      });
    }
  }
  return out;
}

export function loadGameMappings(rootDir: string): RawGameMappingFile[] {
  const gamesDir = path.join(rootDir, "games");
  if (!fs.existsSync(gamesDir)) {
    return [];
  }

  const dirs = fs
    .readdirSync(gamesDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  const out: RawGameMappingFile[] = [];
  for (const gameDir of dirs) {
    const mapPath = path.join(gamesDir, gameDir, "mappings.json");
    if (!fs.existsSync(mapPath)) {
      continue;
    }
    const relPath = path.relative(rootDir, mapPath).replace(/\\/g, "/");
    const raw = JSON.parse(fs.readFileSync(mapPath, "utf-8")) as unknown;
    out.push({ relPath, raw });
  }
  return out;
}

export function validateCanon(
  rawEntries: RawLoreFile[],
  rawMappings: RawGameMappingFile[]
): ValidationResult {
  const errors: string[] = [];
  const parsedEntries: ParsedLoreEntry[] = [];
  const parsedMappings: ParsedGameMapping[] = [];

  const byId = new Map<string, ParsedLoreEntry>();
  const seenTitles = new Map<string, string>();

  for (const rawEntry of rawEntries) {
    const result = entryFrontmatterSchema.safeParse(rawEntry.rawFrontmatter);
    if (!result.success) {
      for (const issue of result.error.issues) {
        errors.push(
          `[${rawEntry.relPath}] Frontmatter (${issue.path.join(".") || "root"}): ${issue.message}`
        );
      }
      continue;
    }

    const fm = result.data;

    if (rawEntry.dirCategory !== fm.category) {
      errors.push(
        `[${rawEntry.relPath}] Pasta "${rawEntry.dirCategory}" diverge de category "${fm.category}".`
      );
    }

    if (rawEntry.fileStem !== fm.id) {
      errors.push(
        `[${rawEntry.relPath}] Nome do arquivo "${rawEntry.fileStem}.md" deve coincidir com id "${fm.id}".`
      );
    }

    if (byId.has(fm.id)) {
      errors.push(
        `[${rawEntry.relPath}] ID duplicado "${fm.id}" (já definido em ${byId.get(fm.id)!.relPath}).`
      );
    }

    const normTitle = fm.title.trim().toLowerCase();
    if (seenTitles.has(normTitle)) {
      errors.push(
        `[${rawEntry.relPath}] Título duplicado "${fm.title}" (já definido em ${seenTitles.get(normTitle)}).`
      );
    } else {
      seenTitles.set(normTitle, rawEntry.relPath);
    }

    const markerErr = validatePrivateMarkers(rawEntry.body);
    if (markerErr) {
      errors.push(`[${rawEntry.relPath}] ${markerErr}`);
    }

    const parsed: ParsedLoreEntry = {
      relPath: rawEntry.relPath,
      frontmatter: fm,
      body: rawEntry.body,
    };
    if (!byId.has(fm.id)) {
      byId.set(fm.id, parsed);
    }
    parsedEntries.push(parsed);
  }

  for (const entry of parsedEntries) {
    const fm = entry.frontmatter;

    for (const relId of fm.related_ids) {
      const target = byId.get(relId);
      if (!target) {
        errors.push(`[${entry.relPath}] related_ids referencia ID inexistente "${relId}".`);
      } else if (fm.visibility === "public" && target.frontmatter.visibility === "private") {
        errors.push(
          `[${entry.relPath}] Vazamento proibido: verbete público "${fm.id}" referencia verbete privado "${relId}" em related_ids.`
        );
      }
    }

    for (const p of fm.perspectives) {
      if (p.source_id) {
        const target = byId.get(p.source_id);
        if (!target) {
          errors.push(
            `[${entry.relPath}] Perspectiva de "${p.holder}" referencia source_id inexistente "${p.source_id}".`
          );
        } else if (
          p.visibility === "public" &&
          fm.visibility === "public" &&
          target.frontmatter.visibility === "private"
        ) {
          errors.push(
            `[${entry.relPath}] Vazamento proibido: perspectiva pública de "${p.holder}" aponta para verbete privado "${p.source_id}".`
          );
        }
      }
    }
  }

  for (const rawMap of rawMappings) {
    const res = gameMappingFileSchema.safeParse(rawMap.raw);
    if (!res.success) {
      for (const issue of res.error.issues) {
        errors.push(
          `[${rawMap.relPath}] Mapping (${issue.path.join(".") || "root"}): ${issue.message}`
        );
      }
      continue;
    }

    for (const item of res.data.entries) {
      const target = byId.get(item.canon_id);
      if (!target) {
        errors.push(
          `[${rawMap.relPath}] Entidade "${item.game_entity_id}" aponta para canon_id inexistente "${item.canon_id}".`
        );
      } else if (item.visibility === "public" && target.frontmatter.visibility === "private") {
        errors.push(
          `[${rawMap.relPath}] Vazamento proibido: mapeamento público "${item.game_entity_id}" aponta para verbete privado "${item.canon_id}".`
        );
      }
    }

    parsedMappings.push({ relPath: rawMap.relPath, data: res.data });
  }

  return {
    ok: errors.length === 0,
    errors,
    parsedEntries,
    parsedMappings,
  };
}

export function buildExports(
  parsedEntries: ParsedLoreEntry[],
  parsedMappings: ParsedGameMapping[]
): CanonExportBundle {
  const publicEntries: PublicExportEntry[] = parsedEntries
    .filter((e) => e.frontmatter.visibility === "public")
    .map((e) => ({
      ...e.frontmatter,
      perspectives: e.frontmatter.perspectives.filter((p) => p.visibility === "public"),
      body: stripPrivateBlocks(e.body),
    }));

  const privateEntries = parsedEntries.map((e) => ({
    ...e.frontmatter,
    body: e.body,
  }));

  const publicGames: GameMappingFile[] = parsedMappings.map((m) => ({
    ...m.data,
    entries: m.data.entries.filter((item) => item.visibility === "public"),
  }));

  const privateGames: GameMappingFile[] = parsedMappings.map((m) => m.data);

  return {
    publicCanon: {
      schema_version: "0.1.0",
      visibility: "public",
      count: publicEntries.length,
      entries: publicEntries,
    },
    publicGamesIndex: {
      schema_version: "0.1.0",
      visibility: "public",
      games: publicGames,
    },
    privateCanon: {
      schema_version: "0.1.0",
      visibility: "private",
      count: privateEntries.length,
      entries: privateEntries,
    },
    privateGamesIndex: {
      schema_version: "0.1.0",
      visibility: "private",
      games: privateGames,
    },
  };
}

export const PRIVATE_SPOILER_PHRASES = [
  "sacrifício oculto",
  "crianças com afinidade mágica",
  "crianças utilizadas na manutenção das barreiras",
  "extrai a energia vital delas",
  "mal ancestral maior",
  "morre pelas mãos do mentor",
  "morre pelas mãos dele",
  "destruição consciente do vilarejo",
  "destrói conscientemente o vilarejo",
];

export function assertNoPrivateLeak(
  bundle: CanonExportBundle,
  parsedEntries: ParsedLoreEntry[]
): void {
  const publicSerialized = JSON.stringify({
    canon: bundle.publicCanon,
    games: bundle.publicGamesIndex,
  });
  const publicLower = publicSerialized.toLowerCase();

  if (
    publicSerialized.includes(PRIVATE_START_TAG) ||
    publicSerialized.includes(PRIVATE_END_TAG)
  ) {
    throw new Error("Vazamento detectado no export público: marcadores PRIVATE permaneceram.");
  }

  for (const phrase of PRIVATE_SPOILER_PHRASES) {
    if (publicLower.includes(phrase.toLowerCase())) {
      throw new Error(
        `Vazamento detectado no export público: expressão confidencial "${phrase}" apareceu na saída pública.`
      );
    }
  }

  for (const entry of parsedEntries) {
    if (entry.frontmatter.visibility !== "private") continue;
    if (publicSerialized.includes(entry.frontmatter.id)) {
      throw new Error(
        `Vazamento detectado no export público: ID privado "${entry.frontmatter.id}" apareceu na saída pública.`
      );
    }
    if (publicSerialized.includes(entry.frontmatter.title)) {
      throw new Error(
        `Vazamento detectado no export público: título privado "${entry.frontmatter.title}" apareceu na saída pública.`
      );
    }
  }
}
