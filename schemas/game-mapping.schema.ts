import { z } from "zod";
import { ID_REGEX, StatusEnum, VisibilityEnum } from "./entry.schema.js";

export const gameMappingItemSchema = z.object({
  game_entity_id: z.string().min(1),
  game_entity_name: z.string().min(1),
  entity_type: z.string().min(1),
  canon_id: z.string().regex(ID_REGEX),
  visibility: VisibilityEnum,
  status: StatusEnum,
  notes: z.string().min(1).optional(),
});

export const gameMappingFileSchema = z.object({
  game: z.enum(["card-game", "rpg"]),
  repository: z.string().min(1),
  source_ref: z.string().min(1),
  note: z.string().min(1),
  entries: z.array(gameMappingItemSchema).min(1),
});

export type GameMappingItem = z.infer<typeof gameMappingItemSchema>;
export type GameMappingFile = z.infer<typeof gameMappingFileSchema>;
