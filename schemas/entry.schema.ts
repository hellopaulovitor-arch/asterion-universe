import { z } from "zod";

export const StatusEnum = z.enum(["canonico", "provisorio", "descontinuado"]);
export const VisibilityEnum = z.enum(["public", "private"]);
export const NatureEnum = z.enum(["fact", "perspective", "hypothesis"]);
export const EditorialTierEnum = z.enum([
  "nucleo-ativo",
  "horizonte-expansao",
  "em-revisao",
  "descontinuado",
]);
export const CategoryEnum = z.enum([
  "cronologia",
  "civilizacoes",
  "personagens",
  "organizacoes",
  "geografia",
  "magia",
  "religioes",
  "criaturas",
  "filosofias",
]);

export type CanonStatus = z.infer<typeof StatusEnum>;
export type CanonVisibility = z.infer<typeof VisibilityEnum>;
export type CanonNature = z.infer<typeof NatureEnum>;
export type EditorialTier = z.infer<typeof EditorialTierEnum>;
export type CanonCategory = z.infer<typeof CategoryEnum>;

export const CATEGORY_PREFIX: Record<CanonCategory, string> = {
  cronologia: "evt",
  civilizacoes: "civ",
  personagens: "char",
  organizacoes: "org",
  geografia: "loc",
  magia: "mag",
  religioes: "rel",
  criaturas: "cre",
  filosofias: "fil",
};

export const ID_REGEX = /^(evt|civ|char|org|loc|mag|rel|cre|fil)-[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const perspectiveSchema = z.object({
  holder: z.string().min(1),
  source_id: z.string().regex(ID_REGEX).optional(),
  status: StatusEnum,
  visibility: VisibilityEnum,
  claim: z.string().min(1),
});

export const taxonomySchema = z.object({
  species: z.array(z.string().min(1)).optional(),
  polities: z.array(z.string().min(1)).optional(),
  cultures: z.array(z.string().min(1)).optional(),
  religions: z.array(z.string().min(1)).optional(),
  ideologies: z.array(z.string().min(1)).optional(),
});

export const gameRefSchema = z.object({
  game: z.enum(["card-game", "rpg"]),
  ref_id: z.string().min(1),
  role: z.string().min(1),
  note: z.string().min(1).optional(),
});

export const entryFrontmatterSchema = z
  .object({
    id: z.string().regex(ID_REGEX, "id deve seguir o padrão <prefixo>-kebab-case"),
    title: z.string().min(1),
    category: CategoryEnum,
    status: StatusEnum,
    visibility: VisibilityEnum,
    nature: NatureEnum,
    editorial_tier: EditorialTierEnum.optional(),
    summary: z.string().min(10),
    era: z.string().min(1).optional(),
    year_start: z.number().int().optional(),
    year_end: z.number().int().optional(),
    birth_year: z.number().int().optional(),
    death_year: z.number().int().optional(),
    taxonomy: taxonomySchema.optional(),
    tags: z.array(z.string().min(1)).default([]),
    related_ids: z.array(z.string().regex(ID_REGEX)).default([]),
    perspectives: z.array(perspectiveSchema).default([]),
    game_refs: z.array(gameRefSchema).default([]),
    sources: z.array(z.string().min(1)).min(1),
    open_questions: z.array(z.string().min(1)).default([]),
    updated_at: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "updated_at deve usar formato YYYY-MM-DD"),
  })
  .superRefine((data, ctx) => {
    const expectedPrefix = CATEGORY_PREFIX[data.category];
    if (!data.id.startsWith(`${expectedPrefix}-`)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["id"],
        message: `Categoria "${data.category}" exige id iniciado por "${expectedPrefix}-" (recebido "${data.id}").`,
      });
    }
    if (
      typeof data.year_start === "number" &&
      typeof data.year_end === "number" &&
      data.year_start > data.year_end
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["year_end"],
        message: `Intervalo temporal inválido: year_start (${data.year_start}) > year_end (${data.year_end}).`,
      });
    }
    if (
      typeof data.birth_year === "number" &&
      typeof data.death_year === "number" &&
      data.birth_year > data.death_year
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["death_year"],
        message: `Intervalo de vida inválido: birth_year (${data.birth_year}) > death_year (${data.death_year}).`,
      });
    }
  });

export type EntryFrontmatter = z.infer<typeof entryFrontmatterSchema>;
export type PerspectiveEntry = z.infer<typeof perspectiveSchema>;
