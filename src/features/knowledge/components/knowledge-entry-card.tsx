import type { ReactNode } from "react";
import type { KnowledgeEntry } from "@/contracts/knowledge";
import { CodeBlock } from "@/components/ui";

function renderInlineCodeText(text: string): ReactNode[] {
  const segments = text.split(/(`[^`]+`)/g);
  return segments.map((segment, index) => {
    if (segment.startsWith("`") && segment.endsWith("`") && segment.length > 2) {
      return (
        <code
          key={index}
          className="mx-0.5 inline-block rounded-sm border border-border-subtle bg-surface-muted px-1.5 py-0.5 font-mono text-[0.875em] font-semibold text-primary"
        >
          {segment.slice(1, -1)}
        </code>
      );
    }
    return segment;
  });
}

export interface KnowledgeEntryCardProps {
  entry: KnowledgeEntry;
}

export function KnowledgeEntryCard({ entry }: KnowledgeEntryCardProps) {
  return (
    <article className="py-7" aria-label={entry.leadIn}>
      <h2 className="m-0 mb-3.5 font-sans text-[1.0625rem] leading-[1.5] font-bold text-ink">
        {entry.leadIn}
      </h2>

      {entry.rawSnippet ? (
        <CodeBlock
          lines={entry.lines}
          rawSnippet={entry.rawSnippet}
          language={entry.language}
        />
      ) : null}

      {entry.notes && entry.notes.length > 0 ? (
        <ul className="mt-4 mb-0 list-disc space-y-1.5 pl-5 text-[0.9375rem] leading-relaxed text-ink-muted">
          {entry.notes.map((note, idx) => (
            <li key={idx}>{renderInlineCodeText(note)}</li>
          ))}
        </ul>
      ) : null}

      {entry.example ? (
        <div className="mt-4 rounded-sm border-l-[3px] border-l-primary bg-surface-muted p-4">
          <p className="m-0 mb-2 text-[0.8125rem] font-bold text-ink">
            {entry.example.label}
          </p>
          <CodeBlock
            lines={entry.example.lines}
            rawSnippet={entry.example.rawSnippet}
            language={entry.language}
            label="Output / Usage"
            showCopy={false}
          />
        </div>
      ) : null}
    </article>
  );
}
