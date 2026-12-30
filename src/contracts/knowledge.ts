import { z } from "zod";
import { CodeLineSchema } from "./code-token";

const KebabIdSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

export const KnowledgeTopicIdSchema = z.enum([
  "python",
  "terminal",
  "sql",
  "security",
]);
export type KnowledgeTopicId = z.infer<typeof KnowledgeTopicIdSchema>;

export const KnowledgeLanguageSchema = z.enum([
  "python",
  "bash",
  "sql",
  "http",
  "text",
]);
export type KnowledgeLanguage = z.infer<typeof KnowledgeLanguageSchema>;

export const KnowledgeTrackSchema = z.object({
  id: KebabIdSchema,
  label: z.string().min(1),
  description: z.string().min(1).optional(),
});
export type KnowledgeTrack = z.infer<typeof KnowledgeTrackSchema>;

export const KnowledgeSubTopicSchema = z
  .object({
    id: KebabIdSchema,
    label: z.string().min(1),
    description: z.string().min(1).optional(),
    tracks: z.array(KnowledgeTrackSchema).optional(),
  })
  .superRefine((subTopic, ctx) => {
    if (!subTopic.tracks) return;
    const seenTrackIds = new Set<string>();
    for (const [idx, track] of subTopic.tracks.entries()) {
      if (seenTrackIds.has(track.id)) {
        ctx.addIssue({
          code: "custom",
          path: ["tracks", idx, "id"],
          message: `Duplicate track id "${track.id}" in sub-topic "${subTopic.id}"`,
        });
      }
      seenTrackIds.add(track.id);
    }
  });
export type KnowledgeSubTopic = z.infer<typeof KnowledgeSubTopicSchema>;

export const KnowledgeParagraphBlockSchema = z.object({
  type: z.literal("paragraph"),
  text: z.string().min(1),
});

export const KnowledgeSubheadingBlockSchema = z.object({
  type: z.literal("subheading"),
  text: z.string().min(1),
});

export const KnowledgeListBlockSchema = z.object({
  type: z.literal("list"),
  items: z.array(z.string().min(1)).min(1),
});

export const KnowledgeTableBlockSchema = z
  .object({
    type: z.literal("table"),
    caption: z.string().min(1).optional(),
    headers: z.array(z.string().min(1)).min(1),
    rows: z.array(z.array(z.string())).min(1),
  })
  .superRefine((table, ctx) => {
    for (const [rowIndex, row] of table.rows.entries()) {
      if (row.length !== table.headers.length) {
        ctx.addIssue({
          code: "custom",
          path: ["rows", rowIndex],
          message: `Table row ${rowIndex} has ${row.length} cells, expected ${table.headers.length}`,
        });
      }
    }
  });

export const KnowledgeCodeBlockSchema = z.object({
  type: z.literal("code"),
  language: KnowledgeLanguageSchema.optional(),
  label: z.string().min(1).optional(),
  rawSnippet: z.string().min(1),
  lines: z.array(CodeLineSchema).min(1).optional(),
});

export const KnowledgeContentBlockSchema = z.discriminatedUnion("type", [
  KnowledgeParagraphBlockSchema,
  KnowledgeSubheadingBlockSchema,
  KnowledgeListBlockSchema,
  KnowledgeTableBlockSchema,
  KnowledgeCodeBlockSchema,
]);
export type KnowledgeContentBlock = z.infer<typeof KnowledgeContentBlockSchema>;

export const KnowledgeEntrySchema = z
  .object({
    id: KebabIdSchema,
    subTopicId: KebabIdSchema,
    trackId: KebabIdSchema.optional(),
    leadIn: z.string().min(1),
    language: KnowledgeLanguageSchema,
    lines: z.array(CodeLineSchema).min(1).optional(),
    rawSnippet: z.string().min(1).optional(),
    blocks: z.array(KnowledgeContentBlockSchema).min(1).optional(),
    notes: z.array(z.string().min(1)).optional(),
    example: z
      .object({
        label: z.string().default("Example:"),
        lines: z.array(CodeLineSchema).min(1),
        rawSnippet: z.string().min(1),
      })
      .optional(),
    tags: z.array(z.string().min(1)).default([]),
  })
  .superRefine((entry, ctx) => {
    const hasLegacyCode = Boolean(entry.lines?.length && entry.rawSnippet);
    const hasBlocks = Boolean(entry.blocks?.length);

    if (!hasLegacyCode && !hasBlocks) {
      ctx.addIssue({
        code: "custom",
        path: ["rawSnippet"],
        message: `Entry "${entry.id}" must provide either legacy lines+rawSnippet or non-empty blocks`,
      });
    }

    if (Boolean(entry.lines?.length) !== Boolean(entry.rawSnippet)) {
      ctx.addIssue({
        code: "custom",
        path: entry.rawSnippet ? ["lines"] : ["rawSnippet"],
        message: `Entry "${entry.id}" must provide both lines and rawSnippet together`,
      });
    }
  });
export type KnowledgeEntry = z.infer<typeof KnowledgeEntrySchema>;

export const KnowledgeTopicSchema = z
  .object({
    id: KnowledgeTopicIdSchema,
    label: z.enum(["Python", "Terminal", "SQL", "IT Security"]),
    summary: z.string().min(1),
    subTopics: z.array(KnowledgeSubTopicSchema).min(1),
    entries: z.array(KnowledgeEntrySchema),
  })
  .superRefine((topic, ctx) => {
    const subTopicMap = new Map(topic.subTopics.map((s) => [s.id, s]));
    const seenIds = new Set<string>();

    for (const [idx, entry] of topic.entries.entries()) {
      const subTopic = subTopicMap.get(entry.subTopicId);
      if (!subTopic) {
        ctx.addIssue({
          code: "custom",
          path: ["entries", idx, "subTopicId"],
          message: `Unknown subTopicId "${entry.subTopicId}" in topic "${topic.id}"`,
        });
      } else {
        const tracks = subTopic.tracks ?? [];
        if (tracks.length > 0) {
          const validTrackIds = new Set(tracks.map((t) => t.id));
          if (!entry.trackId || !validTrackIds.has(entry.trackId)) {
            ctx.addIssue({
              code: "custom",
              path: ["entries", idx, "trackId"],
              message: `Entry "${entry.id}" must specify a valid trackId for tracked sub-topic "${subTopic.id}"`,
            });
          }
        } else if (entry.trackId !== undefined) {
          ctx.addIssue({
            code: "custom",
            path: ["entries", idx, "trackId"],
            message: `Entry "${entry.id}" cannot set trackId on untracked sub-topic "${subTopic.id}"`,
          });
        }
      }

      if (seenIds.has(entry.id)) {
        ctx.addIssue({
          code: "custom",
          path: ["entries", idx, "id"],
          message: `Duplicate entry id "${entry.id}" in topic "${topic.id}"`,
        });
      }
      seenIds.add(entry.id);
    }
  });
export type KnowledgeTopic = z.infer<typeof KnowledgeTopicSchema>;
