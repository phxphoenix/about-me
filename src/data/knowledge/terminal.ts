import {
  KnowledgeTopicSchema,
  type KnowledgeTopic,
} from "@/contracts/knowledge";

export const terminalTopic: KnowledgeTopic = KnowledgeTopicSchema.parse({
  id: "terminal",
  label: "Terminal",
  summary:
    "Fast shell commands for searching project trees, inspecting files, and reading Git history.",
  subTopics: [
    {
      id: "navigation-and-files",
      label: "Navigation & Files",
      description: "Search directories and count or filter file output.",
    },
    {
      id: "git-and-diagnostics",
      label: "Git & Diagnostics",
      description: "Compact commit history and working-tree checks.",
    },
  ],
  entries: [
    {
      id: "term-grep-recursive",
      subTopicId: "navigation-and-files",
      leadIn: "Search text recursively with line numbers while skipping dependencies.",
      language: "bash",
      lines: [
        {
          tokens: [
            { kind: "command", value: "grep" },
            { kind: "plain", value: " " },
            { kind: "flag", value: "-rn" },
            { kind: "plain", value: " " },
            { kind: "string", value: "\"TODO\"" },
            { kind: "plain", value: " " },
            { kind: "identifier", value: "src/" },
            { kind: "plain", value: " " },
            { kind: "flag", value: "--exclude-dir=node_modules" },
          ],
        },
      ],
      rawSnippet: "grep -rn \"TODO\" src/ --exclude-dir=node_modules",
      notes: [
        "`-r` searches subdirectories and `-n` prints the matching line number.",
        "Pipe output into `| wc -l` when you only need a quick count of matches.",
      ],
      example: {
        label: "Example:",
        lines: [
          {
            tokens: [
              { kind: "command", value: "grep" },
              { kind: "plain", value: " " },
              { kind: "flag", value: "-rn" },
              { kind: "plain", value: " " },
              { kind: "string", value: "\"Content-Security-Policy\"" },
              { kind: "plain", value: " " },
              { kind: "identifier", value: "next.config.ts" },
              { kind: "plain", value: " " },
              { kind: "pill", value: "|" },
              { kind: "plain", value: " " },
              { kind: "command", value: "wc" },
              { kind: "plain", value: " " },
              { kind: "flag", value: "-l" },
            ],
          },
        ],
        rawSnippet:
          "grep -rn \"Content-Security-Policy\" next.config.ts | wc -l",
      },
      tags: ["grep", "search", "recursive", "files", "pipe", "wc"],
    },
    {
      id: "term-git-log-compact",
      subTopicId: "git-and-diagnostics",
      leadIn: "Inspect recent commits as a compact one-line summary.",
      language: "bash",
      lines: [
        {
          tokens: [
            { kind: "command", value: "git" },
            { kind: "plain", value: " " },
            { kind: "identifier", value: "log" },
            { kind: "plain", value: " " },
            { kind: "flag", value: "--oneline" },
            { kind: "plain", value: " " },
            { kind: "flag", value: "-n" },
            { kind: "plain", value: " " },
            { kind: "number", value: "10" },
            { kind: "plain", value: "  " },
            { kind: "comment", value: "# latest 10 commits" },
          ],
        },
      ],
      rawSnippet: "git log --oneline -n 10  # latest 10 commits",
      notes: [
        "Add `--stat` to see which files changed in each commit without opening full diffs.",
        "Use `git status --short` alongside `git log` to verify a clean working tree.",
      ],
      example: {
        label: "Example:",
        lines: [
          {
            tokens: [
              { kind: "command", value: "git" },
              { kind: "plain", value: " " },
              { kind: "identifier", value: "log" },
              { kind: "plain", value: " " },
              { kind: "flag", value: "--oneline" },
              { kind: "plain", value: " " },
              { kind: "flag", value: "--stat" },
              { kind: "plain", value: " " },
              { kind: "flag", value: "-n" },
              { kind: "plain", value: " " },
              { kind: "number", value: "3" },
            ],
          },
        ],
        rawSnippet: "git log --oneline --stat -n 3",
      },
      tags: ["git", "log", "oneline", "history", "diagnostics"],
    },
  ],
});
