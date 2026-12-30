import type { CodeLine, CodeToken } from "@/contracts/code-token";
import type { KnowledgeLanguage } from "@/contracts/knowledge";

const PYTHON_KEYWORDS = new Set([
  "def",
  "return",
  "if",
  "elif",
  "else",
  "for",
  "in",
  "while",
  "import",
  "from",
  "as",
  "and",
  "or",
  "not",
  "None",
  "True",
  "False",
  "try",
  "except",
  "with",
  "class",
  "lambda",
]);

const SQL_KEYWORDS = new Set([
  "SELECT",
  "FROM",
  "WHERE",
  "ORDER",
  "BY",
  "GROUP",
  "HAVING",
  "JOIN",
  "LEFT",
  "INNER",
  "RIGHT",
  "ON",
  "AS",
  "AND",
  "OR",
  "NOT",
  "IS",
  "NULL",
  "COUNT",
  "SUM",
  "AVG",
  "MIN",
  "MAX",
  "DESC",
  "ASC",
  "LIMIT",
  "DISTINCT",
  "CASE",
  "WHEN",
  "THEN",
  "ELSE",
  "END",
  // CTEs, sets, joins & filters
  "WITH",
  "RECURSIVE",
  "UNION",
  "ALL",
  "EXCEPT",
  "INTERSECT",
  "IN",
  "BETWEEN",
  "LIKE",
  "GLOB",
  "EXISTS",
  "CROSS",
  "FULL",
  "OUTER",
  "NATURAL",
  "TRUE",
  "FALSE",
  "OFFSET",
  "CAST",
  "CREATE",
  "TABLE",
  "INSERT",
  "INTO",
  "VALUES",
  // Windows & frames
  "OVER",
  "PARTITION",
  "ROWS",
  "RANGE",
  "GROUPS",
  "UNBOUNDED",
  "PRECEDING",
  "FOLLOWING",
  "CURRENT",
  "ROW",
  "FILTER",
  "ROW_NUMBER",
  "RANK",
  "DENSE_RANK",
  "NTILE",
  "LAG",
  "LEAD",
  "FIRST_VALUE",
  "LAST_VALUE",
  "NTH_VALUE",
  // Date/time, math, string & conditionals
  "DATE",
  "TIME",
  "DATETIME",
  "STRFTIME",
  "JULIANDAY",
  "UNIXEPOCH",
  "ROUND",
  "ABS",
  "TOTAL",
  "COALESCE",
  "NULLIF",
  "IFNULL",
  "IIF",
  "SUBSTR",
  "SUBSTRING",
  "INSTR",
  "REPLACE",
  "TRIM",
  "LTRIM",
  "RTRIM",
  "LENGTH",
  "UPPER",
  "LOWER",
  "PRINTF",
  "GROUP_CONCAT",
]);

const BASH_COMMANDS = new Set([
  "ls",
  "grep",
  "rg",
  "find",
  "cat",
  "head",
  "tail",
  "wc",
  "sort",
  "uniq",
  "curl",
  "sha256sum",
  "openssl",
  "git",
  "chmod",
  "stat",
  "awk",
  "sed",
]);

function pushToken(tokens: CodeToken[], kind: CodeToken["kind"], value: string) {
  if (!value) return;
  tokens.push({ kind, value });
}

function tokenizeLine(line: string, language: KnowledgeLanguage): CodeToken[] {
  if (line.length === 0) {
    return [{ kind: "plain", value: " " }];
  }

  if (language === "text") {
    return [{ kind: "plain", value: line }];
  }

  const tokens: CodeToken[] = [];
  let cursor = 0;

  while (cursor < line.length) {
    const rest = line.slice(cursor);

    // Inline comments
    if (
      ((language === "python" || language === "bash" || language === "http") &&
        rest.startsWith("#")) ||
      (language === "sql" && rest.startsWith("--"))
    ) {
      pushToken(tokens, "comment", rest);
      break;
    }

    // Quoted strings (single or double) — linear-time patterns without backtracking
    const quoteMatch = rest.match(/^"(?:\\.|[^"\\])*"|^'(?:\\.|[^'\\])*'/);
    if (quoteMatch) {
      pushToken(tokens, "string", quoteMatch[0]);
      cursor += quoteMatch[0].length;
      continue;
    }

    // CLI flags in bash / http
    if (language === "bash" || language === "http") {
      const flagMatch = rest.match(/^--?[A-Za-z][A-Za-z0-9-]*/);
      if (flagMatch && (cursor === 0 || /\s/.test(line[cursor - 1] ?? ""))) {
        pushToken(tokens, "flag", flagMatch[0]);
        cursor += flagMatch[0].length;
        continue;
      }
    }

    // HTTP header names at start of line (e.g. Content-Security-Policy:)
    if (language === "http" && cursor === 0) {
      const headerMatch = rest.match(/^[A-Za-z][A-Za-z0-9-]*:/);
      if (headerMatch) {
        pushToken(tokens, "identifier", headerMatch[0].slice(0, -1));
        pushToken(tokens, "punctuation", ":");
        cursor += headerMatch[0].length;
        continue;
      }
    }

    // Numbers
    const numMatch = rest.match(/^\d+(?:\.\d+)?/);
    if (numMatch && !/[A-Za-z_]/.test(line[cursor - 1] ?? "")) {
      pushToken(tokens, "number", numMatch[0]);
      cursor += numMatch[0].length;
      continue;
    }

    // Multi-char operators / pills
    const opMatch =
      language === "sql"
        ? rest.match(/^(?:&&|\|\||==|!=|<>|<=|>=|->|\|>|[|+*=<>/%-])/)
        : rest.match(/^(?:&&|\|\||==|!=|<=|>=|->|\|>|[|+*=<>/])/);
    if (opMatch) {
      pushToken(tokens, "operator", opMatch[0]);
      cursor += opMatch[0].length;
      continue;
    }

    // Words / identifiers / keywords / commands
    const wordMatch = rest.match(/^[A-Za-z_][A-Za-z0-9_]*/);
    if (wordMatch) {
      const word = wordMatch[0];
      if (language === "python" && PYTHON_KEYWORDS.has(word)) {
        pushToken(tokens, "keyword", word);
      } else if (language === "sql" && SQL_KEYWORDS.has(word.toUpperCase())) {
        pushToken(tokens, "keyword", word);
      } else if (language === "bash" && BASH_COMMANDS.has(word)) {
        pushToken(tokens, "command", word);
      } else if (language === "http" && (word === "curl" || word === "HEAD" || word === "GET")) {
        pushToken(tokens, "command", word);
      } else {
        pushToken(tokens, "plain", word);
      }
      cursor += word.length;
      continue;
    }

    // Punctuation
    const punctMatch = rest.match(/^[()[\]{}.,:;]/);
    if (punctMatch) {
      pushToken(tokens, "punctuation", punctMatch[0]);
      cursor += punctMatch[0].length;
      continue;
    }

    // Whitespace run or single fallback character
    const wsMatch = rest.match(/^\s+/);
    if (wsMatch) {
      pushToken(tokens, "plain", wsMatch[0]);
      cursor += wsMatch[0].length;
      continue;
    }

    pushToken(tokens, "plain", rest[0] ?? "");
    cursor += 1;
  }

  return tokens;
}

/**
 * Safely tokenizes a raw code snippet into plain React-renderable token objects.
 * Never outputs HTML strings or injects raw DOM markup.
 */
export function tokenizeCode(
  source: string,
  language: KnowledgeLanguage = "text"
): CodeLine[] {
  const normalized = source.replace(/\r\n/g, "\n");
  return normalized.split("\n").map((line) => ({
    tokens: tokenizeLine(line, language),
  }));
}

export function joinCodeLines(lines: readonly CodeLine[]): string {
  return lines
    .map((line) => line.tokens.map((token) => token.value).join(""))
    .join("\n");
}
