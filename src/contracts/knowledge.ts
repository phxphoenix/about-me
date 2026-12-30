import { z } from "zod";
import { CodeLineSchema } from "./code-token";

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

export const KnowledgeSubTopicSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  label: z.string().min(1),
  description: z.string().min(1).optional(),
});
export type KnowledgeSubTopic = z.infer<typeof KnowledgeSubTopicSchema>;

export const KnowledgeEntrySchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  subTopicId: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  leadIn: z.string().min(1),
  language: KnowledgeLanguageSchema,
  lines: z.array(CodeLineSchema).min(1),
  rawSnippet: z.string().min(1),
  notes: z.array(z.string().min(1)).optional(),
  example: z
    .object({
      label: z.string().default("Example:"),
      lines: z.array(CodeLineSchema).min(1),
      rawSnippet: z.string().min(1),
    })
    .optional(),
  tags: z.array(z.string().min(1)).default([]),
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
    const validSubIds = new Set(topic.subTopics.map((s) => s.id));
    const seenIds = new Set<string>();
    for (const [idx, entry] of topic.entries.entries()) {
      if (!validSubIds.has(entry.subTopicId)) {
        ctx.addIssue({
          code: "custom",
          path: ["entries", idx, "subTopicId"],
          message: `Unknown subTopicId "${entry.subTopicId}" in topic "${topic.id}"`,
        });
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
