# ADR-0002: Safe Tokenized Code Renderer, Static CSP Headers & Privacy Anonymization Guard

- **Status**: Accepted
- **Date**: 2026-12-28
- **Last Updated**: 2026-12-30 (added private repository non-disclosure allowlist and local static plate CSP note)
- **Related Spec**: `docs/specs/about-me.md`

## Context
Although `about-me` has no backend, user login, or database, it introduces three security and privacy boundaries that must hold strictly:
1. **XSS & Syntax Highlighting Boundary**: The Knowledge Base renders code blocks, inline code pills (operators, flags, comments), and runnable examples (`AC-8`). Using HTML-string syntax highlighters with `dangerouslySetInnerHTML` risks XSS if future notes include `<script>`, HTML snippets, or malformed markup (especially in the `IT Security` topic).
2. **CSP & Theme Pre-Hydration Boundary**: Strict HTTP security headers (`AC-11`) must work without breaking Next.js static route pre-rendering, Tailwind CSS v4 styles, `next/font/google` self-hosted fonts, local hero imagery, or Light/Dark flash-free initialization.
3. **Employer Anonymization, PII Exclusion & Private Repository Non-Disclosure Boundary**: The real employer name, personal phone number, personal email address, CV GDPR clause, and any link or reference to the stakeholder's private skills repository must appear zero times anywhere in source files, metadata, tests, or built HTML (`AC-2`).

## Decision
1. **Zero-`dangerouslySetInnerHTML` Tokenized React Renderer (`<CodeBlock>`)**:
   - Represent syntax-highlighted lines as typed arrays of `CodeToken` objects (`kind: "plain" | "keyword" | "string" | "number" | "operator" | "flag" | "comment" | "identifier" | "command" | "punctuation" | "pill"`) inside `src/contracts/code-token.ts`.
   - Render every token strictly as escaped JSX `<span>` / `<code>` elements styled via semantic OKLCH CSS tokens from `globals.css`. Zero HTML strings, zero `highlight.js`/`rehype-raw`, zero `dangerouslySetInnerHTML` anywhere in `src/`.
   - Copy-to-clipboard derives the raw snippet text directly from `entry.rawSnippet` (or joined line tokens) via `navigator.clipboard.writeText(...)` with explicit error/fallback handling and accessible `aria-live="polite"` status feedback (`Copied`).
2. **Static-Compatible CSP & Security Headers in `next.config.ts`**:
   - Configure `headers()` on `/:path*` with:
     - `X-Content-Type-Options: nosniff`
     - `Referrer-Policy: strict-origin-when-cross-origin`
     - `X-Frame-Options: DENY`
     - `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()`
     - `Content-Security-Policy` composed with:
       - `default-src 'self'`
       - `script-src 'self' 'unsafe-inline'` (see trade-off below)
       - `style-src 'self' 'unsafe-inline'`
       - `img-src 'self' data:` (permits local hero banner, local `agensi-plate-*.png` architectural plates, and inline SVG archival paper-grain textures; zero external image hotlinking)
       - `font-src 'self'` (fonts self-hosted by `next/font/google`)
       - `connect-src 'self'`
       - `object-src 'none'`
       - `base-uri 'self'`
       - `form-action 'none'`
       - `frame-ancestors 'none'`
       - `upgrade-insecure-requests` **only** when `process.env.VERCEL === "1"` so local `http://127.0.0.1` / `http://localhost` Playwright runs against `next start` are never broken by forced HTTPS upgrades.
   - Load pre-hydration Light/Dark theme resolution via a tiny external static file `public/theme-init.js` mounted with `<Script src="/theme-init.js" strategy="beforeInteractive" />` in `src/app/layout.tsx`, avoiding inline `dangerouslySetInnerHTML` theme scripts.
   - Restrict `localStorage` usage strictly to the single key `"phxphoenix-theme"` holding only `"light" | "dark"`. Validate strictly on read and wrap access in `try/catch` for restricted browsers.
3. **Outbound Link Hygiene & Domain Allowlist**:
   - Route external links through a shared `<ExternalLink>` primitive that enforces `https://` protocol checks, `target="_blank"`, and `rel="noopener noreferrer"`.
   - Centralize canonical public destinations in `src/lib/site-config.ts`: `https://agensi.io/creators/phxphoenix` plus the 4 live `https://agensi.io/skills/*` pack URLs, `https://github.com/phxphoenix`, `https://github.com/phxphoenix/about-me`, and the public LinkedIn profile.
4. **Automated Privacy, Anonymization & Private-Repo Guard Without Plaintext Leaks**:
   - Implement `src/__tests__/privacy-and-security-guard.test.ts` scanning `src/`, `docs/`, and (when built) `.next/server/app/` HTML output to assert:
     - Zero `mailto:` / `tel:` links, zero email patterns (excluding bare `@phxphoenix` handle which has no domain), zero phone-number patterns, and zero GDPR consent phrases.
     - Strict `github.com` URL allowlist permitting only `https://github.com/phxphoenix` and `https://github.com/phxphoenix/about-me` (blocking links to any private repository without embedding its slug in plaintext), plus optional SHA-256 hash comparison hooks for private denylist terms (employer name, PII, private repo slug) so plaintext sensitive strings are never committed to Git.
     - Zero occurrences of `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `eval(`, `new Function`, or `target="_blank"` missing `rel="noopener noreferrer"`.

## Alternatives Considered
1. **Per-Request Nonce CSP via Next.js Middleware (`proxy.ts` / `middleware.ts`)**:
   - *Pros*: Eliminates `'unsafe-inline'` from `script-src`.
   - *Cons*: Forces dynamic server rendering (`ƒ Dynamic`) for every route so Next.js can rewrite nonces per request, breaking static pre-rendering (`AC-11`) and adding unnecessary edge compute latency on a read-only personal site.
   - *Why rejected*: Combined with zero untrusted input, zero `dangerouslySetInnerHTML`, zero third-party scripts, `object-src 'none'`, `base-uri 'self'`, `connect-src 'self'`, and `form-action 'none'`, static `script-src 'self' 'unsafe-inline'` balances real XSS defense against Next.js static HTML hydration without dynamic SSR overhead.
2. **Runtime Syntax Highlighting (`shiki` / `prismjs` / `highlight.js`)**:
   - *Pros*: Automatic lexing of arbitrary languages.
   - *Cons*: Adds large client bundles, often outputs raw HTML strings requiring `dangerouslySetInnerHTML`, or requires build-time AST pipelines for only 1–2 seed entries per topic.
   - *Why rejected*: Typed `CodeToken[]` arrays deliver crisp editorial highlighting with zero XSS risk, zero extra bundle weight, and inline pill precision matching `AC-8`.

## Consequences
- **Positive**: Structurally immune to HTML-injection bugs in technical/security notes, zero third-party network beacons, flash-free Light/Dark toggle, verifiable security headers on both `next start` and Vercel, and automated privacy/hygiene CI checks without committing sensitive strings.
- **Trade-offs & Risks**: `script-src 'self' 'unsafe-inline'` is slightly less strict than nonce-based CSP, mitigated by zero dynamic HTML generation, zero external scripts, zero user-supplied data persistence, and `sdlc-secops` auditing at `T3` + `high` effort. If a future feature ever adds user input or backend APIs, migrate immediately to nonce-based CSP via a new ADR.
- **Compliance / Guardrails**:
  - Playwright E2E (`S6`) asserts live HTTP security headers against `next start` on `/`, `/skills`, `/sdlc`, and `/knowledge`.
  - `src/__tests__/privacy-and-security-guard.test.ts` runs in the Vitest suite and fails build/QA on any regression.
  - `sdlc-secops` audits `next.config.ts`, `public/theme-init.js`, `<CodeBlock>`, `<ExternalLink>`, and lockfile dependencies with mandatory `T3` + `high` floor (`S1` marked `risk: "high"`).
