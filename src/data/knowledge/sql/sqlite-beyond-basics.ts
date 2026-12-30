import { z } from "zod";
import {
  KnowledgeEntrySchema,
  type KnowledgeEntry,
} from "@/contracts/knowledge";

export const sqliteBeyondBasicsEntries: readonly KnowledgeEntry[] = z
  .array(KnowledgeEntrySchema)
  .parse([
    // 1. Analytical & Window Patterns (5)
    {
      id: "sqlite-b-latest-row-per-key",
      subTopicId: "sqlite",
      trackId: "beyond-the-basics",
      leadIn:
        "Pick the latest or best row per key using `ROW_NUMBER()` and a CTE.",
      language: "sql",
      blocks: [
        {
          type: "paragraph",
          text: "When you need one winning row per entity (such as the most recent order per customer), rank rows inside a CTE with `ROW_NUMBER()` and filter `WHERE rn = 1` in the outer query.",
        },
        {
          type: "code",
          label: "Latest order per customer",
          rawSnippet: `WITH ranked_orders AS (
  SELECT
    customer_id,
    id AS order_id,
    order_date,
    total_amount,
    ROW_NUMBER() OVER (
      PARTITION BY customer_id
      ORDER BY order_date DESC, id DESC
    ) AS rn
  FROM orders
)
SELECT customer_id, order_id, order_date, total_amount
FROM ranked_orders
WHERE rn = 1;`,
        },
        {
          type: "list",
          items: [
            "Window functions evaluate after `WHERE`, so filtering `rn = 1` must happen in an outer `SELECT` or CTE.",
            "Add a deterministic tie-breaker such as `id DESC` in `ORDER BY` so identical timestamps always pick the same row.",
            "Unlike `GROUP BY`, this pattern keeps every column of the winning row without self-joining the table.",
          ],
        },
      ],
      tags: [
        "window",
        "row_number",
        "cte",
        "latest",
        "deduplicate",
        "partition by",
      ],
    },
    {
      id: "sqlite-b-running-total",
      subTopicId: "sqlite",
      trackId: "beyond-the-basics",
      leadIn:
        "Compute a running cumulative total across ordered rows with `SUM() OVER (...)`.",
      language: "sql",
      blocks: [
        {
          type: "paragraph",
          text: "Combining `SUM()` with an `OVER (ORDER BY ...)` clause produces a cumulative sum while preserving every individual row.",
        },
        {
          type: "code",
          label: "Row-by-row running total",
          rawSnippet: `SELECT
  order_date,
  id,
  amount,
  SUM(amount) OVER (
    ORDER BY order_date ASC, id ASC
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
  ) AS running_total
FROM payments
ORDER BY order_date ASC, id ASC;`,
        },
        {
          type: "paragraph",
          text: "Specifying `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` accumulates strictly one row at a time. Without an explicit `ROWS` frame, SQLite defaults to `RANGE`, which sums tied `ORDER BY` values together on the same step.",
        },
      ],
      tags: [
        "window",
        "running total",
        "cumulative",
        "sum",
        "over",
        "rows",
        "unbounded preceding",
      ],
    },
    {
      id: "sqlite-b-partitioned-running-total",
      subTopicId: "sqlite",
      trackId: "beyond-the-basics",
      leadIn:
        "Reset running totals per group using `PARTITION BY` inside `OVER (...)`.",
      language: "sql",
      blocks: [
        {
          type: "paragraph",
          text: "Add `PARTITION BY` before `ORDER BY` when each account, customer, or department needs its own independent cumulative balance.",
        },
        {
          type: "code",
          label: "Running balance per account",
          rawSnippet: `SELECT
  account_id,
  posted_at,
  delta_amount,
  SUM(delta_amount) OVER (
    PARTITION BY account_id
    ORDER BY posted_at ASC, id ASC
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
  ) AS account_balance
FROM ledger_entries
ORDER BY account_id, posted_at, id;`,
        },
        {
          type: "code",
          label: "Running count and average in the same partition",
          rawSnippet: `SELECT
  account_id,
  posted_at,
  delta_amount,
  COUNT(*) OVER (
    PARTITION BY account_id
    ORDER BY posted_at ASC, id ASC
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
  ) AS entry_num,
  ROUND(
    AVG(delta_amount) OVER (
      PARTITION BY account_id
      ORDER BY posted_at ASC, id ASC
      ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
    ),
    2
  ) AS running_avg
FROM ledger_entries;`,
        },
      ],
      tags: [
        "window",
        "partition by",
        "running total",
        "running average",
        "ledger",
        "sum",
      ],
    },
    {
      id: "sqlite-b-percentage-share",
      subTopicId: "sqlite",
      trackId: "beyond-the-basics",
      leadIn:
        "Calculate percentage share of a grand total or group total with window `SUM()`.",
      language: "sql",
      blocks: [
        {
          type: "paragraph",
          text: "Use `SUM(col) OVER ()` for the overall total or `SUM(col) OVER (PARTITION BY ...)` for a group total, and multiply by `100.0` so SQLite uses floating-point division.",
        },
        {
          type: "code",
          label: "Share of grand total",
          rawSnippet: `SELECT
  department,
  revenue,
  ROUND(
    revenue * 100.0 / NULLIF(SUM(revenue) OVER (), 0),
    2
  ) AS pct_of_total
FROM department_sales
ORDER BY revenue DESC;`,
        },
        {
          type: "code",
          label: "Share within each region",
          rawSnippet: `SELECT
  region,
  department,
  revenue,
  ROUND(
    revenue * 100.0 / NULLIF(SUM(revenue) OVER (PARTITION BY region), 0),
    2
  ) AS pct_of_region
FROM department_sales
ORDER BY region, revenue DESC;`,
        },
        {
          type: "list",
          items: [
            "Multiply by `100.0` (not `100`) to avoid SQLite integer truncation.",
            "Wrap the denominator in `NULLIF(..., 0)` to return `NULL` instead of dividing by zero on empty or zero-sum datasets.",
          ],
        },
      ],
      tags: [
        "window",
        "percentage",
        "share",
        "sum",
        "over",
        "nullif",
        "round",
      ],
    },
    {
      id: "sqlite-b-top-n-per-group",
      subTopicId: "sqlite",
      trackId: "beyond-the-basics",
      leadIn:
        "Select the top N rows per group and choose `ROW_NUMBER()` vs `RANK()` for ties.",
      language: "sql",
      blocks: [
        {
          type: "paragraph",
          text: "Assign a per-group rank in a CTE and filter `<= N` in the outer query. Pick `ROW_NUMBER()` for an exact row cap or `RANK()` / `DENSE_RANK()` when tied scores should all qualify.",
        },
        {
          type: "code",
          label: "Strict top 3 per category using ROW_NUMBER()",
          rawSnippet: `WITH ranked_products AS (
  SELECT
    category,
    product_name,
    units_sold,
    ROW_NUMBER() OVER (
      PARTITION BY category
      ORDER BY units_sold DESC, product_name ASC
    ) AS rn
  FROM product_metrics
)
SELECT category, product_name, units_sold, rn
FROM ranked_products
WHERE rn <= 3;`,
        },
        {
          type: "code",
          label: "Inclusive top 3 with ties using RANK()",
          rawSnippet: `WITH ranked_products AS (
  SELECT
    category,
    product_name,
    units_sold,
    RANK() OVER (
      PARTITION BY category
      ORDER BY units_sold DESC
    ) AS rnk
  FROM product_metrics
)
SELECT category, product_name, units_sold, rnk
FROM ranked_products
WHERE rnk <= 3;`,
        },
        {
          type: "table",
          caption: "Tie-handling comparison for top-N cutoffs",
          headers: ["Function", "Rank Sequence on Ties", "Rows Returned for <= 3"],
          rows: [
            ["`ROW_NUMBER()`", "`1, 2, 3, 4`", "Always at most 3 rows per group"],
            ["`RANK()`", "`1, 2, 2, 4`", "May exceed 3 if rows tie at rank 2 or 3"],
            [
              "`DENSE_RANK()`",
              "`1, 2, 2, 3`",
              "Returns all rows in the top 3 distinct score tiers",
            ],
          ],
        },
      ],
      tags: [
        "window",
        "top n",
        "row_number",
        "rank",
        "dense_rank",
        "ties",
        "cte",
      ],
    },

    // 2. Recursive CTEs & Set Operations (4)
    {
      id: "sqlite-b-recursive-cte-hierarchy",
      subTopicId: "sqlite",
      trackId: "beyond-the-basics",
      leadIn:
        "Traverse parent-child hierarchies with `WITH RECURSIVE`.",
      language: "sql",
      blocks: [
        {
          type: "paragraph",
          text: "A recursive CTE combines an **anchor query** (the root rows) with a **recursive member** joined back to the CTE itself via `UNION ALL` until no new child rows match.",
        },
        {
          type: "code",
          label: "Walk a category tree with depth and path",
          rawSnippet: `WITH RECURSIVE category_tree AS (
  -- Anchor member: top-level roots
  SELECT
    id,
    name,
    parent_id,
    0 AS depth,
    name AS path
  FROM categories
  WHERE parent_id IS NULL

  UNION ALL

  -- Recursive member: join children to current level
  SELECT
    c.id,
    c.name,
    c.parent_id,
    ct.depth + 1 AS depth,
    ct.path || ' / ' || c.name AS path
  FROM categories AS c
  JOIN category_tree AS ct ON c.parent_id = ct.id
  WHERE ct.depth < 20
)
SELECT id, depth, path
FROM category_tree
ORDER BY path;`,
        },
        {
          type: "list",
          items: [
            "Guard against accidental cycles in dirty data by capping recursion depth (for example `WHERE ct.depth < 20`).",
            "Use `UNION ALL` for speed on acyclic trees; switch to `UNION` only when deduplicating repeated graph paths.",
          ],
        },
      ],
      tags: [
        "cte",
        "with recursive",
        "hierarchy",
        "tree",
        "parent child",
        "union all",
      ],
    },
    {
      id: "sqlite-b-recursive-cte-sequence",
      subTopicId: "sqlite",
      trackId: "beyond-the-basics",
      leadIn:
        "Generate number sequences and calendar date series with `WITH RECURSIVE`.",
      language: "sql",
      blocks: [
        {
          type: "paragraph",
          text: "SQLite has no built-in `generate_series` table in default builds, so a lightweight `WITH RECURSIVE` counter is the standard way to synthesize numeric ranges or contiguous dates.",
        },
        {
          type: "code",
          label: "Generate integers 1 through 10",
          rawSnippet: `WITH RECURSIVE numbers(n) AS (
  SELECT 1
  UNION ALL
  SELECT n + 1
  FROM numbers
  WHERE n < 10
)
SELECT n
FROM numbers;`,
        },
        {
          type: "code",
          label: "Generate a daily calendar and left-join metrics",
          rawSnippet: `WITH RECURSIVE calendar(day) AS (
  SELECT DATE('2026-01-01')
  UNION ALL
  SELECT DATE(day, '+1 day')
  FROM calendar
  WHERE day < DATE('2026-01-07')
)
SELECT
  c.day,
  COALESCE(COUNT(o.id), 0) AS orders_count
FROM calendar AS c
LEFT JOIN orders AS o ON DATE(o.created_at) = c.day
GROUP BY c.day
ORDER BY c.day;`,
        },
      ],
      tags: [
        "cte",
        "with recursive",
        "sequence",
        "calendar",
        "date series",
        "left join",
      ],
    },
    {
      id: "sqlite-b-set-except-intersect",
      subTopicId: "sqlite",
      trackId: "beyond-the-basics",
      leadIn:
        "Compare query result sets using `EXCEPT` and `INTERSECT`.",
      language: "sql",
      blocks: [
        {
          type: "paragraph",
          text: "`EXCEPT` returns distinct rows from the first query that do not appear in the second. `INTERSECT` returns distinct rows that appear in both queries.",
        },
        {
          type: "code",
          label: "Customers with zero orders using EXCEPT",
          rawSnippet: `SELECT id AS customer_id
FROM customers
EXCEPT
SELECT customer_id
FROM orders;`,
        },
        {
          type: "code",
          label: "Customers active in both Q1 and Q2 using INTERSECT",
          rawSnippet: `SELECT customer_id
FROM orders
WHERE order_date BETWEEN '2026-01-01' AND '2026-03-31'
INTERSECT
SELECT customer_id
FROM orders
WHERE order_date BETWEEN '2026-04-01' AND '2026-06-30';`,
        },
        {
          type: "list",
          items: [
            "Both `SELECT` statements must return the same number of columns in matching order.",
            "`EXCEPT` and `INTERSECT` automatically remove duplicate rows from the final result.",
            "Place a single `ORDER BY` at the very end of the compound query to sort the combined output.",
          ],
        },
      ],
      tags: ["set operations", "except", "intersect", "compound query", "diff"],
    },
    {
      id: "sqlite-b-set-union-comparison",
      subTopicId: "sqlite",
      trackId: "beyond-the-basics",
      leadIn:
        "Compare `UNION`, `UNION ALL`, `INTERSECT`, and `EXCEPT` semantics.",
      language: "sql",
      blocks: [
        {
          type: "paragraph",
          text: "Choose the right compound set operator based on whether you want all rows, deduplicated rows, overlap, or difference between two compatible `SELECT` queries.",
        },
        {
          type: "table",
          caption: "SQLite compound set operators",
          headers: ["Operator", "Rows Returned", "Duplicates", "Best For"],
          rows: [
            [
              "`UNION ALL`",
              "All rows from A and B",
              "Kept (fastest)",
              "Stacking disjoint tables or partitioned logs",
            ],
            [
              "`UNION`",
              "Rows in A or B",
              "Removed",
              "Merging overlapping lists into unique values",
            ],
            [
              "`INTERSECT`",
              "Rows present in both A and B",
              "Removed",
              "Finding shared keys or recurring users",
            ],
            [
              "`EXCEPT`",
              "Rows in A but not in B",
              "Removed",
              "Detecting missing records or churn",
            ],
          ],
        },
        {
          type: "code",
          label: "Deduplicated union across two sources",
          rawSnippet: `SELECT sku FROM active_catalog
UNION
SELECT sku FROM archived_catalog
ORDER BY sku;`,
        },
        {
          type: "code",
          label: "Faster UNION ALL preserving source labels",
          rawSnippet: `SELECT 'active' AS source, sku FROM active_catalog
UNION ALL
SELECT 'archived' AS source, sku FROM archived_catalog;`,
        },
      ],
      tags: [
        "set operations",
        "union",
        "union all",
        "intersect",
        "except",
        "comparison",
      ],
    },

    // 3. Conditional Aggregation & Pivoting (3)
    {
      id: "sqlite-b-conditional-pivot",
      subTopicId: "sqlite",
      trackId: "beyond-the-basics",
      leadIn:
        "Pivot rows into columns with `GROUP BY` and `SUM(CASE WHEN ...)`.",
      language: "sql",
      blocks: [
        {
          type: "paragraph",
          text: "SQLite does not include a dedicated `PIVOT` keyword. Instead, group by the row key and add one `SUM(CASE WHEN ... THEN value ELSE 0 END)` expression per target column.",
        },
        {
          type: "code",
          label: "Quarterly revenue pivot by region",
          rawSnippet: `SELECT
  region,
  SUM(CASE WHEN quarter = 'Q1' THEN revenue ELSE 0 END) AS q1_rev,
  SUM(CASE WHEN quarter = 'Q2' THEN revenue ELSE 0 END) AS q2_rev,
  SUM(CASE WHEN quarter = 'Q3' THEN revenue ELSE 0 END) AS q3_rev,
  SUM(CASE WHEN quarter = 'Q4' THEN revenue ELSE 0 END) AS q4_rev,
  SUM(revenue) AS annual_total
FROM quarterly_sales
GROUP BY region
ORDER BY region;`,
        },
        {
          type: "table",
          caption: "Example pivoted output",
          headers: ["region", "q1_rev", "q2_rev", "q3_rev", "q4_rev", "annual_total"],
          rows: [
            ["EMEA", "12000", "14500", "13800", "16200", "56500"],
            ["NA", "18000", "19200", "21000", "24500", "82700"],
          ],
        },
      ],
      tags: ["pivot", "conditional aggregation", "case", "sum", "group by"],
    },
    {
      id: "sqlite-b-sum-case-weighted",
      subTopicId: "sqlite",
      trackId: "beyond-the-basics",
      leadIn:
        "Compute conditional counts and weighted sums in one scan with `SUM(CASE ...)`.",
      language: "sql",
      blocks: [
        {
          type: "paragraph",
          text: "Using `SUM(CASE WHEN ... THEN 1 ELSE 0 END)` lets you count multiple overlapping or disjoint slices in a single pass over the table, and swapping `1` for a numeric column or weight computes conditional totals.",
        },
        {
          type: "code",
          label: "Single-pass status counts and revenue totals",
          rawSnippet: `SELECT
  channel,
  SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) AS completed_orders,
  SUM(CASE WHEN status = 'refunded' THEN 1 ELSE 0 END) AS refunded_orders,
  SUM(CASE WHEN status = 'completed' THEN amount ELSE 0 END) AS net_revenue
FROM orders
GROUP BY channel;`,
        },
        {
          type: "code",
          label: "Weighted backlog score by ticket priority",
          rawSnippet: `SELECT
  team,
  SUM(
    CASE priority
      WHEN 'critical' THEN 5
      WHEN 'high' THEN 3
      WHEN 'medium' THEN 1
      ELSE 0
    END
  ) AS weighted_load
FROM tickets
WHERE state = 'open'
GROUP BY team
ORDER BY weighted_load DESC;`,
        },
      ],
      tags: [
        "conditional aggregation",
        "sum",
        "case",
        "weighted",
        "counts",
        "group by",
      ],
    },
    {
      id: "sqlite-b-count-case-null",
      subTopicId: "sqlite",
      trackId: "beyond-the-basics",
      leadIn:
        "Use `COUNT(CASE ...)` without `ELSE` so non-matching rows evaluate to `NULL`.",
      language: "sql",
      blocks: [
        {
          type: "paragraph",
          text: "`COUNT(expr)` counts every non-`NULL` value. When you omit `ELSE` from `CASE`, unmatched rows return `NULL` and are ignored automatically—which also works with `COUNT(DISTINCT ...)`.",
        },
        {
          type: "code",
          label: "Conditional count and distinct count",
          rawSnippet: `SELECT
  warehouse,
  COUNT(CASE WHEN status = 'shipped' THEN 1 END) AS shipped_orders,
  COUNT(DISTINCT CASE WHEN status = 'shipped' THEN customer_id END) AS unique_buyers
FROM orders
GROUP BY warehouse;`,
        },
        {
          type: "list",
          items: [
            "**Avoid `ELSE 0` inside `COUNT(CASE ...)`**: `0` is non-`NULL`, so `COUNT` would count every row instead of only matches.",
            "Use `SUM(CASE ... THEN 1 ELSE 0 END)` if you want `0` for empty groups, or `COUNT(CASE ... THEN 1 END)` when you need `COUNT(DISTINCT ...)`.",
          ],
        },
      ],
      tags: [
        "conditional aggregation",
        "count",
        "case",
        "null",
        "distinct",
        "group by",
      ],
    },

    // 4. String Manipulation (SQLite) (6)
    {
      id: "sqlite-b-concat-coalesce",
      subTopicId: "sqlite",
      trackId: "beyond-the-basics",
      leadIn:
        "Concatenate strings with `||` and guard against `NULL` using `COALESCE()`.",
      language: "sql",
      blocks: [
        {
          type: "paragraph",
          text: "SQLite uses the `||` operator to join strings. If any operand is `NULL`, the entire concatenation evaluates to `NULL`, so wrap nullable columns in `COALESCE()`.",
        },
        {
          type: "code",
          label: "Basic string concatenation",
          rawSnippet: `SELECT
  first_name || ' ' || last_name AS full_name
FROM users;`,
        },
        {
          type: "code",
          label: "NULL-safe concatenation with optional middle initial",
          rawSnippet: `SELECT
  TRIM(
    COALESCE(first_name, '') || ' ' ||
    CASE WHEN middle_name IS NOT NULL THEN middle_name || ' ' ELSE '' END ||
    COALESCE(last_name, '')
  ) AS display_name
FROM users;`,
        },
      ],
      tags: ["string", "concat", "coalesce", "null", "trim", "operator"],
    },
    {
      id: "sqlite-b-replace",
      subTopicId: "sqlite",
      trackId: "beyond-the-basics",
      leadIn:
        "Substitute or strip substrings using `REPLACE()`.",
      language: "sql",
      blocks: [
        {
          type: "paragraph",
          text: "`REPLACE(text, target, replacement)` replaces every exact (case-sensitive) occurrence of `target` with `replacement`. Pass an empty string `''` to remove characters.",
        },
        {
          type: "code",
          label: "Strip hyphens from structured order codes",
          rawSnippet: `SELECT
  order_code,
  REPLACE(order_code, '-', '') AS compact_code
FROM shipments;
-- Example: 'ORD-123-4567' -> 'ORD1234567'`,
        },
        {
          type: "code",
          label: "Chain REPLACE() calls to normalize separators",
          rawSnippet: `SELECT
  REPLACE(REPLACE(TRIM(raw_tag), ' ', '-'), '_', '-') AS slug_tag
FROM articles;`,
        },
      ],
      tags: ["string", "replace", "normalize", "cleanup", "text"],
    },
    {
      id: "sqlite-b-trim-family",
      subTopicId: "sqlite",
      trackId: "beyond-the-basics",
      leadIn:
        "Remove leading or trailing characters with `TRIM()`, `LTRIM()`, and `RTRIM()`.",
      language: "sql",
      blocks: [
        {
          type: "paragraph",
          text: "`TRIM()`, `LTRIM()`, and `RTRIM()` strip ASCII spaces by default, or any character listed in the optional second argument from both ends, the left end, or the right end.",
        },
        {
          type: "code",
          label: "Trim whitespace from labels",
          rawSnippet: `SELECT
  TRIM(label) AS trimmed,
  LTRIM(label) AS left_trimmed,
  RTRIM(label) AS right_trimmed
FROM imports;`,
        },
        {
          type: "code",
          label: "Strip custom characters and nest calls",
          rawSnippet: `SELECT
  TRIM(route_path, '/') AS clean_path,
  LTRIM(TRIM(account_code), '0') AS normalized_code
FROM endpoints;`,
        },
        {
          type: "paragraph",
          text: "The optional second argument is treated as a **set of individual characters**, not a single literal prefix or suffix—every matching character at the boundary is removed repeatedly.",
        },
      ],
      tags: ["string", "trim", "ltrim", "rtrim", "whitespace", "cleanup"],
    },
    {
      id: "sqlite-b-instr-substr-split",
      subTopicId: "sqlite",
      trackId: "beyond-the-basics",
      leadIn:
        "Split delimited strings and email parts with `INSTR()` and `SUBSTR()`.",
      language: "sql",
      blocks: [
        {
          type: "paragraph",
          text: "`INSTR(text, delimiter)` returns the 1-based position of the first match (or `0` when absent). Pair it with `SUBSTR()` to extract the segments before and after a delimiter such as `@`.",
        },
        {
          type: "code",
          label: "Split an email column into handle and host",
          rawSnippet: `SELECT
  email,
  SUBSTR(email, 1, INSTR(email, '@') - 1) AS local_handle,
  SUBSTR(email, INSTR(email, '@') + 1) AS host_part
FROM accounts
WHERE INSTR(email, '@') > 0;`,
        },
        {
          type: "code",
          label: "Inline check with internal handles",
          rawSnippet: `WITH samples(handle) AS (
  VALUES ('alex@corp'), ('ops@internal')
)
SELECT
  handle,
  INSTR(handle, '@') AS at_pos,
  SUBSTR(handle, 1, INSTR(handle, '@') - 1) AS user_part,
  SUBSTR(handle, INSTR(handle, '@') + 1) AS domain_part
FROM samples;`,
        },
        {
          type: "table",
          caption: "Sample INSTR() + SUBSTR() split results",
          headers: ["handle", "at_pos", "user_part", "domain_part"],
          rows: [
            ["`alex@corp`", "5", "`alex`", "`corp`"],
            ["`ops@internal`", "4", "`ops`", "`internal`"],
          ],
        },
      ],
      tags: ["string", "instr", "substr", "split", "delimiter", "email"],
    },
    {
      id: "sqlite-b-substr-offsets",
      subTopicId: "sqlite",
      trackId: "beyond-the-basics",
      leadIn:
        "Slice strings with `SUBSTR()` using 1-based indexes and negative start offsets.",
      language: "sql",
      blocks: [
        {
          type: "paragraph",
          text: "`SUBSTR(text, start[, length])` uses **1-based** indexing (character `1` is the first character). Passing a negative `start` counts backward from the end of the string, and omitting `length` returns the remainder.",
        },
        {
          type: "code",
          label: "Positive 1-based slicing",
          rawSnippet: `SELECT
  sku,
  SUBSTR(sku, 1, 3) AS prefix,
  SUBSTR(sku, 5, 4) AS year_part
FROM inventory;
-- Example: 'SKU-2026-09' -> prefix 'SKU', year_part '2026'`,
        },
        {
          type: "code",
          label: "Negative offsets from the end of the string",
          rawSnippet: `SELECT
  sku,
  SUBSTR(sku, -2) AS last_two,
  SUBSTR(sku, -7, 4) AS year_from_end
FROM inventory;`,
        },
        {
          type: "table",
          caption: "SUBSTR() examples on 'SQLITE-REF'",
          headers: ["Expression", "Result", "Explanation"],
          rows: [
            ["`SUBSTR('SQLITE-REF', 1, 6)`", "`SQLITE`", "First 6 characters"],
            ["`SUBSTR('SQLITE-REF', 8)`", "`REF`", "From position 8 to end"],
            ["`SUBSTR('SQLITE-REF', -3)`", "`REF`", "Last 3 characters"],
            ["`SUBSTR('SQLITE-REF', -6, 2)`", "`TE`", "2 chars starting 6 from end"],
          ],
        },
      ],
      tags: ["string", "substr", "substring", "slice", "negative offset"],
    },
    {
      id: "sqlite-b-length-upper-lower",
      subTopicId: "sqlite",
      trackId: "beyond-the-basics",
      leadIn:
        "Measure text length and normalize casing with `LENGTH()`, `UPPER()`, and `LOWER()`.",
      language: "sql",
      blocks: [
        {
          type: "paragraph",
          text: "`LENGTH()` returns the number of characters in a text value (or `NULL` for `NULL`), while `LOWER()` and `UPPER()` normalize casing for consistent grouping and comparisons.",
        },
        {
          type: "code",
          label: "Normalize email and validate length",
          rawSnippet: `SELECT
  id,
  LOWER(TRIM(email)) AS normalized_email,
  LENGTH(TRIM(username)) AS username_len
FROM users
WHERE LENGTH(TRIM(username)) >= 3;`,
        },
        {
          type: "code",
          label: "Group case-insensitively with UPPER()",
          rawSnippet: `SELECT
  UPPER(country_code) AS country,
  COUNT(*) AS accounts_count
FROM users
GROUP BY UPPER(country_code)
ORDER BY accounts_count DESC;`,
        },
        {
          type: "paragraph",
          text: "Note that SQLite's built-in `UPPER()` and `LOWER()` fold ASCII characters (`A-Z` / `a-z`) by default unless the ICU extension is loaded.",
        },
      ],
      tags: ["string", "length", "upper", "lower", "case", "normalize"],
    },

    // 5. Conditional & Null Helpers (5)
    {
      id: "sqlite-b-nullif",
      subTopicId: "sqlite",
      trackId: "beyond-the-basics",
      leadIn:
        "Guard against division by zero and sentinel values using `NULLIF()`.",
      language: "sql",
      blocks: [
        {
          type: "paragraph",
          text: "`NULLIF(a, b)` returns `NULL` when `a = b`, and returns `a` otherwise. It is the cleanest way to prevent division-by-zero errors or convert empty strings into real `NULL` values.",
        },
        {
          type: "code",
          label: "Safe division with NULLIF() and COALESCE()",
          rawSnippet: `SELECT
  campaign,
  clicks,
  impressions,
  COALESCE(
    ROUND(clicks * 100.0 / NULLIF(impressions, 0), 2),
    0.0
  ) AS ctr_pct
FROM ad_metrics;`,
        },
        {
          type: "code",
          label: "Convert blank strings to NULL before fallback",
          rawSnippet: `SELECT
  id,
  COALESCE(NULLIF(TRIM(nickname), ''), full_name) AS display_name
FROM profiles;`,
        },
      ],
      tags: ["nullif", "null", "division by zero", "coalesce", "conditional"],
    },
    {
      id: "sqlite-b-iif",
      subTopicId: "sqlite",
      trackId: "beyond-the-basics",
      leadIn:
        "Write compact binary branches with `IIF(condition, true_val, false_val)`.",
      language: "sql",
      blocks: [
        {
          type: "paragraph",
          text: "SQLite's `IIF(condition, true_value, false_value)` is a concise shorthand for a two-branch `CASE WHEN condition THEN true_value ELSE false_value END`.",
        },
        {
          type: "code",
          label: "Inline status label with IIF()",
          rawSnippet: `SELECT
  sku,
  stock_qty,
  IIF(stock_qty > 0, 'in_stock', 'out_of_stock') AS availability
FROM inventory;`,
        },
        {
          type: "code",
          label: "Compact conditional count inside SUM()",
          rawSnippet: `SELECT
  team,
  SUM(IIF(is_active = 1, 1, 0)) AS active_members,
  SUM(IIF(is_active = 0, 1, 0)) AS inactive_members
FROM team_members
GROUP BY team;`,
        },
        {
          type: "paragraph",
          text: "Prefer `IIF()` for simple true/false checks and switch to `CASE` when you have three or more branches.",
        },
      ],
      tags: ["iif", "conditional", "branch", "case", "sum", "sqlite"],
    },
    {
      id: "sqlite-b-coalesce",
      subTopicId: "sqlite",
      trackId: "beyond-the-basics",
      leadIn:
        "Build ordered fallback chains with `COALESCE()`.",
      language: "sql",
      blocks: [
        {
          type: "paragraph",
          text: "`COALESCE(expr1, expr2, ...)` evaluates arguments left to right and returns the first non-`NULL` value. It is standard SQL and accepts two or more arguments.",
        },
        {
          type: "code",
          label: "Multi-column fallback chain",
          rawSnippet: `SELECT
  id,
  COALESCE(preferred_name, full_name, username, 'Anonymous') AS display_name
FROM users;`,
        },
        {
          type: "code",
          label: "Replace NULL totals after a LEFT JOIN",
          rawSnippet: `SELECT
  c.id,
  c.name,
  COALESCE(SUM(o.total_amount), 0) AS lifetime_spend
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.id
GROUP BY c.id, c.name;`,
        },
      ],
      tags: ["coalesce", "null", "fallback", "default", "left join"],
    },
    {
      id: "sqlite-b-case-order-by",
      subTopicId: "sqlite",
      trackId: "beyond-the-basics",
      leadIn:
        "Define custom sort priorities with `CASE` in `ORDER BY`.",
      language: "sql",
      blocks: [
        {
          type: "paragraph",
          text: "When alphabetical order does not match domain priority (such as incident severity or workflow stages), map values to numeric sort keys inside `ORDER BY CASE ... END`.",
        },
        {
          type: "code",
          label: "Sort incidents by custom severity rank",
          rawSnippet: `SELECT id, title, severity, created_at
FROM incidents
ORDER BY
  CASE severity
    WHEN 'critical' THEN 1
    WHEN 'high' THEN 2
    WHEN 'medium' THEN 3
    WHEN 'low' THEN 4
    ELSE 5
  END ASC,
  created_at DESC;`,
        },
        {
          type: "code",
          label: "Push NULL due dates to the end explicitly",
          rawSnippet: `SELECT id, title, due_date
FROM tasks
ORDER BY
  CASE WHEN due_date IS NULL THEN 1 ELSE 0 END ASC,
  due_date ASC;`,
        },
      ],
      tags: ["case", "order by", "custom sort", "priority", "nulls last"],
    },
    {
      id: "sqlite-b-case-select",
      subTopicId: "sqlite",
      trackId: "beyond-the-basics",
      leadIn:
        "Bucket and label rows using `CASE` in `SELECT`.",
      language: "sql",
      blocks: [
        {
          type: "paragraph",
          text: "Use a searched `CASE WHEN ... THEN ... ELSE ... END` expression to classify numeric ranges or compound conditions into readable tiers. Clauses evaluate top-to-bottom and stop at the first match.",
        },
        {
          type: "code",
          label: "Classify order sizes into buckets",
          rawSnippet: `SELECT
  id,
  total_amount,
  CASE
    WHEN total_amount >= 500 THEN 'large'
    WHEN total_amount >= 100 THEN 'medium'
    ELSE 'small'
  END AS order_tier
FROM orders;`,
        },
        {
          type: "code",
          label: "Group and count rows per tier using a CTE",
          rawSnippet: `WITH tiered_orders AS (
  SELECT
    CASE
      WHEN total_amount >= 500 THEN 'large'
      WHEN total_amount >= 100 THEN 'medium'
      ELSE 'small'
    END AS order_tier
  FROM orders
)
SELECT
  order_tier,
  COUNT(*) AS orders_count
FROM tiered_orders
GROUP BY order_tier;`,
        },
      ],
      tags: ["case", "select", "bucketing", "labeling", "tiers", "cte"],
    },
  ]);
