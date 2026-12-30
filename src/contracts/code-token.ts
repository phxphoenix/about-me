import { z } from "zod";

export const CodeTokenKindSchema = z.enum([
  "plain",
  "keyword",
  "string",
  "number",
  "operator",
  "flag",
  "comment",
  "identifier",
  "command",
  "punctuation",
  "pill",
]);
export type CodeTokenKind = z.infer<typeof CodeTokenKindSchema>;

export const CodeTokenSchema = z.object({
  kind: CodeTokenKindSchema,
  value: z.string(),
});
export type CodeToken = z.infer<typeof CodeTokenSchema>;

export const CodeLineSchema = z.object({
  tokens: z.array(CodeTokenSchema).min(1),
});
export type CodeLine = z.infer<typeof CodeLineSchema>;
