import type { CodeLine } from "@/contracts/code-token";
import type { KnowledgeEntry } from "@/contracts/knowledge";

function flattenLines(lines: readonly CodeLine[]): string {
  return lines
    .map((line) => line.tokens.map((token) => token.value).join(""))
    .join(" ");
}

/**
 * Case-insensitive live filter for Knowledge Base entries.
 * Searches lead-in text, formula/code lines (including inline pills),
 * raw snippet, bulleted notes, example code, and tags.
 */
export function filterKnowledgeEntries(
  entries: readonly KnowledgeEntry[],
  query: string
): KnowledgeEntry[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return [...entries];
  }

  return entries.filter((entry) => {
    const parts: string[] = [
      entry.leadIn,
      entry.rawSnippet,
      flattenLines(entry.lines),
      ...entry.tags,
    ];

    if (entry.notes && entry.notes.length > 0) {
      parts.push(...entry.notes);
    }

    if (entry.example) {
      parts.push(
        entry.example.label,
        entry.example.rawSnippet,
        flattenLines(entry.example.lines)
      );
    }

    return parts.join(" ").toLowerCase().includes(normalized);
  });
}
