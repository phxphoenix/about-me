import type { CodeLine, CodeTokenKind } from "@/contracts/code-token";
import type { KnowledgeLanguage } from "@/contracts/knowledge";
import { tokenizeCode } from "@/lib/code-tokenizer";
import { cn } from "@/lib/cn";
import { CopyButton } from "./copy-button";

const TOKEN_CLASS_MAP: Record<CodeTokenKind, string> = {
  plain: "tok-plain",
  keyword: "tok-keyword",
  command: "tok-command",
  string: "tok-string",
  number: "tok-number",
  flag: "tok-flag",
  operator: "tok-operator",
  identifier: "tok-identifier",
  comment: "tok-comment",
  punctuation: "tok-punctuation",
  pill: "tok-pill",
};

export interface CodeBlockProps {
  lines?: readonly CodeLine[];
  rawSnippet: string;
  language: KnowledgeLanguage;
  label?: string;
  showCopy?: boolean;
  className?: string;
}

export function CodeBlock({
  lines,
  rawSnippet,
  language,
  label,
  showCopy = true,
  className,
}: CodeBlockProps) {
  const renderedLines =
    lines && lines.length > 0 ? lines : tokenizeCode(rawSnippet, language);

  return (
    <div
      className={cn(
        "overflow-hidden rounded-md border border-code-border bg-code-bg text-code-text",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-code-border bg-code-toolbar px-3.5 py-2">
        <span className="font-mono text-xs font-semibold tracking-[0.06em] text-code-meta uppercase">
          {label ?? language}
        </span>
        {showCopy ? <CopyButton text={rawSnippet} /> : null}
      </div>
      <pre
        tabIndex={0}
        className="m-0 overflow-x-auto px-4 py-4 font-mono text-[0.9375rem] leading-[1.7] whitespace-pre"
      >
        <code>
          {renderedLines.map((line, lineIndex) => (
            <span key={lineIndex} className="block">
              {line.tokens.map((token, tokenIndex) => (
                <span key={tokenIndex} className={TOKEN_CLASS_MAP[token.kind]}>
                  {token.value}
                </span>
              ))}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
