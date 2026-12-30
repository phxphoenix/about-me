import {
  KnowledgeTopicSchema,
  type KnowledgeTopic,
} from "@/contracts/knowledge";

export const itSecurityTopic: KnowledgeTopic = KnowledgeTopicSchema.parse({
  id: "security",
  label: "IT Security",
  summary:
    "Practical verification checks for HTTP security headers, file integrity, and least-privilege permissions.",
  subTopics: [
    {
      id: "web-and-headers",
      label: "Web & Headers",
      description: "Inspect response headers and browser hardening policies.",
    },
    {
      id: "access-control",
      label: "Access Control",
      description: "Least-privilege file permissions and artifact verification.",
    },
  ],
  entries: [
    {
      id: "sec-curl-headers",
      subTopicId: "web-and-headers",
      leadIn: "Inspect HTTP response security headers without downloading the page body.",
      language: "http",
      lines: [
        {
          tokens: [
            { kind: "command", value: "curl" },
            { kind: "plain", value: " " },
            { kind: "flag", value: "-sI" },
            { kind: "plain", value: " " },
            { kind: "string", value: "https://example.com" },
            { kind: "plain", value: " " },
            { kind: "pill", value: "|" },
            { kind: "plain", value: " " },
            { kind: "command", value: "grep" },
            { kind: "plain", value: " " },
            { kind: "flag", value: "-iE" },
            { kind: "plain", value: " " },
            { kind: "string", value: "\"content-security|x-frame|nosniff\"" },
          ],
        },
      ],
      rawSnippet:
        "curl -sI https://example.com | grep -iE \"content-security|x-frame|nosniff\"",
      notes: [
        "`-I` sends a HEAD request for headers only; `-s` hides the progress meter.",
        "Confirm `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, and `X-Frame-Options: DENY`.",
      ],
      example: {
        label: "Example:",
        lines: [
          {
            tokens: [
              { kind: "identifier", value: "x-content-type-options" },
              { kind: "punctuation", value: ": " },
              { kind: "plain", value: "nosniff" },
            ],
          },
          {
            tokens: [
              { kind: "identifier", value: "x-frame-options" },
              { kind: "punctuation", value: ": " },
              { kind: "plain", value: "DENY" },
            ],
          },
        ],
        rawSnippet: "x-content-type-options: nosniff\nx-frame-options: DENY",
      },
      tags: ["curl", "headers", "csp", "x-frame", "nosniff", "http"],
    },
    {
      id: "sec-chmod-least-privilege",
      subTopicId: "access-control",
      leadIn: "Restrict private key files to owner read/write permissions only.",
      language: "bash",
      lines: [
        {
          tokens: [
            { kind: "command", value: "chmod" },
            { kind: "plain", value: " " },
            { kind: "number", value: "600" },
            { kind: "plain", value: " " },
            { kind: "identifier", value: "~/.ssh/id_ed25519" },
            { kind: "plain", value: "  " },
            { kind: "comment", value: "# owner read/write only" },
          ],
        },
      ],
      rawSnippet: "chmod 600 ~/.ssh/id_ed25519  # owner read/write only",
      notes: [
        "`600` grants read/write (`rw-------`) strictly to the file owner and removes group/other access.",
        "Pair with `sha256sum` when verifying downloaded binaries or release archives before execution.",
      ],
      example: {
        label: "Example:",
        lines: [
          {
            tokens: [
              { kind: "command", value: "stat" },
              { kind: "plain", value: " " },
              { kind: "flag", value: "-c" },
              { kind: "plain", value: " " },
              { kind: "string", value: "\"%a %n\"" },
              { kind: "plain", value: " " },
              { kind: "identifier", value: "~/.ssh/id_ed25519" },
              { kind: "plain", value: "  " },
              { kind: "comment", value: "# -> 600 /home/user/.ssh/id_ed25519" },
            ],
          },
        ],
        rawSnippet:
          "stat -c \"%a %n\" ~/.ssh/id_ed25519  # -> 600 /home/user/.ssh/id_ed25519",
      },
      tags: ["chmod", "permissions", "least-privilege", "ssh", "access-control"],
    },
  ],
});
