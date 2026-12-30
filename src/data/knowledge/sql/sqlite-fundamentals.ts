import { z } from "zod";
import {
  KnowledgeEntrySchema,
  type KnowledgeEntry,
} from "@/contracts/knowledge";

const rawSqliteFundamentalsEntries: KnowledgeEntry[] = [
  // ---------------------------------------------------------------------------
  // 1. Window Functions & Frames (9 entries)
  // ---------------------------------------------------------------------------
  {
    id: "sqlite-f-window-frames",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Control window boundaries with `ROWS` vs `RANGE` frames.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "A window frame defines which rows relative to the current row are included in a window calculation. Use `ROWS` to count physical rows, or `RANGE` to group rows by value distance in the `ORDER BY` column.",
      },
      {
        type: "subheading",
        text: "Boundary options",
      },
      {
        type: "table",
        caption: "SQLite window frame boundary keywords",
        headers: ["Boundary", "Meaning"],
        rows: [
          ["`UNBOUNDED PRECEDING`", "Starts at the very first row of the partition."],
          ["`n PRECEDING`", "Starts `n` rows (with `ROWS`) or `n` value units (with `RANGE`) before the current row."],
          ["`CURRENT ROW`", "Starts or ends at the current row (or all peer rows under `RANGE`)."],
          ["`n FOLLOWING`", "Ends `n` rows or `n` value units after the current row."],
          ["`UNBOUNDED FOLLOWING`", "Ends at the very last row of the partition."],
        ],
      },
      {
        type: "code",
        label: "3-row moving average using ROWS:",
        rawSnippet:
          "SELECT sale_date, amount,\n  ROUND(\n    AVG(amount) OVER (\n      ORDER BY sale_date\n      ROWS BETWEEN 2 PRECEDING AND CURRENT ROW\n    ),\n    2\n  ) AS moving_avg_3\nFROM daily_sales;",
      },
      {
        type: "paragraph",
        text: "**SQLite date-range note:** `RANGE BETWEEN n PRECEDING AND CURRENT ROW` requires a numeric `ORDER BY` expression. When working with ISO date strings, convert them with `JULIANDAY(sale_date)` so `6 PRECEDING` represents a true 7-day calendar window.",
      },
      {
        type: "code",
        label: "7-day calendar window using RANGE + JULIANDAY:",
        rawSnippet:
          "SELECT sale_date, amount,\n  SUM(amount) OVER (\n    ORDER BY JULIANDAY(sale_date)\n    RANGE BETWEEN 6 PRECEDING AND CURRENT ROW\n  ) AS rolling_7d_total\nFROM daily_sales;",
      },
    ],
    tags: [
      "window",
      "frame",
      "rows",
      "range",
      "preceding",
      "following",
      "current row",
      "unbounded",
      "julianday",
    ],
  },
  {
    id: "sqlite-f-window-aggregation",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Compute running and partitioned aggregates with `SUM()`, `AVG()`, and `COUNT()` over windows.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "Adding an `OVER (...)` clause to `SUM()`, `AVG()`, or `COUNT()` calculates totals across a window while keeping every individual row intact.",
      },
      {
        type: "code",
        label: "Running total ordered by date:",
        rawSnippet:
          "SELECT order_date, amount,\n  SUM(amount) OVER (ORDER BY order_date) AS running_total\nFROM orders;",
      },
      {
        type: "code",
        label: "Partitioned totals and counts per department:",
        rawSnippet:
          "SELECT department, employee_name, salary,\n  ROUND(AVG(salary) OVER (PARTITION BY department), 2) AS dept_avg,\n  COUNT(*) OVER (PARTITION BY department) AS dept_headcount\nFROM employees;",
      },
    ],
    tags: ["window", "sum", "avg", "count", "over", "partition by", "order by", "running total"],
  },
  {
    id: "sqlite-f-ntile",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Split ordered rows into `n` roughly equal buckets with `NTILE(n)`.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "`NTILE(n)` assigns each row a bucket number from `1` to `n` based on the `ORDER BY` expression. When the row count is not evenly divisible by `n`, earlier buckets receive one extra row.",
      },
      {
        type: "code",
        label: "Divide customers into 4 spending quartiles:",
        rawSnippet:
          "SELECT customer_id, total_spend,\n  NTILE(4) OVER (ORDER BY total_spend DESC) AS spend_quartile\nFROM customer_totals;",
      },
    ],
    tags: ["window", "ntile", "quartile", "bucket", "percentile", "over"],
  },
  {
    id: "sqlite-f-ranking-functions",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Compare `ROW_NUMBER()`, `RANK()`, and `DENSE_RANK()` when values tie.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "All three ranking functions number ordered rows, but they handle ties differently:",
      },
      {
        type: "list",
        items: [
          "`ROW_NUMBER()` always assigns unique consecutive integers (`1, 2, 3, 4`).",
          "`RANK()` gives tied rows the same rank and skips the next numbers (`1, 2, 2, 4`).",
          "`DENSE_RANK()` gives tied rows the same rank without gaps (`1, 2, 2, 3`).",
        ],
      },
      {
        type: "subheading",
        text: "Input table",
      },
      {
        type: "table",
        caption: "Sample scores table with tied level values",
        headers: ["id", "level"],
        rows: [
          ["1", "10"],
          ["2", "20"],
          ["3", "20"],
          ["4", "30"],
        ],
      },
      {
        type: "code",
        label: "Compare all three ranking functions:",
        rawSnippet:
          "SELECT id,\n  ROW_NUMBER() OVER (ORDER BY level) AS row_num,\n  RANK() OVER (ORDER BY level) AS row_rank,\n  DENSE_RANK() OVER (ORDER BY level) AS row_dense_rank\nFROM scores;",
      },
      {
        type: "subheading",
        text: "Output",
      },
      {
        type: "table",
        caption: "Comparison of ROW_NUMBER(), RANK(), and DENSE_RANK() output",
        headers: ["id", "row_num", "row_rank", "row_dense_rank"],
        rows: [
          ["1", "1", "1", "1"],
          ["2", "2", "2", "2"],
          ["3", "3", "2", "2"],
          ["4", "4", "4", "3"],
        ],
      },
    ],
    tags: ["window", "row_number", "rank", "dense_rank", "ties", "ranking"],
  },
  {
    id: "sqlite-f-lag-lead",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Read previous or next row values with `LAG()` and `LEAD()`.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "`LAG(expr, offset, default)` accesses a prior row in the same window partition, while `LEAD(expr, offset, default)` looks ahead. Both avoid costly self-joins when computing period-over-period changes.",
      },
      {
        type: "code",
        label: "Compare each month's revenue with the previous and next month:",
        rawSnippet:
          "SELECT month, revenue,\n  LAG(revenue) OVER (ORDER BY month) AS prev_revenue,\n  LEAD(revenue) OVER (ORDER BY month) AS next_revenue\nFROM monthly_revenue;",
      },
      {
        type: "code",
        label: "Specify a custom offset and fallback default instead of NULL:",
        rawSnippet:
          "SELECT month, revenue,\n  revenue - LAG(revenue, 1, 0) OVER (ORDER BY month) AS delta_from_prev\nFROM monthly_revenue;",
      },
    ],
    tags: ["window", "lag", "lead", "offset", "default", "delta", "previous", "next"],
  },
  {
    id: "sqlite-f-row-number-partition",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Restart row numbering per group using `ROW_NUMBER()` with `PARTITION BY`.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "`PARTITION BY` divides the result set into independent groups before `ROW_NUMBER()` counts `1, 2, 3...` inside each group according to `ORDER BY`.",
      },
      {
        type: "code",
        rawSnippet:
          "SELECT department, employee_name, salary,\n  ROW_NUMBER() OVER (\n    PARTITION BY department\n    ORDER BY salary DESC\n  ) AS dept_rank\nFROM employees;",
      },
    ],
    tags: ["window", "row_number", "partition by", "order by", "group rank"],
  },
  {
    id: "sqlite-f-row-number-top1",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Keep only the top-1 row per group by filtering `ROW_NUMBER()` in an outer query.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "SQLite evaluates `WHERE` before window functions, so you cannot write `WHERE ROW_NUMBER() ... = 1` directly. Wrap the numbered query in a CTE or subquery and filter `WHERE rn = 1` in the outer query.",
      },
      {
        type: "code",
        rawSnippet:
          "WITH ranked AS (\n  SELECT department, employee_name, salary,\n    ROW_NUMBER() OVER (\n      PARTITION BY department\n      ORDER BY salary DESC\n    ) AS rn\n  FROM employees\n)\nSELECT department, employee_name, salary\nFROM ranked\nWHERE rn = 1;",
      },
    ],
    tags: ["window", "row_number", "top 1", "cte", "where", "deduplicate"],
  },
  {
    id: "sqlite-f-row-number-multi-partition",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Partition by multiple columns and break ties with multi-column `ORDER BY`.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "You can list multiple columns in both `PARTITION BY` and `ORDER BY` with independent `ASC` or `DESC` directions so ranking remains deterministic even when primary sort values tie.",
      },
      {
        type: "code",
        rawSnippet:
          "SELECT region, category, product_name, revenue,\n  ROW_NUMBER() OVER (\n    PARTITION BY region, category\n    ORDER BY revenue DESC, product_name ASC\n  ) AS rank_in_segment\nFROM product_sales;",
      },
    ],
    tags: ["window", "row_number", "partition by", "order by", "asc", "desc", "tie-breaker"],
  },
  {
    id: "sqlite-f-window-over-clause",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Use the mandatory `OVER ()` clause to apply a window across the whole result set.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "Every window function requires an `OVER (...)` clause. Leaving `OVER ()` empty treats the entire query result as a single window without collapsing rows like `GROUP BY` does.",
      },
      {
        type: "code",
        rawSnippet:
          "SELECT order_id, amount,\n  SUM(amount) OVER () AS grand_total,\n  COUNT(*) OVER () AS total_orders\nFROM orders;",
      },
    ],
    tags: ["window", "over", "grand total", "aggregate", "non-collapsing"],
  },

  // ---------------------------------------------------------------------------
  // 2. CTEs, Set Combinations & Joins (6 entries)
  // ---------------------------------------------------------------------------
  {
    id: "sqlite-f-cte-with",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Structure multi-step queries with Common Table Expressions (`WITH ... AS`).",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "A Common Table Expression (CTE) defines a temporary named result set at the top of a query. CTEs replace deeply nested subqueries with readable, top-to-bottom steps.",
      },
      {
        type: "code",
        label: "Single CTE:",
        rawSnippet:
          "WITH active_orders AS (\n  SELECT customer_id, amount\n  FROM orders\n  WHERE status = 'paid'\n)\nSELECT customer_id, SUM(amount) AS total_paid\nFROM active_orders\nGROUP BY customer_id;",
      },
      {
        type: "code",
        label: "Chaining multiple CTEs separated by commas:",
        rawSnippet:
          "WITH paid_orders AS (\n  SELECT customer_id, amount\n  FROM orders\n  WHERE status = 'paid'\n),\ncustomer_totals AS (\n  SELECT customer_id, SUM(amount) AS total_paid\n  FROM paid_orders\n  GROUP BY customer_id\n)\nSELECT customer_id, total_paid\nFROM customer_totals\nWHERE total_paid >= 500;",
      },
    ],
    tags: ["cte", "with", "as", "subquery", "readability"],
  },
  {
    id: "sqlite-f-union-vs-union-all",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Stack result sets with `UNION` vs `UNION ALL`.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "Both `UNION` and `UNION ALL` vertically stack rows from queries that return the same number of columns in matching order.",
      },
      {
        type: "list",
        items: [
          "`UNION` removes duplicate rows across the combined result (requires sorting or hashing).",
          "`UNION ALL` keeps every row as-is and is faster when duplicates are acceptable or impossible.",
        ],
      },
      {
        type: "code",
        label: "Deduplicated combination with UNION:",
        rawSnippet:
          "SELECT city FROM customers\nUNION\nSELECT city FROM suppliers;",
      },
      {
        type: "code",
        label: "Fast full combination preserving all rows with UNION ALL:",
        rawSnippet:
          "SELECT order_id, amount FROM orders_2025\nUNION ALL\nSELECT order_id, amount FROM orders_2026;",
      },
    ],
    tags: ["union", "union all", "set operations", "deduplicate", "performance"],
  },
  {
    id: "sqlite-f-union-all-subquery-group",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Aggregate across combined tables using `UNION ALL` inside a subquery.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "When data is split across monthly or regional tables, combine them with `UNION ALL` inside a derived table and apply `GROUP BY` on the unified stream.",
      },
      {
        type: "code",
        rawSnippet:
          "SELECT product_id, SUM(quantity) AS total_units\nFROM (\n  SELECT product_id, quantity FROM q1_sales\n  UNION ALL\n  SELECT product_id, quantity FROM q2_sales\n) AS combined_sales\nGROUP BY product_id\nORDER BY total_units DESC;",
      },
    ],
    tags: ["union all", "subquery", "derived table", "group by", "sum"],
  },
  {
    id: "sqlite-f-self-join",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Join a table to itself with distinct aliases for hierarchies or peer comparisons.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "A self-join pairs rows from the same table by giving the table two different aliases (such as `e` for employee and `m` for manager). Use `LEFT JOIN` if top-level rows have `NULL` parent references.",
      },
      {
        type: "code",
        rawSnippet:
          "SELECT e.name AS employee, m.name AS manager\nFROM employees AS e\nLEFT JOIN employees AS m\n  ON e.manager_id = m.id\nORDER BY e.name;",
      },
    ],
    tags: ["self join", "join", "left join", "alias", "hierarchy", "manager"],
  },
  {
    id: "sqlite-f-join-derived-table",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Join a table with an aggregated derived table using `AS`.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "Pre-aggregating inside a subquery before joining prevents accidental row multiplication when a one-to-many table is joined to a parent table.",
      },
      {
        type: "code",
        rawSnippet:
          "SELECT c.id, c.name, COALESCE(s.order_total, 0) AS order_total\nFROM customers AS c\nLEFT JOIN (\n  SELECT customer_id, SUM(amount) AS order_total\n  FROM orders\n  GROUP BY customer_id\n) AS s\n  ON c.id = s.customer_id;",
      },
    ],
    tags: ["join", "derived table", "subquery", "as", "left join", "group by"],
  },
  {
    id: "sqlite-f-multi-table-joins",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Combine multiple tables with explicit `JOIN ... ON` instead of legacy comma syntax.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "Explicit `JOIN ... ON` separates join keys from `WHERE` filters, prevents accidental Cartesian products, and supports `LEFT JOIN` when optional matches are missing.",
      },
      {
        type: "code",
        label: "Legacy comma syntax (avoid in new queries):",
        rawSnippet:
          "SELECT o.id, c.name, o.amount\nFROM orders AS o, customers AS c\nWHERE o.customer_id = c.id\n  AND o.status = 'paid';",
      },
      {
        type: "code",
        label: "Preferred explicit INNER JOIN:",
        rawSnippet:
          "SELECT o.id, c.name, o.amount\nFROM orders AS o\nINNER JOIN customers AS c\n  ON o.customer_id = c.id\nWHERE o.status = 'paid';",
      },
      {
        type: "code",
        label: "Keep unmatched left-side rows with LEFT JOIN:",
        rawSnippet:
          "SELECT c.name, o.id AS order_id, o.amount\nFROM customers AS c\nLEFT JOIN orders AS o\n  ON c.id = o.customer_id;",
      },
    ],
    tags: ["join", "inner join", "left join", "on", "comma join", "multi-table"],
  },

  // ---------------------------------------------------------------------------
  // 3. Subqueries, Grouping & Aggregates (7 entries)
  // ---------------------------------------------------------------------------
  {
    id: "sqlite-f-subqueries-overview",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Understand Scalar, Row, and Table subqueries.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "Subqueries are nested `SELECT` statements classified by the shape of data they return:",
      },
      {
        type: "list",
        items: [
          "**Scalar subquery**: returns a single row and single column (usable in `SELECT` or `WHERE`).",
          "**Row subquery**: returns a single row with multiple columns (usable with tuple comparisons).",
          "**Table subquery**: returns multiple rows and columns (usable in `FROM`, `JOIN`, or `IN`).",
        ],
      },
      {
        type: "code",
        label: "Scalar subquery in SELECT:",
        rawSnippet:
          "SELECT name, salary,\n  (SELECT ROUND(AVG(salary), 2) FROM employees) AS company_avg\nFROM employees;",
      },
      {
        type: "code",
        label: "Row subquery comparing a tuple:",
        rawSnippet:
          "SELECT id, department, salary\nFROM employees\nWHERE (department, salary) = (\n  SELECT department, MAX(salary)\n  FROM employees\n  WHERE department = 'engineering'\n);",
      },
      {
        type: "code",
        label: "Table subquery in FROM:",
        rawSnippet:
          "SELECT department, avg_salary\nFROM (\n  SELECT department, ROUND(AVG(salary), 2) AS avg_salary\n  FROM employees\n  GROUP BY department\n) AS dept_stats\nWHERE avg_salary > 90000;",
      },
    ],
    tags: ["subquery", "scalar", "row subquery", "table subquery", "nested query"],
  },
  {
    id: "sqlite-f-subquery-where-avg",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Filter rows against an aggregate threshold using a `WHERE` subquery with `AVG()`.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "Aggregate functions cannot be called directly in a `WHERE` clause. Place `AVG()` inside a scalar subquery so `WHERE` compares each row against the computed benchmark.",
      },
      {
        type: "code",
        rawSnippet:
          "SELECT product_name, price\nFROM products\nWHERE price > (SELECT AVG(price) FROM products)\nORDER BY price DESC;",
      },
    ],
    tags: ["subquery", "where", "avg", "benchmark", "filter"],
  },
  {
    id: "sqlite-f-where-vs-having",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Filter individual rows with `WHERE` and grouped totals with `HAVING`.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "SQLite executes `WHERE` **before** `GROUP BY` to discard raw rows early, and executes `HAVING` **after** `GROUP BY` to filter aggregated group results.",
      },
      {
        type: "code",
        rawSnippet:
          "SELECT department, COUNT(*) AS active_staff, ROUND(AVG(salary), 2) AS avg_salary\nFROM employees\nWHERE active = 1\nGROUP BY department\nHAVING COUNT(*) >= 5\nORDER BY avg_salary DESC;",
      },
    ],
    tags: ["where", "having", "group by", "execution order", "filter"],
  },
  {
    id: "sqlite-f-group-by",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Summarize rows by one or more keys with `GROUP BY`.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "`GROUP BY` collapses rows sharing the same key values into a single summary row. Include every non-aggregated column from `SELECT` in `GROUP BY` so results stay deterministic across SQL dialects.",
      },
      {
        type: "code",
        rawSnippet:
          "SELECT region, status, COUNT(*) AS order_count, SUM(amount) AS total_amount\nFROM orders\nGROUP BY region, status\nORDER BY region, status;",
      },
    ],
    tags: ["group by", "aggregate", "count", "sum", "summary"],
  },
  {
    id: "sqlite-f-round-avg-group",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Format grouped averages cleanly with `ROUND(AVG(...), 2)`.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "Wrapping `AVG()` inside `ROUND(..., 2)` rounds floating-point averages to two decimal places for readable reports.",
      },
      {
        type: "code",
        rawSnippet:
          "SELECT category,\n  COUNT(*) AS item_count,\n  ROUND(AVG(price), 2) AS avg_price\nFROM products\nGROUP BY category\nORDER BY avg_price DESC;",
      },
    ],
    tags: ["round", "avg", "group by", "formatting", "decimals"],
  },
  {
    id: "sqlite-f-row-plus-aggregate",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Combine individual row values with group aggregates via a nested query.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "To compare each row against its group's aggregate (for example, variance from the department average) without losing row detail, join the table to a grouped subquery.",
      },
      {
        type: "code",
        rawSnippet:
          "SELECT e.employee_name, e.department, e.salary,\n  d.dept_avg,\n  ROUND(e.salary - d.dept_avg, 2) AS diff_from_avg\nFROM employees AS e\nINNER JOIN (\n  SELECT department, AVG(salary) AS dept_avg\n  FROM employees\n  GROUP BY department\n) AS d\n  ON e.department = d.department;",
      },
    ],
    tags: ["subquery", "aggregate", "join", "variance", "group by"],
  },
  {
    id: "sqlite-f-aggregates-null",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Aggregate values with `MAX`, `MIN`, `AVG`, `COUNT`, `COUNT(*)`, and `SUM` (and `NULL` rules).",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "Core SQLite aggregate functions ignore `NULL` values — with one key exception: `COUNT(*)` counts every row regardless of `NULL`s.",
      },
      {
        type: "list",
        items: [
          "`COUNT(*)` counts all rows in the group, including rows where columns are `NULL`.",
          "`COUNT(col)` counts only rows where `col` is not `NULL`.",
          "`SUM(col)`, `AVG(col)`, `MIN(col)`, and `MAX(col)` skip `NULL` values (returning `NULL` if every value is `NULL`).",
        ],
      },
      {
        type: "code",
        rawSnippet:
          "SELECT\n  COUNT(*) AS total_rows,\n  COUNT(discount) AS discounted_rows,\n  SUM(amount) AS total_amount,\n  ROUND(AVG(amount), 2) AS avg_amount,\n  MIN(amount) AS min_amount,\n  MAX(amount) AS max_amount\nFROM orders;",
      },
    ],
    tags: ["aggregate", "count", "sum", "avg", "min", "max", "null"],
  },

  // ---------------------------------------------------------------------------
  // 4. Date & Time Functions (SQLite) (5 entries)
  // ---------------------------------------------------------------------------
  {
    id: "sqlite-f-date-function",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Extract and shift calendar dates using SQLite's `DATE()` function.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "`DATE(timestring, modifier, ...)` normalizes timestamps to `YYYY-MM-DD` and applies chained modifiers such as `'-7 days'`, `'start of month'`, or `'+1 month'`.",
      },
      {
        type: "code",
        label: "Normalize timestamps and shift dates:",
        rawSnippet:
          "SELECT\n  DATE('now') AS today_utc,\n  DATE('now', '-7 days') AS seven_days_ago,\n  DATE('now', 'start of month') AS month_start,\n  DATE('2026-04-15', '+1 month', '-1 day') AS shifted_date;",
      },
    ],
    tags: ["date", "sqlite", "modifiers", "now", "start of month", "calendar"],
  },
  {
    id: "sqlite-f-strftime",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Format and extract date parts with `STRFTIME()`.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "`STRFTIME(format, timestring)` formats date/time strings using `%` specifiers and returns text. **Specifiers are case-sensitive**: `%m` is month (`01`–`12`), whereas `%M` is minute (`00`–`59`).",
      },
      {
        type: "table",
        caption: "Common SQLite STRFTIME format specifiers",
        headers: ["Specifier", "Output", "Example"],
        rows: [
          ["`%Y`", "4-digit year", "`2026`"],
          ["`%m`", "2-digit month (`01`–`12`)", "`04`"],
          ["`%d`", "2-digit day of month (`01`–`31`)", "`15`"],
          ["`%H`", "24-hour clock hour (`00`–`23`)", "`14`"],
          ["`%M`", "Minute (`00`–`59`)", "`35`"],
          ["`%S`", "Second (`00`–`59`)", "`09`"],
        ],
      },
      {
        type: "code",
        rawSnippet:
          "SELECT\n  STRFTIME('%Y-%m', created_at) AS year_month,\n  COUNT(*) AS events\nFROM audit_logs\nGROUP BY year_month\nORDER BY year_month;",
      },
    ],
    tags: ["strftime", "date", "time", "format", "year", "month", "sqlite"],
  },
  {
    id: "sqlite-f-filter-dates-where",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Filter ISO `YYYY-MM-DD` dates directly in `WHERE`.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "Because ISO-8601 strings (`YYYY-MM-DD` and `YYYY-MM-DD HH:MM:SS`) sort in chronological order, direct string comparisons work reliably in SQLite and allow indexes on the date column to be used.",
      },
      {
        type: "code",
        rawSnippet:
          "SELECT order_id, order_date, amount\nFROM orders\nWHERE order_date >= '2026-01-01'\n  AND order_date < '2026-04-01'\nORDER BY order_date;",
      },
    ],
    tags: ["date", "where", "iso-8601", "index", "comparison"],
  },
  {
    id: "sqlite-f-julianday-diff",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Calculate days between two dates using `JULIANDAY()`.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "`JULIANDAY()` converts a date or timestamp into a floating-point day count. Subtracting two `JULIANDAY()` values gives the exact elapsed duration in days (including fractional hours).",
      },
      {
        type: "code",
        rawSnippet:
          "SELECT ticket_id, opened_at, closed_at,\n  ROUND(JULIANDAY(closed_at) - JULIANDAY(opened_at), 1) AS days_open\nFROM support_tickets\nWHERE closed_at IS NOT NULL;",
      },
    ],
    tags: ["julianday", "date diff", "duration", "elapsed", "sqlite"],
  },
  {
    id: "sqlite-f-date-between",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Filter inclusive or excluded date ranges with `BETWEEN` and `NOT BETWEEN`.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "`BETWEEN` includes both boundary dates. For pure `YYYY-MM-DD` columns, `BETWEEN` is concise; for full timestamps (`YYYY-MM-DD HH:MM:SS`), prefer `>= start` and `< next_day` so times later on the end date are not missed.",
      },
      {
        type: "code",
        label: "Include a date range:",
        rawSnippet:
          "SELECT invoice_id, issued_date, total\nFROM invoices\nWHERE issued_date BETWEEN '2026-01-01' AND '2026-03-31';",
      },
      {
        type: "code",
        label: "Exclude a blackout window:",
        rawSnippet:
          "SELECT invoice_id, issued_date, total\nFROM invoices\nWHERE issued_date NOT BETWEEN '2026-12-24' AND '2026-12-31';",
      },
    ],
    tags: ["date", "between", "not between", "range", "filter"],
  },

  // ---------------------------------------------------------------------------
  // 5. Numeric & Arithmetic Operations (3 entries)
  // ---------------------------------------------------------------------------
  {
    id: "sqlite-f-round-modulo",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Round decimals with `ROUND()` and compute remainders with modulo (`%`).",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "`ROUND(value, digits)` rounds a floating-point number to the requested number of decimal places (default `0`). The modulo operator `%` returns the integer remainder of division.",
      },
      {
        type: "code",
        label: "Round calculated prices to 2 decimal places:",
        rawSnippet:
          "SELECT product_name,\n  ROUND(price * 1.23, 2) AS gross_price\nFROM products;",
      },
      {
        type: "code",
        label: "Find even IDs using modulo (%):",
        rawSnippet:
          "SELECT id, batch_code\nFROM shipments\nWHERE id % 2 = 0;",
      },
    ],
    tags: ["round", "modulo", "remainder", "numeric", "math"],
  },
  {
    id: "sqlite-f-arithmetic-precedence",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Use arithmetic operators and parentheses to control calculation order.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "SQLite evaluates `*` and `/` before `+` and `-`. Always wrap compound expressions in parentheses when addition or subtraction must run first.",
      },
      {
        type: "table",
        caption: "Core SQLite arithmetic operators",
        headers: ["Operator", "Operation"],
        rows: [
          ["`+`", "Addition"],
          ["`-`", "Subtraction"],
          ["`*`", "Multiplication"],
          ["`/`", "Division"],
        ],
      },
      {
        type: "code",
        rawSnippet:
          "SELECT item_name, unit_price, quantity, discount,\n  ROUND((unit_price * quantity) - discount, 2) AS net_total,\n  ROUND(((unit_price - cost) / unit_price) * 100.0, 1) AS margin_pct\nFROM order_items;",
      },
    ],
    tags: ["arithmetic", "operators", "precedence", "parentheses", "math"],
  },
  {
    id: "sqlite-f-int-vs-float-division",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Avoid truncated results from SQLite integer vs float division.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "In SQLite, dividing two integers performs **integer division** and drops the fractional remainder (`7 / 2` returns `3`). Make at least one operand a real number (`2.0`, `* 1.0`, or `CAST(col AS REAL)`) to get floating-point division (`3.5`).",
      },
      {
        type: "code",
        label: "Compare integer vs float division:",
        rawSnippet:
          "SELECT\n  7 / 2 AS int_division,\n  7 / 2.0 AS float_division,\n  ROUND(CAST(completed AS REAL) / total * 100, 1) AS completion_pct\nFROM sprint_metrics;",
      },
    ],
    tags: ["division", "integer", "float", "real", "cast", "precision", "sqlite"],
  },

  // ---------------------------------------------------------------------------
  // 6. Filtering, Sorting, Matching & Core Foundations (12 entries)
  // ---------------------------------------------------------------------------
  {
    id: "sqlite-f-aliases",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Rename columns and tables with `AS` aliases.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "Column aliases label calculated expressions in the output, while table aliases shorten multi-table joins. Use concise `snake_case` aliases so they never require quoting.",
      },
      {
        type: "code",
        rawSnippet:
          "SELECT c.name AS customer_name,\n  o.amount AS order_amount\nFROM customers AS c\nINNER JOIN orders AS o\n  ON c.id = o.customer_id;",
      },
    ],
    tags: ["alias", "as", "column alias", "table alias", "select"],
  },
  {
    id: "sqlite-f-like-wildcards",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Match text patterns using `LIKE` wildcards (`%` and `_`).",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "`LIKE` matches text patterns using two wildcards: `%` matches zero or more characters, and `_` matches exactly one character.",
      },
      {
        type: "paragraph",
        text: "**SQLite case-sensitivity note:** `LIKE` is case-insensitive for ASCII letters (`A`–`Z`) by default. Use `GLOB` (with `*` and `?`) when you need case-sensitive pattern matching.",
      },
      {
        type: "code",
        label: "Prefix, substring, and fixed-length matching with LIKE:",
        rawSnippet:
          "SELECT sku, product_name\nFROM products\nWHERE product_name LIKE 'pro%'\n  AND sku LIKE 'AB_2026';",
      },
    ],
    tags: ["like", "wildcards", "pattern", "percent", "underscore", "glob", "case-insensitive"],
  },
  {
    id: "sqlite-f-between",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Match inclusive numeric or text ranges with `BETWEEN`.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "`col BETWEEN low AND high` is shorthand for `col >= low AND col <= high` (inclusive on both ends). Negate it with `NOT BETWEEN`.",
      },
      {
        type: "code",
        rawSnippet:
          "SELECT product_name, price\nFROM products\nWHERE price BETWEEN 25 AND 100\nORDER BY price ASC;",
      },
    ],
    tags: ["between", "not between", "range", "where", "inclusive"],
  },
  {
    id: "sqlite-f-in",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Check membership against a list of values with `IN` and `NOT IN`.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "`IN (...)` replaces repetitive `OR` equality checks with a clean list or subquery. Watch out for `NULL` inside `NOT IN (...)`: if the list or subquery contains `NULL`, `NOT IN` returns zero rows because comparisons with `NULL` evaluate to unknown.",
      },
      {
        type: "code",
        rawSnippet:
          "SELECT order_id, status, amount\nFROM orders\nWHERE status IN ('paid', 'shipped', 'delivered')\n  AND country NOT IN ('AQ', 'XX');",
      },
    ],
    tags: ["in", "not in", "membership", "list", "where", "null"],
  },
  {
    id: "sqlite-f-limit",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Cap returned rows with `LIMIT` and paginate with `OFFSET`.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "`LIMIT n` stops output after `n` rows. Pair `LIMIT` with `ORDER BY` so the returned slice is deterministic, and add `OFFSET` to skip earlier pages.",
      },
      {
        type: "code",
        label: "Top 10 largest orders:",
        rawSnippet:
          "SELECT order_id, amount\nFROM orders\nORDER BY amount DESC\nLIMIT 10;",
      },
      {
        type: "code",
        label: "Page 2 (skip first 10 rows, return next 10):",
        rawSnippet:
          "SELECT order_id, amount\nFROM orders\nORDER BY amount DESC\nLIMIT 10 OFFSET 10;",
      },
    ],
    tags: ["limit", "offset", "pagination", "top n", "order by"],
  },
  {
    id: "sqlite-f-order-by-asc-desc",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Sort results by one or multiple columns with `ORDER BY ASC` and `DESC`.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "`ORDER BY` sorts rows ascending (`ASC`, the default) or descending (`DESC`). When multiple columns are listed, later columns break ties in earlier columns.",
      },
      {
        type: "code",
        rawSnippet:
          "SELECT department, employee_name, salary\nFROM employees\nORDER BY department ASC, salary DESC, employee_name ASC;",
      },
    ],
    tags: ["order by", "asc", "desc", "sorting", "multi-column"],
  },
  {
    id: "sqlite-f-is-null",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Check for missing values with `IS NULL` and `IS NOT NULL`.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "`NULL` represents an unknown or missing value, not zero or an empty string. Never write `= NULL` or `!= NULL` — those evaluate to unknown and match zero rows. Always use `IS NULL` or `IS NOT NULL`.",
      },
      {
        type: "code",
        rawSnippet:
          "SELECT ticket_id, assigned_to\nFROM support_tickets\nWHERE closed_at IS NULL\n  AND assigned_to IS NOT NULL;",
      },
    ],
    tags: ["null", "is null", "is not null", "missing values", "where"],
  },
  {
    id: "sqlite-f-booleans-three-valued",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Understand SQLite booleans and three-valued logic (`TRUE`, `FALSE`, `NULL`).",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "SQLite stores booleans as integers `1` (`TRUE`) and `0` (`FALSE`). Any comparison involving `NULL` (such as `NULL > 5`) evaluates to `NULL` (unknown), not `FALSE`, and `WHERE` only keeps rows where the condition evaluates to `TRUE`.",
      },
      {
        type: "code",
        label: "Filter boolean flags and handle NULL-safe boolean checks:",
        rawSnippet:
          "SELECT feature_key, is_enabled\nFROM feature_flags\nWHERE is_enabled IS TRUE\n  AND is_deprecated IS NOT TRUE;",
      },
    ],
    tags: ["boolean", "true", "false", "null", "three-valued logic", "is true"],
  },
  {
    id: "sqlite-f-and-or-not-precedence",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Combine filters safely with `AND`, `OR`, `NOT`, and parentheses.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "SQLite evaluates `NOT` first, then `AND`, then `OR`. Mixing `AND` and `OR` without parentheses often returns unintended rows — always group `OR` branches explicitly.",
      },
      {
        type: "code",
        rawSnippet:
          "SELECT order_id, status, priority, amount\nFROM orders\nWHERE (status = 'pending' OR status = 'review')\n  AND priority = 'high'\n  AND NOT archived;",
      },
    ],
    tags: ["and", "or", "not", "precedence", "parentheses", "where"],
  },
  {
    id: "sqlite-f-where-comparisons",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Filter rows with `WHERE` comparison operators.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "`WHERE` keeps only rows that satisfy your comparison predicates. SQLite supports both `!=` and `<>` for inequality.",
      },
      {
        type: "table",
        caption: "Standard SQLite comparison operators",
        headers: ["Operator", "Meaning"],
        rows: [
          ["`=`", "Equal to"],
          ["`!=` or `<>`", "Not equal to"],
          ["`<`", "Less than"],
          ["`<=`", "Less than or equal to"],
          ["`>`", "Greater than"],
          ["`>=`", "Greater than or equal to"],
        ],
      },
      {
        type: "code",
        rawSnippet:
          "SELECT order_id, status, amount\nFROM orders\nWHERE status <> 'cancelled'\n  AND amount >= 100;",
      },
    ],
    tags: ["where", "comparison", "operators", "equal", "not equal", "filter"],
  },
  {
    id: "sqlite-f-distinct",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Deduplicate query output with `SELECT DISTINCT`.",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "`SELECT DISTINCT` returns only unique combinations of all listed columns. When multiple columns follow `DISTINCT`, uniqueness applies to the entire tuple.",
      },
      {
        type: "code",
        label: "Unique values of one column:",
        rawSnippet:
          "SELECT DISTINCT country\nFROM customers\nORDER BY country;",
      },
      {
        type: "code",
        label: "Unique multi-column pairs:",
        rawSnippet:
          "SELECT DISTINCT country, city\nFROM customers\nORDER BY country, city;",
      },
    ],
    tags: ["distinct", "unique", "deduplicate", "select"],
  },
  {
    id: "sqlite-f-select-basics",
    subTopicId: "sqlite",
    trackId: "fundamentals",
    leadIn: "Read columns from a table with `SELECT ... FROM` (and avoid `SELECT *` in production).",
    language: "sql",
    blocks: [
      {
        type: "paragraph",
        text: "SQL (Structured Query Language) reads relational tables declaratively: `SELECT` chooses the output columns and `FROM` names the source table. Use `SELECT *` only for quick exploration; list explicit columns in saved queries so schema changes cannot break downstream code.",
      },
      {
        type: "code",
        label: "Quick table inspection:",
        rawSnippet: "SELECT *\nFROM products\nLIMIT 5;",
      },
      {
        type: "code",
        label: "Explicit column projection (recommended):",
        rawSnippet:
          "SELECT id, product_name, price\nFROM products;",
      },
    ],
    tags: ["select", "from", "basics", "sql", "columns", "star"],
  },
];

export const sqliteFundamentalsEntries: readonly KnowledgeEntry[] = z
  .array(KnowledgeEntrySchema)
  .parse(rawSqliteFundamentalsEntries);
