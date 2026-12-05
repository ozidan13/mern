# CodeHub MERN — `/lesson-game` Conversion & v4.0 Studio Guide

- **Last Updated**: `2026-12-05` (All Phases 1–10 Complete — `/lesson-game` v4.0 Dark Midnight Blueprint 3D Studio Across All 106 Lessons)
- **Repository Root**: `F:\work\mern`
- **Active Git Branch**: `main` *(STAY on `main` — NEVER create a new local branch)*
- **Overall Progress**: **`106 / 106` lessons (`2,168` interactive stages, `1,115` doc tabs, `213` bespoke 3D scenes, `106` `trace` stages, `848` recall cards) rebuilt on `/lesson-game` v4.0 Dark Midnight Blueprint 3D Studio, packed (`208.3–245.7 KB`), depth-audited (`0` errors / `0` warnings), indexed (`data/curriculum.js` + `data/search-index.js`), and Chrome CDP QA verified (`10,176 / 10,176` viewport×view checks)** across all 8 tracks!

> **How to use this document with another AI**: Provide this file together with the `/lesson-game` skill (`C:\Users\almoh\.gemini\config\skills\lesson-game\SKILL.md`). It contains the exact verified repository state, every phase's completion matrix, non-negotiable quality rules, already-built helper scripts, hard-won bug workarounds, and exact next actions so work continues seamlessly with zero duplicated effort.

---

## 1. Executive Summary & Current State Snapshot

The CodeHub MERN platform (`F:\work\mern`) has **106 canonical lessons** across **8 tracks**. Each lesson is being converted into a **full, standalone, self-contained `/lesson-game` Mode A interactive learning studio** (`<slug>.lesson.json` source + packed `<slug>.html` runtime) in **pure Egyptian Arabic («كابتن كود»)** with **no summarization** — every lesson must serve as a complete reference so a student does not need external resources.

### Track-by-Track Status (Verified on Disk `2026-12-05` — v4.0 Dark Midnight Blueprint 3D Studio)

| Track | Path | Lessons | Docs / Stages | 3D Scenes / Trace | Packed HTML Size | Depth Audit & 4-VP Chrome QA |
|---|---|---:|---:|---:|---:|---|
| 1. Foundations | `learn/foundations/` | 16 / 16 | `160` / `325` | `32` / `16` | `215.9–230.3 KB` | PASS (`0` err/warn · `1,536` checks) |
| 2. React 19 | `learn/react/` | 18 / 18 | `180` / `366` | `36` / `18` | `208.3–226.3 KB` | PASS (`0` err/warn · `1,728` checks) |
| 3. Node.js 24 | `learn/nodejs/` | 14 / 14 | `140` / `284` | `28` / `14` | `217.7–227.4 KB` | PASS (`0` err/warn · `1,344` checks) |
| 4. Express.js 5 | `learn/express/` | 14 / 14 | `140` / `278` | `29` / `14` | `208.3–226.2 KB` | PASS (`0` err/warn · `1,344` checks) |
| 5. MongoDB 8 | `learn/mongodb/` | 10 / 10 | `115` / `205` | `20` / `10` | `225.3–245.7 KB` | PASS (`0` err/warn · `960` checks) |
| 6. PostgreSQL 18 | `learn/postgresql/` | 10 / 10 | `118` / `208` | `20` / `10` | `226.7–244.5 KB` | PASS (`0` err/warn · `960` checks) |
| 7. Prisma 7 | `learn/prisma/` | 10 / 10 | `115` / `208` | `20` / `10` | `222.7–239.7 KB` | PASS (`0` err/warn · `960` checks) |
| 8. Architecture | `learn/architecture/` | 14 / 14 | `147` / `294` | `28` / `14` | `221.4–243.0 KB` | PASS (`0` err/warn · `1,344` checks) |
| **TOTAL** | **`learn/*/`** | **106 / 106** | **`1,115` / `2,168`** | **`213` / `106`** | **`208.3–245.7 KB`** | **`106/106` Depth PASS · `10,176` Chrome Checks** |

### Phase 8 Completion Summary (Verified `2026-11-30`)
- Fixed `b6-3` in `learn/architecture/system-design-case-studies.lesson.json` (removed inner `[req.body.id]` brackets inside `[[0|...]]` marker).
- Authored full standalone `learn/architecture/performance-tuning.lesson.json` (`20` stages, `8/8` mechanics, `8` recall cards, `5` summary bullets, `0` lint errors/warnings).
- Ran `pack-and-audit-track.mjs architecture` → **`14 / 14` PASS** (`allGood: true`, `0` JSON/HTML lint errors or warnings, `9` clean `fsa-*` metas each, `0` `&amp;amp;`).
- Ran `qa-track.mjs architecture` → **`3,640 / 3,640` checks PASS** across all 8 viewports (`allClean: true`, `badCount: 0`, `synLeaks: []`, `errors: []`) and visually verified desktop + mobile screenshots (`architecture-01-explain.png`, `architecture-02-play.png`, `architecture-mobile.png`).

---

## 2. Phase Breakdown, Status & Dependencies

### Phase 0 — Environment, Baseline & Architecture Plan (`DONE`)
- **Outputs**:
  - Verified Node.js `v26.8.1`, Windows PowerShell 5.1, Headless Chrome (`C:/Program Files/Google/Chrome/Application/chrome.exe`), and Git global `safe.directory` for `F:/work/mern`.
  - Created implementation baseline doc: `F:\work\mern\docs\how-web-works-lesson-game-implementation-plan.md`.
- **Do NOT redo.**

### Phases 1–3 — Foundations (16), React (18), Node.js (14) (`DONE & PUSHED in 3de0ccc`)
- **48 lessons** fully converted, linted, Chrome QA verified across all 8 viewports (`12,024 / 12,024` viewport×view checks), visually inspected via screenshots, and committed + pushed to `origin/main` in commit `3de0ccc`.
- **Do NOT touch or re-author.**

### Phases 4–7 — Express.js (14), PostgreSQL (10), Prisma (10), MongoDB (10) (`DONE & VERIFIED LOCALLY — Uncommitted`)
All **44 lessons** in these 4 tracks are **100% complete** on disk (`.lesson.json` + packed `.html` with 9 clean `<meta name="fsa-*">` tags, `0` `readUrl`, `0` `&amp;amp;`, `0` lint errors, `0` lint warnings, `8/8` mechanics, and `100%` passing 8-viewport Chrome CDP QA + visual screenshot verification).

- **Express.js (`learn/express/`, 14/14, `2,928 / 2,928` Chrome QA)**:
  - `hello-express`, `middleware`, `rest-crud`, `routing-params`, `request-response`, `error-handling-express`, `validation-sanitization`, `authentication`, `authorization-rbac`, `file-uploads`, `api-pagination`, `rate-limiting-security`, `deployment-production`, `api-documentation`.
- **PostgreSQL (`learn/postgresql/`, 10/10, `2,688 / 2,688` Chrome QA)**:
  - `relational-model`, `sql-syntax-data-types`, `joins-relations`, `indexes-query-planner`, `transactions-concurrency`, `jsonb-hybrid-patterns`, `subqueries-ctes`, `triggers-stored-procedures`, `connection-pooling`, `security-backup-pg`.
- **Prisma (`learn/prisma/`, 10/10, `2,664 / 2,664` Chrome QA)**:
  - `what-is-an-orm`, `schema-modeling`, `migrations-lifecycle`, `crud-queries`, `relations-filtering`, `transactions-batching`, `raw-queries`, `middleware-extensions`, `performance-optimization`, `production-deployment`.
- **MongoDB (`learn/mongodb/`, 10/10, `2,640 / 2,640` Chrome QA)**:
  - `document-model`, `crud-operations`, `schema-design`, `indexes-performance`, `aggregation-pipeline`, `schema-validation`, `mongoose-odm`, `transactions-acid`, `sharding-replication`, `backup-security`.

> **CRITICAL RULE**: Do **NOT** re-author, re-pack, or re-QA any file in `foundations`, `react`, `nodejs`, `express`, `postgresql`, `prisma`, or `mongodb`. They are finished. Keep their working-tree changes intact for commit/push in Phase 9.

---

### Phase 8 — Architecture Track (`learn/architecture/`, 14 Lessons) (`DONE & VERIFIED`)

All **14 lessons** in `learn/architecture/` (`280` interactive stages, `8` recall cards per lesson, all `8/8` mechanics) are complete and verified:
- `request-lifecycles`, `layered-architecture`, `clean-architecture`, `auth-security-deep-dive`, `caching-redis`, `realtime-websockets`, `message-queues`, `microservices-monolith`, `api-gateway`, `event-driven-architecture`, `system-design-case-studies`, `performance-tuning`, `observability-monitoring`, `ci-cd-devops`.
- **Task 8.1 (`DONE`)**: Fixed `b6-3` in `learn/architecture/system-design-case-studies.lesson.json` (removed inner `[req.body.id]` brackets inside `[[0|...]]` marker) → `0` errors, `0` warnings.
- **Task 8.2 (`DONE`)**: Authored full standalone `learn/architecture/performance-tuning.lesson.json` (`20` stages across V8 JIT/Hidden Classes, Generational Heap/GC/TypedArrays, Libuv Threadpool/`monitorEventLoopDelay`/Workers, `--cpu-prof`/Clinic.js/Three-Snapshot Leak Diff, and `k6`/`autocannon` P95/P99 + Keep-Alive + `stream.pipeline`) → `0` errors, `0` warnings.
- **Task 8.3 (`DONE`)**: Ran `pack-and-audit-track.mjs architecture` → **`14 / 14` PASS** (`allGood: true`, `0` errors, `0` warnings, `9` clean `fsa-*` metas each).
- **Task 8.4 (`DONE`)**: Ran `qa-track.mjs architecture` → **`3,640 / 3,640` checks PASS** across all 8 viewports (`allClean: true`, `badCount: 0`, `synLeaks: []`, `errors: []`) and visually inspected desktop + mobile screenshots.

---

### Phase 9 — Repository Integration, Script Compatibility & Git Commit/Push (`DONE`)

1. **Task 9.1 — Repo Scripts Compatibility & Index Regeneration (`DONE`)**:
   - Updated `scripts/check-content.mjs` with a `/lesson-game` Mode A validation branch checking `lang="ar" dir="rtl"`, `fsa-*` meta count (`>= 8`), zero `&amp;amp;`, zero unauthorized external URLs, valid `#lesson-data` JSON, boss level presence, `docs[]` tabs, `recall[]`, and `summary[]`. Ran `node scripts/check-content.mjs` → **106 files scanned, 0 errors, 0 warnings (`PASSED`)**.
   - Updated `scripts/build-search-index.mjs` to parse `<script id="lesson-data">` for Mode A studio lessons so searchable headings, Arabic prose, `recall[]`, and code keywords are fully indexed (replacing empty DOM tags), and decoded `&amp;` in titles. Ran `node scripts/build-search-index.mjs` → **`117` documents indexed into `data/search-index.js`**.
   - Ran `node scripts/gen-curriculum.mjs` → **`106` lessons indexed into `data/curriculum.js`** with triple-escaped `&amp;amp;amp;` entities cleaned up.
2. **Task 9.2 — Git Commit & Push Remaining 5 Tracks (`DONE`)**:
   - Staged, committed, and pushed all 58 newly converted lessons (`express`, `postgresql`, `prisma`, `mongodb`, `architecture` — 116 lesson `.lesson.json`/`.html` files), updated repo scripts/indexes (`scripts/check-content.mjs`, `scripts/build-search-index.mjs`, `data/curriculum.js`, `data/search-index.js`), and this guide directly on branch `main` → `origin/main`.

### Phase 10 — Global Top Header Removal (`<header class="topbar">`) Across All 106 Lessons (`DONE`)

- Removed `<header class="topbar" id="topbar"></header>` and its `50px` / `42px` grid row from `.app` across all **106** packed HTML lessons via `repack-no-header-all.mjs` (`grid-template-rows: minmax(0,1fr)`).
- Relocated `#railToggle` cleanly into `.ws-heading` (for Explain/Play sections, Recall, and Summary views) so desktop sidebar collapse/expand and mobile drawer opening continue to work identically.
- Relocated compact progress + XP (`done/total · XP`) to `.rail-head` and `#navRecall` / `#navSummary` buttons to `.rail-foot`.
- Preserved all `9` clean `<meta name="fsa-*">` tags per file (`0` `&amp;amp;`).
- Re-verified: `lesson-tool.mjs lint` (`0` errors, `0` warnings across all 106 HTMLs), `node scripts/check-content.mjs` (`106` files `PASSED`), Headless Chrome 8-viewport QA (`26,584 / 26,584` checks with `0` overflow and `0` console/page errors), visual screenshot checks (`desktop-explain.png`, `desktop-play.png`, `mobile-drawer.png`), and pushed all 106 updated HTMLs + this guide to `origin/main`.

### Phase 11 — Permanent Headerless Standard in `/lesson-game` Skill & Export to `F:\work\SKILLS` (`DONE`)

- Updated master `C:\Users\almoh\.gemini\config\skills\lesson-game\assets\lesson-shell.html` to permanently remove `<header class="topbar" id="topbar"></header>`, `$top`, and the `50px`/`42px` grid row, keeping `#railToggle` inside `.ws-heading`, `.rail-xp` inside `.rail-head`, and `#navRecall` / `#navSummary` in `.rail-foot`.
- Verified master shell via `lesson-tool.mjs lint` (`0` errors).
- Updated `C:\Users\almoh\.gemini\config\skills\lesson-game\SKILL.md` to document the **Headerless Standard** (`.app` single-row grid `minmax(0,1fr)`, no `<header class="topbar">`, and `readUrl` deprecated).
- Exported the updated `lesson-game` skill folder to `F:\work\SKILLS\lesson-game\` and committed/pushed `F:\work\SKILLS` (`ozidan13/myskills`) to `origin/main`.

---

## 3. Existing Tooling & Reusable Scripts (Do Not Reinvent)

- **Skill Instructions**: `C:\Users\almoh\.gemini\config\skills\lesson-game\SKILL.md`
  - Schema & Mechanics: `C:\Users\almoh\.gemini\config\skills\lesson-game\references\mechanics.md`
  - Egyptian Arabic Voice: `C:\Users\almoh\.gemini\config\skills\lesson-game\references\egyptian-voice.md`
  - Content Mapping: `C:\Users\almoh\.gemini\config\skills\lesson-game\references\content-mapping.md`
- **Canonical Engine & CLI**:
  - Shell template: `C:\Users\almoh\.gemini\config\skills\lesson-game\assets\lesson-shell.html`
  - Pack/Lint CLI: `C:\Users\almoh\.gemini\config\skills\lesson-game\scripts\lesson-tool.mjs`
- **Reusable Project Scratch Scripts** (in `C:\Users\almoh\.gemini\antigravity\brain\691904cf-081c-4e74-80ce-4366797139a3\scratch\`):
  - `pack-and-audit-track.mjs <track>`: Automatically extracts/preserves the 9 `<meta name="fsa-*">` tags (even falling back to `git show HEAD:...` if missing), runs `lesson-tool.mjs lint` on `.lesson.json`, packs safely using function replacers, re-runs `lesson-tool.mjs lint` on `.html`, and audits `slot`, `<bdi>`, integer `level.num`, `8/8` mechanics, and `&amp;amp;`.
  - `qa-track.mjs <track>`: Spins up a local HTTP server + headless Chrome DevTools Protocol (zero npm dependencies, uses Node 26 native `WebSocket` & `fetch`), runs `window.__LG_QA()` across all 8 viewports on every lesson in the track, checks for `syn-` text leaks and console/page errors, and captures desktop + mobile screenshots.

---

## 4. Lesson-Game Skill Rules & Critical Pitfalls Learned

Follow every rule below when editing `system-design-case-studies.lesson.json` or authoring `performance-tuning.lesson.json`:

1. **Full Standalone Depth (Zero Summarization)**:
   - 6 sections: `levels[0..4]` (`num: 1..5` as **integers**, never `"01"`) with `2–3` rich `docs[]` tabs + `3` `stages[]` each; `levels[5]` (`num: 6, "boss": true`) with `4–5` challenging stages (`19–20` stages total).
   - Include **all 8 mechanics** at least once: `explore`, `choice`, `slot`, `buckets`, `order`, `bughunt`, `match`, `patch`.
   - Include `7–8` `recall[]` flashcards and `5` `summary[]` bullets. Omit `"readUrl"`.
   - Every section includes `docs[].body[]`, contextual `callout` (`analogy` | `tip` | `warn`), `table` or `cards[]`, realistic `filename` + interactive `code` + `spots[]`, and `console[]` where helpful.
2. **Escape / Regex / Parser Pitfalls Discovered in Earlier Tracks**:
   - **`$` Replacement Bug in `lesson-tool.mjs pack`**: `lesson-tool.mjs`'s built-in `String.prototype.replace(..., replacementString)` treats `$'`, `$$`, `$&`, `$1` in JSON as regex replacement directives and can corrupt `#lesson-data` JSON. **Always pack via `pack-and-audit-track.mjs <track>`** (which uses arrow-function replacers `() => ...`).
   - **Never put `]` inside `[[id|...]]` markers**: Both `explore` and `bughunt` match `/\[\[([^|\]]+)\|([^\]]*)\]\]/g`. An inner array literal like `[req.body.id]` or `[98, 97]` breaks the marker (this caused the 1 error in `system-design-case-studies.lesson.json`).
   - **1-to-1 `slot` placeholders**: Never repeat `[[0]]` twice in `slot.code`; `[[0]]`, `[[1]]`, ... must match `answer.length` strictly 1-to-1 or runtime crashes with `Cannot read properties of undefined (reading 'v')`.
   - **`<bdi>` / HTML Isolation Boundaries**: `lesson-shell.html` HTML-escapes (`esc()`) `prompt`, `coach`, `hint`, `why`, `recall`, `summary`, `options[].t`, `items`, `pairs`, `bugs`, `spots`, `checks`. **NEVER** put `<bdi>` or HTML tags inside those fields. Use `<bdi>`, `<code>`, `<strong>` **only** inside `docs[].body[]`, `callout.text`, `tip`, `warning`, `cards[].desc`, and `table.rows`.
   - **Pure Egyptian Arabic («كابتن كود») & Forbidden Substrings**: No `قم ب`, `يُرجى`, `يرجى `, `حاول مرة أخرى`, `إجابة خاطئة`, `أحسنت! الإجابة صحيحة`. Even accidental substrings of `قم ب` (such as `رقم بـ`) trigger lint warnings — write `رقم عبر` instead.
   - **Patch Mechanics Schema**: Always provide `start`, `chips[]`, `checks[]` (each with `{ "regex" | "notRegex": "...", "fail": "..." }`), and `solution` (verified to pass all `checks[]`).
   - **Code Line Budget**: Keep code lines `<= 68` rendered characters so horizontal overflow (`docX`) stays `0` on mobile viewports.
3. **PowerShell 5.1 & Windows Environment Tips**:
   - PowerShell 5.1 does not support `&&`; chain commands with `; if ($LASTEXITCODE -eq 0) { ... }`.
   - Avoid bash heredocs or nested inline quote escaping; pipe clean Node scripts via `@' ... '@ | node`.
   - Never run `npx.ps1`/`npm.ps1` (blocked by execution policy); invoke `node` directly.

---

## 5. Maintenance & Future Additions Notes

All **106 / 106 lessons (`1,115` doc tabs, `2,168` stages, `213` Three.js 3D scenes, `106` `trace` mechanics, `848` recall cards)** across all **8 tracks** run on `/lesson-game` v4.0 **Dark Midnight Blueprint 3D Studio** (`<html lang="ar" dir="ltr" data-layout="wide" data-theme="dark">`) and are verified across `scripts/audit-v4-depth.mjs --all` (`0` errors, `0` warnings), `scripts/check-content.mjs` (`106` files, `17` checks `PASSED`), `scripts/gen-curriculum.mjs`, `scripts/build-search-index.mjs` (`117` docs), and Headless Chrome 4-viewport QA (`scripts/qa-v4-chrome.mjs --all`, `10,176 / 10,176` checks). For any future new lesson or curriculum update:
1. Author or edit `<slug>.lesson.json` following Section 4, `C:\Users\almoh\.gemini\config\skills\lesson-game\SKILL.md`, and `references/blueprint-stage.md`.
2. Pack & audit using `node scripts/pack-v4-lessons.mjs --track <track>`, `node scripts/audit-v4-depth.mjs --track <track>`, and `node scripts/qa-v4-chrome.mjs --track <track>`.
3. Refresh indexes & quality gate with `node scripts/gen-curriculum.mjs`, `node scripts/build-search-index.mjs`, and `node scripts/check-content.mjs`.
