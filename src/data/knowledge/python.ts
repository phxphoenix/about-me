import {
  KnowledgeTopicSchema,
  type KnowledgeTopic,
} from "@/contracts/knowledge";

export const pythonTopic: KnowledgeTopic = KnowledgeTopicSchema.parse({
  id: "python",
  label: "Python",
  summary:
    "Everyday Python patterns for inspecting lists, checking membership, and working cleanly with data.",
  subTopics: [
    {
      id: "fundamentals",
      label: "Fundamentals",
      description: "Core collection operations and everyday syntax.",
    },
    {
      id: "logic-and-flow",
      label: "Logic & Flow",
      description: "Membership checks, guards, and readable branching.",
    },
  ],
  entries: [
    {
      id: "py-list-concat-repeat",
      subTopicId: "fundamentals",
      leadIn: "Combine two lists or repeat elements using list operators.",
      language: "python",
      lines: [
        {
          tokens: [
            { kind: "identifier", value: "combined" },
            { kind: "plain", value: " " },
            { kind: "pill", value: "=" },
            { kind: "plain", value: " " },
            { kind: "identifier", value: "list1" },
            { kind: "plain", value: " " },
            { kind: "pill", value: "+" },
            { kind: "plain", value: " " },
            { kind: "identifier", value: "list2" },
            { kind: "plain", value: "  " },
            { kind: "comment", value: "# returns a new merged list" },
          ],
        },
        {
          tokens: [
            { kind: "identifier", value: "repeated" },
            { kind: "plain", value: " " },
            { kind: "pill", value: "=" },
            { kind: "plain", value: " " },
            { kind: "identifier", value: "list1" },
            { kind: "plain", value: " " },
            { kind: "pill", value: "*" },
            { kind: "plain", value: " " },
            { kind: "number", value: "3" },
            { kind: "plain", value: "      " },
            { kind: "comment", value: "# repeats elements 3 times" },
          ],
        },
      ],
      rawSnippet:
        "combined = list1 + list2  # returns a new merged list\nrepeated = list1 * 3      # repeats elements 3 times",
      notes: [
        "Use `+` to concatenate two lists without mutating either original list.",
        "Use `*` to repeat a list a fixed number of times (avoid with nested mutable lists).",
      ],
      example: {
        label: "Example:",
        lines: [
          {
            tokens: [
              { kind: "punctuation", value: "[" },
              { kind: "number", value: "1" },
              { kind: "punctuation", value: ", " },
              { kind: "number", value: "2" },
              { kind: "punctuation", value: "] " },
              { kind: "pill", value: "+" },
              { kind: "plain", value: " " },
              { kind: "punctuation", value: "[" },
              { kind: "number", value: "3" },
              { kind: "punctuation", value: "]  " },
              { kind: "comment", value: "# -> [1, 2, 3]" },
            ],
          },
          {
            tokens: [
              { kind: "punctuation", value: "[" },
              { kind: "string", value: "\"ok\"" },
              { kind: "punctuation", value: "] " },
              { kind: "pill", value: "*" },
              { kind: "plain", value: " " },
              { kind: "number", value: "2" },
              { kind: "plain", value: "    " },
              { kind: "comment", value: "# -> ['ok', 'ok']" },
            ],
          },
        ],
        rawSnippet:
          "[1, 2] + [3]  # -> [1, 2, 3]\n[\"ok\"] * 2    # -> ['ok', 'ok']",
      },
      tags: ["list", "concat", "repeat", "operators", "plus", "multiply"],
    },
    {
      id: "py-element-in-list",
      subTopicId: "logic-and-flow",
      leadIn: "Check whether a value exists in a list before branching.",
      language: "python",
      lines: [
        {
          tokens: [
            { kind: "keyword", value: "if" },
            { kind: "plain", value: " " },
            { kind: "identifier", value: "element" },
            { kind: "plain", value: " " },
            { kind: "keyword", value: "in" },
            { kind: "plain", value: " " },
            { kind: "identifier", value: "items" },
            { kind: "punctuation", value: ":" },
          ],
        },
        {
          tokens: [
            { kind: "plain", value: "    " },
            { kind: "identifier", value: "found" },
            { kind: "plain", value: " " },
            { kind: "pill", value: "=" },
            { kind: "plain", value: " " },
            { kind: "keyword", value: "True" },
            { kind: "plain", value: "  " },
            { kind: "comment", value: "# or use 'not in' for absence" },
          ],
        },
      ],
      rawSnippet:
        "if element in items:\n    found = True  # or use 'not in' for absence",
      notes: [
        "Use `in` and `not in` for readable membership checks across lists, tuples, sets, and strings.",
        "Convert large lookup lists to a `set` when checking membership inside a loop.",
      ],
      example: {
        label: "Example:",
        lines: [
          {
            tokens: [
              { kind: "identifier", value: "allowed" },
              { kind: "plain", value: " " },
              { kind: "pill", value: "=" },
              { kind: "plain", value: " " },
              { kind: "punctuation", value: "[" },
              { kind: "string", value: "\"owner\"" },
              { kind: "punctuation", value: ", " },
              { kind: "string", value: "\"reviewer\"" },
              { kind: "punctuation", value: "]" },
            ],
          },
          {
            tokens: [
              { kind: "string", value: "\"owner\"" },
              { kind: "plain", value: " " },
              { kind: "keyword", value: "in" },
              { kind: "plain", value: " " },
              { kind: "identifier", value: "allowed" },
              { kind: "plain", value: "  " },
              { kind: "comment", value: "# -> True" },
            ],
          },
        ],
        rawSnippet:
          "allowed = [\"owner\", \"reviewer\"]\n\"owner\" in allowed  # -> True",
      },
      tags: ["in", "not in", "membership", "list", "if", "conditional"],
    },
  ],
});
