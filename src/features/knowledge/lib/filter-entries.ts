import type { CodeLine } from "@/contracts/code-token";
import type { KnowledgeEntry } from "@/contracts/knowledge";

function flattenLines(lines: readonly CodeLine[]): string {
  return lines
    .map((line) => line.tokens.map((token) => token.value).join(""))
    .join(" ");
}

/**
 * Case-insensitive live filter for Knowledge Base entries.
 * Searches lead-in text, legacy formula/code lines & raw snippet,
 * structured rich blocks (paragraph, subheading, list, table, code),
 * bulleted notes, example code, and tags.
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
      entry.rawSnippet ?? "",
      entry.lines ? flattenLines(entry.lines) : "",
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

    if (entry.blocks && entry.blocks.length > 0) {
      for (const block of entry.blocks) {
        switch (block.type) {
          case "paragraph":
          case "subheading":
            parts.push(block.text);
            break;
          case "list":
            parts.push(...block.items);
            break;
          case "table":
            if (block.caption) {
              parts.push(block.caption);
            }
            parts.push(...block.headers, ...block.rows.flat());
            break;
          case "code":
            if (block.label) {
              parts.push(block.label);
            }
            parts.push(block.rawSnippet);
            if (block.lines) {
              parts.push(flattenLines(block.lines));
            }
            break;
        }
      }
    }

    return parts.join(" ").toLowerCase().includes(normalized);
  });
}
