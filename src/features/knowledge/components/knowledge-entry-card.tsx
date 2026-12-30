import type { ReactNode } from "react";
import type { KnowledgeContentBlock, KnowledgeEntry } from "@/contracts/knowledge";
import { CodeBlock } from "@/components/ui";

function stripInlineMarkers(text: string): string {
  return text.replace(/`|\*\*/g, "");
}

function renderInlineRichText(text: string): ReactNode[] {
  const segments = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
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

    if (
      segment.startsWith("**") &&
      segment.endsWith("**") &&
      segment.length > 4
    ) {
      return (
        <strong key={index} className="font-semibold text-ink">
          {segment.slice(2, -2)}
        </strong>
      );
    }

    return segment;
  });
}

function renderContentBlock(
  block: KnowledgeContentBlock,
  index: number,
  defaultLanguage: KnowledgeEntry["language"]
): ReactNode {
  switch (block.type) {
    case "paragraph":
      return (
        <p
          key={index}
          className="m-0 text-[0.9375rem] leading-relaxed text-ink-muted"
        >
          {renderInlineRichText(block.text)}
        </p>
      );

    case "subheading":
      return (
        <h3
          key={index}
          className="m-0 pt-1 font-sans text-[0.9375rem] leading-[1.4] font-bold text-ink"
        >
          {renderInlineRichText(block.text)}
        </h3>
      );

    case "list":
      return (
        <ul
          key={index}
          className="m-0 list-disc space-y-1.5 pl-5 text-[0.9375rem] leading-relaxed text-ink-muted"
        >
          {block.items.map((item, itemIdx) => (
            <li key={itemIdx}>{renderInlineRichText(item)}</li>
          ))}
        </ul>
      );

    case "table":
      return (
        <div
          key={index}
          className="w-full overflow-x-auto rounded-md border border-border-subtle bg-surface"
          role="region"
          tabIndex={0}
          aria-label={
            block.caption ? stripInlineMarkers(block.caption) : "Reference table"
          }
        >
          <table className="w-full border-collapse text-left font-sans text-sm tabular-nums">
            {block.caption ? (
              <caption className="border-b border-border-subtle bg-surface-muted px-3.5 py-2 text-left text-xs font-semibold tracking-[0.04em] text-ink uppercase">
                {renderInlineRichText(block.caption)}
              </caption>
            ) : null}
            <thead>
              <tr className="border-b border-border-subtle bg-surface-muted">
                {block.headers.map((header, headerIdx) => (
                  <th
                    key={headerIdx}
                    scope="col"
                    className="px-3.5 py-2.5 font-semibold whitespace-nowrap text-ink"
                  >
                    {renderInlineRichText(header)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIdx) => (
                <tr
                  key={rowIdx}
                  className="border-b border-border-subtle last:border-b-0"
                >
                  {row.map((cell, cellIdx) => (
                    <td
                      key={cellIdx}
                      className="px-3.5 py-2.5 align-top text-ink-muted"
                    >
                      {renderInlineRichText(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "code":
      return (
        <CodeBlock
          key={index}
          lines={block.lines}
          rawSnippet={block.rawSnippet}
          language={block.language ?? defaultLanguage}
          label={block.label}
          showCopy
        />
      );
  }
}

export interface KnowledgeEntryCardProps {
  entry: KnowledgeEntry;
}

export function KnowledgeEntryCard({ entry }: KnowledgeEntryCardProps) {
  return (
    <article className="py-7" aria-label={stripInlineMarkers(entry.leadIn)}>
      <h2 className="m-0 mb-3.5 font-sans text-[1.0625rem] leading-[1.5] font-bold text-ink">
        {renderInlineRichText(entry.leadIn)}
      </h2>

      {entry.rawSnippet ? (
        <CodeBlock
          lines={entry.lines}
          rawSnippet={entry.rawSnippet}
          language={entry.language}
          showCopy
        />
      ) : null}

      {entry.blocks && entry.blocks.length > 0 ? (
        <div className={entry.rawSnippet ? "mt-4 space-y-4" : "space-y-4"}>
          {entry.blocks.map((block, idx) =>
            renderContentBlock(block, idx, entry.language)
          )}
        </div>
      ) : null}

      {entry.notes && entry.notes.length > 0 ? (
        <ul className="mt-4 mb-0 list-disc space-y-1.5 pl-5 text-[0.9375rem] leading-relaxed text-ink-muted">
          {entry.notes.map((note, idx) => (
            <li key={idx}>{renderInlineRichText(note)}</li>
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
            showCopy
          />
        </div>
      ) : null}
    </article>
  );
}
