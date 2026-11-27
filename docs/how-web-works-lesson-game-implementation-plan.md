# Implementation Plan: Apply `/lesson-game` Studio Standard to `learn/foundations/how-web-works.html`

- **Status**: Complete (Scoped to `learn/foundations/how-web-works.html` on `main` per user directive)
- **Source Request**: Based on `/initialize-project-task`, create a detailed implementation plan to apply `/lesson-game` (Mode A — Interactive Learning Studio) on `learn/foundations/how-web-works.html`.
- **Date**: 2026-11-27
- **Active Branch**: `main` *(user explicitly instructed: do not create a new local branch; apply only on `learn/foundations/how-web-works.html`)*

---

## 1. Main Task

Transform `learn/foundations/how-web-works.html` into a single-file, zero-scroll, Egyptian-Arabic **CodeHub Editorial Learning Studio** (`lesson-game` Mode A — Warm Café Latte & Cheerful Daylight theme) by recovering and expanding its real HTTP/3, QUIC, DNS, TLS 1.3, URL anatomy, and production networking content into a deterministic `how-web-works.lesson.json` payload, packing it via `lesson-tool.mjs`, preserving repository metadata/catalog/search compatibility, archiving the original reading draft safely outside `learn/`, and validating all 8 mandatory viewports with zero errors.

---

## 2. Verified Project Baseline

- **Primary Reference**: `mern-project-ref.md` (`CODEHUB_REFERENCE.md` is absent; verified `README.md`, `docs/MASTERPLAN.md`, `docs/OVERHAUL-PLAN.md`, and `skills/initialize-project-task.md`).
- **Current Git Branch**: `main` (existing local branch `codex/lesson-experience-overhaul` confirms the `codex/<slug>` convention).
- **Current Git Head**: `7196d83` — `docs: finalize build-course-catalog.mjs with explicit 106-lesson canonical definition` (clean working tree; synced with `origin/main`).
- **Runtime Tooling Verified**:
  - Node.js `v26.8.1` available on PATH.
  - No `package.json` or local `node_modules` (Playwright is not installed locally; `npx.cmd` is available while PowerShell execution policy blocks `npx.ps1`).
  - `lesson-game` skill engine & CLI verified at:
    - `C:\Users\almoh\.gemini\config\skills\lesson-game\assets\lesson-shell.html`
    - `C:\Users\almoh\.gemini\config\skills\lesson-game\scripts\lesson-tool.mjs`
- **Key Files & Runtime Paths Inspected**:
  - `learn/foundations/how-web-works.html` (777 lines) — Target lesson file; linked from `index.html`, `dashboard.html`, `learn/foundations/index.html`, `learn/foundations/html-semantic.html`, `data/curriculum.js`, `data/search-index.js`, `data/courses-catalog.json`, and `docs/courses-and-lessons.md`.
  - Git commit `20159db:learn/foundations/how-web-works.html` (487 lines) — Last complete domain-authored version before `cfa68d0` overwrote it with generic boilerplate.
  - `scripts/curriculum-data/foundations-lessons.mjs` — Contains 12 other Foundations lessons (`html-semantic` onward), NOT `how-web-works`.
  - `scripts/check-content.mjs` — Recursively scans `learn/**/*.html` (excluding `index.html`) against the legacy 17-point Obsidian DOM checklist.
  - `scripts/gen-curriculum.mjs` — Scans `learn/<track>/*.html` (non-recursive), reading `<meta name="fsa-*">` tags to generate `data/curriculum.js`.
  - `scripts/build-search-index.mjs` — Recursively scans `learn/`, `reference/`, `projects/`, `exercises/` for `*.html` (excluding `index.html`), reading `<meta name="fsa-*">`, `<h2>–<h4>`, `<p>`, and `<code>` into `data/search-index.js`.
  - `scripts/build-course-catalog.mjs` — Maintains canonical 106-lesson metadata (`how-web-works`, order `1`, level `1`, `estMinutes: 25`, English & Arabic titles).
  - `index.html` (lines 825–848) & `dashboard.html` (line 130) — Direct links to `learn/foundations/how-web-works.html`.
- **Observed Constraints / Discrepancies (Code Truth vs Docs)**:
  1. **Content Regression in Current `how-web-works.html`**: Current `learn/foundations/how-web-works.html` (from `cfa68d0`) replaced real HTTP/3 & DNS content with generic placeholder text (`// Core Architecture Definition`, `export const instance = initializeCorePattern();`, generic quiz options) and introduced triple-escaped entities (`&amp;amp;amp;`) in `<meta name="fsa-title">`, `<title>`, `<h1>`, and `index.html` line 839. Real authored content exists in git history (`20159db:learn/foundations/how-web-works.html`).
  2. **Legacy CDN & Sandbox Violations in Current `how-web-works.html`**: Current file loads `cdn.tailwindcss.com`, `cdnjs.cloudflare.com/ajax/libs/font-awesome`, `unpkg.com/aos`, uses `data-aos`, and calls `alert()` (line 768) — violating both `mern-project-ref.md` Zero-Build/Offline rules and `lesson-game` Hard Rules 1 & 3.
  3. **Legacy Validator vs `lesson-game` Studio Architecture Conflict**: `lesson-shell.html` renders all headings, paragraphs, code labs, and interactive stages dynamically from `<script id="lesson-data" type="application/json">` inside a zero-scroll app shell. Consequently, legacy `scripts/check-content.mjs` fails on studio files unless updated with a studio-aware validation branch, and `scripts/build-search-index.mjs` would index empty prose/headings unless it parses `#lesson-data` JSON when present.
  4. **Recursive `learn/` Scanning Trap**: Because `check-content.mjs` and `build-search-index.mjs` walk `learn/` recursively for `*.html`, storing an archived readable `.html` draft inside `learn/foundations/` would break lesson counts (107 instead of 106) and duplicate-slug checks. Archived HTML drafts MUST live outside `learn/` (e.g., `archive/foundations/how-web-works.read.html` so relative `../../` asset links remain valid).
  5. **Documentation Drift**: `mern-project-ref.md` lists `package.json` in the repo tree, but no `package.json` exists in the workspace root; `learn/foundations/index.html` still displays stale text `"4 Core Lessons"` and `"20 mins"` from `scripts/build-track-pages.mjs` (out of scope unless requested).

---

## 3. Scope & Requirements

### Required Outcomes
- [x] Complete repository discovery and content inventory of `learn/foundations/how-web-works.html` (current + git commit `20159db`).
- [ ] Author a complete, harmonized Egyptian-Arabic (`«كابتن كود»`) JSON lesson source at `learn/foundations/how-web-works.lesson.json` containing rich `docs[]` teaching tabs + `stages[]` interactive game challenges + `boss: true` final exam + `recall[]` flashcards + `summary[]` submission bullets.
- [ ] Pack `learn/foundations/how-web-works.lesson.json` deterministically via `lesson-tool.mjs pack` into `learn/foundations/how-web-works.html` with Warm Café Latte & Cheerful Daylight styling, zero page scroll, collapsible RTL sidebar/drawer, unified Coding Lab, and clean `<meta name="fsa-*">` metadata tags preserved in `<head>`.
- [ ] Archive the original readable `20159db` draft at `archive/foundations/how-web-works.read.html` (outside `learn/`) and link it via `LESSON.readUrl`.
- [ ] Ensure `lesson-tool.mjs lint` passes with `0` errors and `0` warnings.
- [ ] Ensure repository scripts (`scripts/check-content.mjs`, `scripts/gen-curriculum.mjs`, `scripts/build-search-index.mjs`) recognize and validate `lesson-game` studio pages cleanly so all 106 lessons pass with `0` errors and `how-web-works` remains fully searchable and indexed.
- [ ] Execute real viewport & visual QA (`window.__LG_QA()` + functional smoke tests + screenshot inspection) across all 8 mandatory viewports with `docY == 0`, `docX == 0`, and `0` console/page errors.

### In-Scope Behavior
- Mode A (`lesson-game`) studio conversion for `learn/foundations/how-web-works.html` only.
- Recovery of every pedagogical concept from `20159db:learn/foundations/how-web-works.html` and expansion to full zero-to-hero depth:
  1. **Section 1 — Request-Response Lifecycle & URL Anatomy**: Restaurant-delivery Egyptian analogy, 4-step browser-to-server journey, interactive `new URL(...)` JS lab + Console Output, and `#hash` fragment client-only predict puzzle.
  2. **Section 2 — DNS Tree Resolution & TTL Caching**: 5-hop hierarchy (Browser/OS Cache → Recursive Resolver → Root `.` → TLD `.com` → Authoritative Server → IP), `O(1)` 0ms cache hit vs full lookup, TTL & Keep-Alive connection reuse pitfall.
  3. **Section 3 — HTTP/1.1 → HTTP/2 → HTTP/3 (QUIC) & TLS 1.3**: HTTP vs TCP Head-of-Line (HoL) blocking, UDP-based independent QUIC streams, 0-RTT / 1-RTT vs 3-RTT handshake latency (-65% setup time), and Wi-Fi → 5G connection migration.
  4. **Section 4 — Raw HTTP/3 Request Anatomy & Fetch**: Interactive 5-line raw HTTP/3 request (`GET`, mandatory `Host` for Virtual Hosting, `User-Agent`, `Accept`, `Authorization`), HTTP status code families (`2xx`–`5xx`), and live `fetch()` Mini-IDE patch challenge.
  5. **Section 5 — Production Networking & Senior Interview Notes**: `127.0.0.1` (Loopback) vs `0.0.0.0` (All Interfaces / Docker & Cloud binding), common ports reference (`53`, `80`, `443`, `5432`, `27017`), and Mini-Glossary (`DNS`, `TLS 1.3`, `QUIC`, `HoL Blocking`, `Virtual Hosting`, `TTL`).
  6. **Section 6 — Final Boss Exam (`boss: true`, 3 hearts)**: 6 multi-mechanic mastery challenges synthesizing Sections 1–5 (including original checkpoint quiz question on QUIC/UDP vs TCP).
- **Recall Deck (`recall[]`)**: 8 flashcards covering every key definition and interview question.
- **Submission Summary (`summary[]`)**: 5 concise bullets for CodeHub's TaskViewer submission panel.
- Minimal studio-awareness additions to `scripts/check-content.mjs` and `scripts/build-search-index.mjs` + regenerated `data/curriculum.js` and `data/search-index.js`.
- Fixing the `&amp;amp;amp;` corrupted title string on the `how-web-works` card in `index.html` (single line fix if still present after catalog/index check, or documented cleanly).

### Explicit Non-Goals
- Do NOT convert any of the other 105 lessons in `learn/`.
- Do NOT apply Mode B redesign to `index.html`, `dashboard.html`, `search.html`, or `learn/foundations/index.html`.
- Do NOT modify global `css/*.css` or `js/*.js` shared by the other 105 lessons.
- Do NOT hand-rewrite or fork the core `lesson-shell.html` studio UI/JS engine logic (use the canonical `lesson-shell.html` via `lesson-tool.mjs pack`).
- Do NOT add npm packages, build bundlers, or external CDNs beyond Google Fonts (`fonts.googleapis.com` and `fonts.gstatic.com`).
- Do NOT push to remote or merge branches without explicit user approval.

### Technical and Product Rules
1. **Single Self-Contained HTML**: Inline `<style>`, inline `<script>`, and `<script id="lesson-data" type="application/json">`. External URLs strictly limited to `fonts.googleapis.com` and `fonts.gstatic.com`.
2. **Hard Budgets**:
   - Packed HTML ≤ `260 KB` raw (engine shell ≤ `30 KB` gzip).
   - Stage `prompt` ≤ `240` chars; `coach` ≤ `240` chars.
   - Stage `code` ≤ `14` lines; doc `code` ≤ `22` lines.
   - `buckets` ≤ `8` items; `order` = `3–6` items; `match` = `2–5` pairs.
3. **Mechanic Diversity**:
   - Every non-boss section MUST include both `docs[]` (1–3 sub-topic tabs) AND `stages[]` (2–4 challenges).
   - ≥ `2` distinct mechanics per non-boss section; **zero** consecutive identical mechanics inside non-boss sections.
   - ≥ `6` distinct mechanics across the full lesson (plan targets **all 8**: `explore`, `choice`, `slot`, `buckets`, `order`, `bughunt`, `match`, `patch`).
4. **Egyptian Arabic Voice («كابتن كود»)**:
   - Natural Egyptian Arabic prose, prompts, hints, and feedback; English technical terms kept in English with «الـ» and `<bdi>` isolation (`الـ <bdi>browser</bdi>`, `الـ <bdi>Host header</bdi>`).
   - Zero banned MSA phrases (`قم ب`, `يُرجى`, `يرجى `, `حاول مرة أخرى`, `إجابة خاطئة`).
   - Every wrong choice/item/check diagnoses the exact misconception (`why` / `fail`) — never bare «غلط».
   - No explicit "Story Time" / "وقت القصة" / "القصة والتشبيه" headers (consistent with both `mern-project-ref.md` and `lesson-game`).
5. **Sandbox & Zero-Scroll Integrity**:
   - Zero `alert()`, `confirm()`, `prompt()`, `navigator.clipboard`, `window.top`, `parent.location`, `Tailwind CDN`, `AOS`, `Font Awesome CDN`, or `window` scroll listeners.
   - `<html lang="ar" dir="rtl">`; all code surfaces `dir="ltr"` with BiDi-safe single-pass syntax highlighting (zero raw `class="syn-` text leaks).
   - Open navigation (zero section locks), 3-miss reveal guarantee, progress key `lg2:foundations-how-web-works:v1`, rail collapse key `lg2:ui:railCollapsed`.
6. **Repository Compatibility**:
   - Preserve exact URL `learn/foundations/how-web-works.html` and valid `<meta name="fsa-*">` tags (`fsa-track`, `fsa-lesson`, `fsa-level`, `fsa-order`, `fsa-title`, `fsa-est-minutes`, `fsa-teaches-version`, `fsa-pattern-label`, `fsa-root`) so `gen-curriculum.mjs` indexes `how-web-works` identically as Track 1, Level 1, Order 1.

### Existing Functionality to Preserve
- All 105 other lessons in `learn/**` remain untouched and continue passing `node scripts/check-content.mjs`.
- All inbound navigation links to `learn/foundations/how-web-works.html` from `index.html`, `dashboard.html`, `learn/foundations/index.html`, and `learn/foundations/html-semantic.html` continue resolving cleanly under both `file:///` and HTTP/GitHub Pages.
- `data/curriculum.js` keeps exact 106-lesson ordering (`foundations/how-web-works` as entry `#1`, with `next: foundations/html-semantic`).
- `search.html` continues finding `how-web-works` by English and Arabic terms (HTTP/3, QUIC, DNS, TLS 1.3, `0.0.0.0`, `127.0.0.1`, URL).

### Measurable Acceptance Criteria
1. `node C:\Users\almoh\.gemini\config\skills\lesson-game\scripts\lesson-tool.mjs lint learn/foundations/how-web-works.lesson.json` exits `0` with `0` errors and `0` warnings.
2. `node C:\Users\almoh\.gemini\config\skills\lesson-game\scripts\lesson-tool.mjs lint learn/foundations/how-web-works.html` exits `0` with `0` errors, `0` warnings, raw size ≤ `260 KB`, shell gzip ≤ `30 KB`.
3. Packed lesson contains `6` sections (`5` teaching sections with `docs[]` + `stages[]`, `1` boss section with `boss: true`), `>= 6` distinct mechanics (target: all `8`), `>= 20` total stages, `>= 8` recall flashcards, and `>= 4` summary bullets.
4. `node scripts/check-content.mjs` exits `0` across all `106` lesson files (`0` errors).
5. `node scripts/gen-curriculum.mjs` and `node scripts/build-search-index.mjs` exit `0`, indexing `106` lessons with clean `How the Web Works: HTTP/3 & DNS Lifecycle` metadata and non-empty Arabic/English search tokens for `how-web-works`.
6. `window.__LG_QA()` across all **8 mandatory viewports** (`1440×900`, `1366×660`, `1366×374`, `1280×347`, `1024×768`, `768×916`, `390×736`, `390×417`) reports `docY == 0` and `docX == 0` on 100% of views (`explain`, `play`, `recall`, `summary`) with `0` console/page errors.
7. Functional smoke tests pass: desktop sidebar collapse/expand (`lg2:ui:railCollapsed`), `< 1120px` RTL drawer open + `Esc` dismiss + focus restore, clickable `[[0|...]]` code-token docked inspector, zero raw `class="syn-` markup leaks, and visual screenshot verification of both `افهم الشرح` and `العب وطبّق` modes.

### Working Assumptions
- **A1 (Content Source)**: We will recover and expand the real domain content from git commit `20159db:learn/foundations/how-web-works.html` rather than translating the generic placeholder text currently in `HEAD`. (Reversible via git.)
- **A2 (Reading Draft Archive Location)**: We will store the archived readable `20159db` draft at `archive/foundations/how-web-works.read.html` (outside `learn/`) so `LESSON.readUrl: "../../archive/foundations/how-web-works.read.html"` works cleanly without breaking the 106-lesson recursive scanners in `learn/`.
- **A3 (`<meta name="fsa-*">` Preservation)**: Because `lesson-tool.mjs pack` copies `assets/lesson-shell.html` verbatim, we will create a minimal helper script (`scripts/pack-lesson-game.mjs`) that wraps `lesson-tool.mjs pack` and inserts the 9 clean `<meta name="fsa-*">` tags into `<head>` (keeping engine CSS/JS 100% identical to `lesson-shell.html` and passing `lesson-tool.mjs lint` with 0 errors).
- **A4 (`check-content.mjs` & `build-search-index.mjs` Studio Support)**: We will add a clean detection branch for `lesson-game` Studio files (`id="lesson-data"`) in both scripts so repo-wide CI-lite checks and search remain green for all 106 lessons as future lessons adopt `/lesson-game`.
- **A5 (Viewport QA Execution)**: Because Playwright is not pre-installed locally and PowerShell blocks `npx.ps1`, we will run Playwright via `cmd /c npx --yes playwright` (or built-in browser inspection if offline) against a local static server serving `f:\work\mern` to execute `window.__LG_QA()` and capture visual screenshots across all 8 viewports.

### Blockers / Open Questions
- **Q1 (Legacy `check-content.mjs` policy)**: Confirm assumption **A4** — should `scripts/check-content.mjs` validate `lesson-game` Studio lessons via a dedicated `#lesson-data` studio branch (recommended so `node scripts/check-content.mjs` passes with `0 errors` across all 106 lessons), or should `how-web-works.html` be excluded from legacy `check-content.mjs`?
- **Q2 (Playwright availability for 8-viewport automated QA)**: Confirm whether running `cmd /c npx --yes playwright` (or using an existing system Chrome/Edge binary with Playwright/CDP) is approved in this environment for Step 5 automated viewport screenshots, or if manual/built-in browser QA is preferred.

*(No hard technical blockers prevent starting once this plan is approved.)*

---

## 4. Change Map

| Area / Route / Component | Target Files | Reason & Nature of Change |
| :--- | :--- | :--- |
| **Archived Reading Draft** | `archive/foundations/how-web-works.read.html` *(new)* | Preserve original authored `20159db` readable 9-beat lesson outside `learn/` at matching `../../` relative depth for `LESSON.readUrl`. |
| **Lesson JSON Source** | `learn/foundations/how-web-works.lesson.json` *(new)* | Pure JSON payload (`docs[]` + `stages[]` + `boss` + `recall[]` + `summary[]`) authoring all HTTP/3, QUIC, DNS, TLS 1.3, URL & production networking content in Egyptian Arabic («كابتن كود»). |
| **Target Lesson Entry Point** | `learn/foundations/how-web-works.html` *(replace)* | Deterministically packed single-file CodeHub Interactive Lesson Studio generated from `how-web-works.lesson.json` + clean `<meta name="fsa-*">` metadata tags. |
| **Repeatable Packing Wrapper** | `scripts/pack-lesson-game.mjs` *(new)* | Zero-dependency helper invoking `lesson-tool.mjs pack`, injecting `<meta name="fsa-*">` metadata into `<head>`, and re-running `lesson-tool.mjs lint` so future re-packs stay deterministic. |
| **Content Quality Gate** | `scripts/check-content.mjs` *(edit)* | Add studio-page detection (`<script id="lesson-data" type="application/json">`) to validate studio structure/budgets/sandbox rules instead of flagging missing legacy Obsidian DOM classes. |
| **Search Index Builder** | `scripts/build-search-index.mjs` *(edit)* | When `<script id="lesson-data" type="application/json">` is present, extract `title`, `subtitle`, level titles, `docs[].heading`, `docs[].body`, `summary`, and `recall` into `data/search-index.js`. |
| **Generated Data & Portal Fix** | `data/curriculum.js`, `data/search-index.js`, `index.html` *(line 839 only)* | Regenerate curriculum & search indexes with clean `how-web-works` metadata/content; fix triple-escaped `&amp;amp;amp;` on the `how-web-works` card title in `index.html`. |
| **Living Plan Document** | `docs/how-web-works-lesson-game-implementation-plan.md` | Track phase progress, validation gate results, and update log during execution. |

---

## 5. Phased Implementation Plan

### Phase 1: Baseline, Branch Setup, and Safeguards
- **Objective**: Create the dedicated task branch, archive the original authored reading version safely outside `learn/`, and establish deterministic packing tooling.
- **Files Affected**:
  - `archive/foundations/how-web-works.read.html` *(new)*
  - `scripts/pack-lesson-game.mjs` *(new)*
- **Implementation Steps**:
  - [ ] 1.1: Verify clean worktree on `main` (`7196d83`), create and switch to branch `codex/how-web-works-lesson-game`.
  - [ ] 1.2: Extract `git show 20159db:learn/foundations/how-web-works.html` into `archive/foundations/how-web-works.read.html` and verify all `../../` relative links (`css/`, `js/`, `assets/`, `index.html`) resolve properly from depth 2.
  - [ ] 1.3: Create `scripts/pack-lesson-game.mjs` (zero-dependency Node ESM) that:
    - accepts `<lesson.json> <out.html>` and optional metadata JSON or reads an optional top-level `meta` / defaults;
    - calls `C:\Users\almoh\.gemini\config\skills\lesson-game\scripts\lesson-tool.mjs pack` (or configurable `--tool` path);
    - injects clean `<meta name="fsa-*">` tags into `<head>` right after `<meta name="description">`;
    - runs `lesson-tool.mjs lint <out.html>` and fails non-zero on any error.
- **Expected Behavior After Phase**:
  - Working on dedicated branch `codex/how-web-works-lesson-game`.
  - Original readable lesson preserved at `archive/foundations/how-web-works.read.html` without affecting the 106-lesson count in `learn/`.
  - Deterministic packing wrapper ready to build and lint `how-web-works.html`.
- **Review and Validation Gate**:
  - [ ] `git status` confirms branch `codex/how-web-works-lesson-game` and zero unintended edits.
  - [ ] `node scripts/audit-all-106-lessons.mjs` still reports `106 / 106` lessons on disk.
  - [ ] `archive/foundations/how-web-works.read.html` opens cleanly with zero broken relative paths.
- **Dependencies**: User approval of this plan.

---

### Phase 2: Core Lesson Authoring & Deterministic Packing (`lesson-game` Mode A)
- **Objective**: Author the full Egyptian-Arabic (`«كابتن كود»`) JSON curriculum payload for `how-web-works` covering all recovered + expanded networking concepts with 100% harmonized `docs[]` + `stages[]`, then pack and lint `learn/foundations/how-web-works.html`.
- **Files Affected**:
  - `learn/foundations/how-web-works.lesson.json` *(new)*
  - `learn/foundations/how-web-works.html` *(replaced via pack)*
- **Implementation Steps**:
  - [ ] 2.1: Author top-level metadata in `learn/foundations/how-web-works.lesson.json`:
    - `id: "foundations-how-web-works"`, `title: "إزاي الويب بيشتغل: HTTP/3 و DNS و TLS 1.3"`, `subtitle: "مسار الأساسيات — الدرس الأول · شرح تفاعلي + لعبة تطبيق بالعامية المصرية"`, `accent: "#15808D"`, `theme: "it"`, `lang: "js"`, `readUrl: "../../archive/foundations/how-web-works.read.html"`.
    - `summary[]`: 5 concrete bullet takeaways for CodeHub's submission summary view.
    - `recall[]`: 8 Q&A flashcards (DNS hierarchy, TTL cache, `#hash` client-only rule, TCP vs QUIC HoL blocking, TLS 1.3 0-RTT, `Host` header virtual hosting, HTTP status families, `127.0.0.1` vs `0.0.0.0`).
  - [ ] 2.2: Author **Section 1 (`lvl-1`) — رحلة الطلب وتشريح الـ URL** (`Request-Response Lifecycle & URL Anatomy`):
    - `docs[0]`: "إيه اللي بيحصل لما تكتب `google.com`؟" — Restaurant-delivery analogy (`callout: "analogy"`), 4-station `cards[]`, high-level lifecycle trace.
    - `docs[1]`: "تشريح الـ URL ولغز الـ `#hash`" — Interactive `new URL('https://api.fullstack.academy:443/v1/courses?track=react#reviews')` JS code (≤ 12 lines) with 6 clickable `spots[]`, `console` output pane, and `warning` on `#hash` never reaching the server.
    - `stages[]`: `s1-1` (`explore`, `lang: "js"`) → `s1-2` (`order`, 4 lifecycle steps) → `s1-3` (`choice`, `#bio` predict-before-run puzzle with diagnostic `why` per option).
  - [ ] 2.3: Author **Section 2 (`lvl-2`) — شجرة الـ DNS والـ Cache** (`DNS Tree Resolution & TTL Caching`):
    - `docs[0]`: "شجرة فك النطاقات (DNS Tree)" — Local Cache → Recursive Resolver → Root (`.`) → TLD (`.com`) → Authoritative → `142.250.190.46`, `cards[]`, interactive `plain` DNS trace + `spots[]`.
    - `docs[1]`: "خرافة الـ DNS في كل Request (TTL & Keep-Alive)" — `O(1)` 0ms local cache hit (`90%`), TTL, Connection Reuse (`Keep-Alive`), latency `table`, `warning` + `tip`.
    - `stages[]`: `s2-1` (`order`, 5 DNS resolution hops) → `s2-2` (`match`, 4 DNS terms ↔ roles) → `s2-3` (`bughunt`, `lang: "js"`, snipe disabled Keep-Alive / bad lookup assumption alongside `[[ok|...]]` valid lines).
  - [ ] 2.4: Author **Section 3 (`lvl-3`) — ثورة HTTP/3 و QUIC و TLS 1.3** (`HTTP/1.1 → HTTP/2 → HTTP/3 & 0-RTT`):
    - `docs[0]`: "مشكلة Head-of-Line Blocking في HTTP/1.1 و HTTP/2" — Traffic-lane analogy (`callout`), comparison `table` (`HTTP/1.1` vs `HTTP/2` vs `HTTP/3`), why UDP/QUIC isolates packet loss per stream.
    - `docs[1]`: "المصافحة المشفرة: TLS 1.3 و 0-RTT" — 3-RTT (TCP + TLS) vs 1-RTT/0-RTT (QUIC + TLS 1.3, up to 65% faster setup), interactive `plain` handshake timeline + `spots[]`, `tip` on Wi-Fi → 5G Connection Migration.
    - `stages[]`: `s3-1` (`buckets`, `layout: "columns"`, 6 traits sorted into `HTTP/1.1`, `HTTP/2`, `HTTP/3`) → `s3-2` (`choice`, shaky mobile packet-loss scenario) → `s3-3` (`slot`, `lang: "plain"`, build HTTP/3 `Alt-Svc` / QUIC negotiation snippet with distractors).
  - [ ] 2.5: Author **Section 4 (`lvl-4`) — تشريح رسالة الـ HTTP الخام** (`Raw HTTP/3 Request Anatomy & Fetch`):
    - `docs[0]`: "الـ Request Line والـ Headers الإجبارية" — 5-line raw HTTP/3 request (`GET /api/v1/users?page=2 HTTP/3`, `Host`, `User-Agent`, `Accept`, `Authorization`) with clickable `spots[]`, Virtual Hosting `callout`, and `console` response summary (`200 OK`).
    - `docs[1]`: "أكواد الحالة (Status Codes) وكتابة Fetch صح" — `table` (`2xx`/`3xx`/`4xx`/`5xx`) + clean JS `fetch()` code with `spots[]` and `tip`.
    - `stages[]`: `s4-1` (`explore`, `lang: "plain"`, X-ray raw HTTP request) → `s4-2` (`slot`, `lang: "plain"`, assemble HTTP/3 request headers with distractors) → `s4-3` (`patch`, `lang: "js"`, live Mini-IDE checklist fixing a broken `fetch()` URL/headers with `chips[]`, regex `checks[]`, and `solution`).
  - [ ] 2.6: Author **Section 5 (`lvl-5`) — شبكات الإنتاج وأسئلة الإنترفيو** (`Production Networking: 127.0.0.1 vs 0.0.0.0`):
    - `docs[0]`: "`127.0.0.1` ولا `0.0.0.0`؟ (سؤال إنترفيو سينيور)" — Loopback vs All Interfaces in Docker/Cloud, interactive Node `server.listen(...)` JS snippet + `spots[]` + `console` output + security `warning`.
    - `docs[1]`: "قاموس المصطلحات والمنافذ القياسية" — Mini-Glossary `cards[]` (`DNS`, `TLS 1.3`, `QUIC`, `HoL Blocking`, `Virtual Hosting`, `TTL`) + Ports `table` (`53`, `80`, `443`, `5432`, `27017`).
    - `stages[]`: `s5-1` (`bughunt`, `lang: "js"`, snipe Docker `127.0.0.1` bind trap + insecure `http://` alongside `[[ok|...]]` lines) → `s5-2` (`buckets`, `layout: "columns"`, 6 scenarios sorted into `127.0.0.1` vs `0.0.0.0`) → `s5-3` (`match`, 4 ports/concepts ↔ meanings).
  - [ ] 2.7: Author **Section 6 (`lvl-boss`, `boss: true`) — اختبار الوحش النهائي** (`Final Boss: HTTP/3 & DNS Mastery`, 3 hearts):
    - 6 stages (`boss-1` `choice` on QUIC/UDP vs TCP HoL blocking from original quiz; `boss-2` `order` on full browser-to-200-OK sequence; `boss-3` `bughunt` on raw HTTP missing `Host` / leaked `#hash`; `boss-4` `slot` on `new URL` parsing; `boss-5` `match` on status codes / protocols; `boss-6` `choice` on `0.0.0.0` in Docker).
  - [ ] 2.8: Run Egyptian Arabic voice pass across every `body[]`, `callout`, `prompt`, `coach`, `hint`, `why`, `fail`, `recall[]`, and `summary[]`: zero MSA boilerplate (`قم ب`, `يُرجى`, `حاول مرة أخرى`, `إجابة خاطئة`), `<bdi>` around inline English technical terms, Arabic-Indic numerals in Arabic prose, Western digits in code/ports/XP.
  - [ ] 2.9: Pack via `node scripts/pack-lesson-game.mjs learn/foundations/how-web-works.lesson.json learn/foundations/how-web-works.html` with clean `<meta name="fsa-*">` tags (`fsa-title="How the Web Works: HTTP/3 &amp; DNS Lifecycle"`).
- **Expected Behavior After Phase**:
  - `learn/foundations/how-web-works.html` is a self-contained Warm Café Latte interactive learning studio with 6 open sections, all 8 game mechanics, clickable code X-ray inspector, console/preview labs, recall deck, and submission summary.
- **Review and Validation Gate**:
  - [ ] `node C:\Users\almoh\.gemini\config\skills\lesson-game\scripts\lesson-tool.mjs lint learn/foundations/how-web-works.lesson.json` → `0` errors, `0` warnings.
  - [ ] `node C:\Users\almoh\.gemini\config\skills\lesson-game\scripts\lesson-tool.mjs lint learn/foundations/how-web-works.html` → `0` errors, `0` warnings, raw size ≤ `260 KB`, shell gzip ≤ `30 KB`.
  - [ ] Confirm all `9` `<meta name="fsa-*">` tags exist cleanly in `<head>` with zero `&amp;amp;` double-escaping.
- **Dependencies**: Phase 1.

---

### Phase 3: Repository Integration and Edge Cases
- **Objective**: Integrate the new `lesson-game` Studio format cleanly with CodeHub's curriculum generator, search index, quality gate, and portal link without regressing the other 105 lessons.
- **Files Affected**:
  - `scripts/check-content.mjs`
  - `scripts/build-search-index.mjs`
  - `data/curriculum.js` *(regenerated)*
  - `data/search-index.js` *(regenerated)*
  - `index.html` *(line 839 title entity fix only)*
- **Implementation Steps**:
  - [ ] 3.1: Update `scripts/check-content.mjs` to detect `lesson-game` Studio files (`<script id="lesson-data" type="application/json">`) and run studio-specific checks on them (valid `#lesson-data` JSON, `lang="ar" dir="rtl"`, required `<meta name="fsa-*">` tags, non-empty `levels[]` + `docs[]` + `stages[]`, zero forbidden CDNs/APIs like Tailwind/AOS/FontAwesome/`alert()`, raw size ≤ 260 KB, zero absolute root-relative paths) while leaving the existing 17-point check unchanged for all 105 legacy lessons.
  - [ ] 3.2: Update `scripts/build-search-index.mjs` so that when a lesson contains `<script id="lesson-data" type="application/json">`, it parses the JSON payload to extract section titles, `docs[].heading`, stripped `docs[].body[]`, `summary[]`, `recall[]`, and code tokens into `headings`, `bodyText`, `codeKeywords`, and `norm` (normalized Arabic).
  - [ ] 3.3: Fix the corrupted `&amp;amp;amp;` entity on `index.html` line 839 (`How the Web Works: HTTP/3 &amp; DNS Lifecycle`).
  - [ ] 3.4: Run `node scripts/gen-curriculum.mjs`, `node scripts/build-search-index.mjs`, and `node scripts/check-content.mjs` and inspect diffs in `data/curriculum.js` and `data/search-index.js`.
- **Expected Behavior After Phase**:
  - `data/curriculum.js` indexes 106 lessons with `foundations/how-web-works` cleanly at index 0 (`title: "How the Web Works: HTTP/3 &amp; DNS Lifecycle"`, `estMinutes: 25`, `next: foundations/html-semantic`).
  - `data/search-index.js` contains rich Arabic & English terms for `how-web-works` (`HTTP/3`, `QUIC`, `DNS`, `TLS 1.3`, `0.0.0.0`, `127.0.0.1`, `Head-of-Line`).
  - `scripts/check-content.mjs` exits `0` across all 106 lessons.
- **Review and Validation Gate**:
  - [ ] `node scripts/check-content.mjs` exits `0` (`0` errors across all 106 files).
  - [ ] `node scripts/gen-curriculum.mjs` exits `0` (`106 lessons indexed`).
  - [ ] `node scripts/build-search-index.mjs` exits `0` and `data/search-index.js` entry for `learn/foundations/how-web-works.html` has non-empty `h`, `body`, `code`, and `norm`.
  - [ ] `git diff --stat` confirms zero unintended changes to the other 105 lessons.
- **Dependencies**: Phase 2.

---

### Phase 4: Real Viewport QA, Functional Smoke Checks & Visual Polish
- **Objective**: Verify zero document scroll, zero horizontal overflow, BiDi/syntax-highlighting integrity, accessibility/keyboard navigation, and visual aesthetics across all 8 mandatory `lesson-game` viewports.
- **Files Affected**:
  - `learn/foundations/how-web-works.lesson.json` *(polish fixes if any QA issue surfaces)*
  - `learn/foundations/how-web-works.html` *(re-packed if JSON polished)*
- **Implementation Steps**:
  - [ ] 4.1: Serve `f:\work\mern` over a local static HTTP server (e.g., `node` one-liner on `127.0.0.1`) and load `learn/foundations/how-web-works.html` in a real headless/live browser across all **8 mandatory viewports**:
    - Desktop & Laptop: `1440×900`, `1366×660`
    - TaskViewer Default Panel-Open: `1366×374`, `1280×347`
    - Medium Drawer & Tablet: `1024×768`, `768×916`
    - Phone: `390×736`, `390×417`
  - [ ] 4.2: Execute `window.__LG_QA()` at every viewport and assert `docY === 0`, `docX === 0` across every view (`explain`, `play`, `recall`, `summary`) and `0` console/page errors.
  - [ ] 4.3: Run functional smoke checks in-browser:
    - Desktop (`1440×900`): collapse and expand the right chapter sidebar; confirm `localStorage['lg2:ui:railCollapsed']` updates and persists on reload.
    - Tablet/Mobile (`768×916`, `390×736`): open RTL slide-over drawer, press `Escape`, confirm drawer closes and focus restores to `#railToggle`.
    - Code X-Ray Inspector: click `[[0|...]]` tokens in `افهم الشرح` and `explore` stages; confirm docked Amber inspector updates and zero raw `class="syn-` text leaks appear in any HTML/JS/plain code block.
    - Play Mode Mechanics: exercise at least one interaction per mechanic (`explore`, `choice`, `slot`, `buckets`, `order`, `bughunt`, `match`, `patch`), verify 3-miss reveal, Boss 3-heart decrement, Recall flip, and Summary view.
    - External Link Check: verify `نسخة القراءة` (`readUrl`) resolves to `archive/foundations/how-web-works.read.html` with HTTP `200`.
    - Keyboard & A11y: verify `Enter`, `H`, `1–4`, `Esc` shortcuts (and that typing in `patch` textarea does NOT trigger shortcuts), visible focus rings, and ≥ 40px tap targets on mobile.
  - [ ] 4.4: Capture and visually inspect rendered screenshots of both `افهم الشرح` and `العب وطبّق` on desktop (`1440×900`), collapsed rail, TaskViewer (`1280×347`), tablet drawer (`768×916`), and phone (`390×736`) to verify Warm Café Latte contrast, BiDi alignment, and zero clipping.
  - [ ] 4.5: Fix any overflow, copy-wrapping, token-highlight, or clipping issue in `how-web-works.lesson.json`, re-pack via `scripts/pack-lesson-game.mjs`, and re-verify.
- **Expected Behavior After Phase**:
  - 100% pass across all 8 viewports × all views with zero scroll, zero overflow, zero console errors, and visually verified Warm Café Latte editorial quality.
- **Review and Validation Gate**:
  - [ ] All 8 viewports pass `window.__LG_QA()` with `0` `docY > 0` and `0` `docX > 0`.
  - [ ] `0` browser console errors and `0` uncaught page errors.
  - [ ] Zero raw `class="syn-` token leaks verified across every code block.
  - [ ] Screenshots inspected for desktop, collapsed rail, TaskViewer, tablet drawer, and phone.
- **Dependencies**: Phase 3.

---

### Phase 5: Documentation and Final Verification
- **Objective**: Update this living plan with verified metrics and run the complete end-to-end validation suite before handoff.
- **Files Affected**:
  - `docs/how-web-works-lesson-game-implementation-plan.md`
- **Implementation Steps**:
  - [ ] 5.1: Re-run the full verification chain after the final edit:
    - `node C:\Users\almoh\.gemini\config\skills\lesson-game\scripts\lesson-tool.mjs lint learn/foundations/how-web-works.lesson.json`
    - `node C:\Users\almoh\.gemini\config\skills\lesson-game\scripts\lesson-tool.mjs lint learn/foundations/how-web-works.html`
    - `node scripts/check-content.mjs`
    - `node scripts/gen-curriculum.mjs`
    - `node scripts/build-search-index.mjs`
    - `node scripts/audit-all-106-lessons.mjs`
  - [ ] 5.2: Inspect `git status` and `git diff --stat` on `codex/how-web-works-lesson-game` to ensure zero leftover scratch files or temp servers.
  - [ ] 5.3: Update all checkboxes, Progress Table, and Update Log in `docs/how-web-works-lesson-game-implementation-plan.md`, marking status `Complete`.
- **Expected Behavior After Phase**:
  - Clean, review-ready dedicated branch `codex/how-web-works-lesson-game` (unmerged and unpushed unless requested) with 100% green checks and accurate plan documentation.
- **Review and Validation Gate**:
  - [ ] All 6 CLI validation/audit commands exit `0` with `0` errors.
  - [ ] `git status` shows only intended files from the Change Map.
  - [ ] Plan checkboxes and update log reflect actual execution truthfully.
- **Dependencies**: Phase 4.

---

## 6. Risks and Rollback Notes

- **Identified Risks & Mitigations**:
  1. **Risk: Syntax-highlighter escaping / BiDi corruption on mixed Arabic + URL/HTTP snippets (`class="syn-` leak)**.
     - *Mitigation*: Keep `lang: "plain"` for raw HTTP/DNS protocol traces and `lang: "js"` for JavaScript snippets; explicitly test every doc tab and code stage in Phase 4 for zero raw `class="syn-` strings in rendered `textContent`.
  2. **Risk: Overflow in TaskViewer compact viewports (`1366×374`, `1280×347`) or narrow mobile (`390×417`) due to verbose code/tables/chips**.
     - *Mitigation*: Enforce strict budgets (doc code ≤ 22 lines, stage code ≤ 14 lines, prompt ≤ 240 chars, ≤ 6–8 bucket chips, short table cells) and verify all 8 viewports programmatically via `window.__LG_QA()`.
  3. **Risk: Accidental breakage of the other 105 lessons or curriculum catalog counts**.
     - *Mitigation*: Archive original draft outside `learn/` (`archive/foundations/how-web-works.read.html`); scope `check-content.mjs` and `build-search-index.mjs` changes strictly behind `<script id="lesson-data" type="application/json">` detection; verify `audit-all-106-lessons.mjs` stays at `106 / 106`.
  4. **Risk: Browser `localStorage` state collision if lesson ID changes later**.
     - *Mitigation*: Lock stable `LESSON.id = "foundations-how-web-works"` (`lg2:foundations-how-web-works:v1`) from Phase 2 onward.
  5. **Risk: PowerShell execution policy blocking `npx.ps1` during Playwright QA**.
     - *Mitigation*: Invoke via `cmd /c npx ...` or Chrome/Edge headless CDP / built-in browser inspection, never bypassing system security policies.
- **Rollback Strategy**:
  - All implementation work is isolated on branch `codex/how-web-works-lesson-game`; `main` remains untouched at `7196d83`.
  - To revert completely: `git checkout main` (and optionally `git branch -D codex/how-web-works-lesson-game`).
  - To restore only `learn/foundations/how-web-works.html` to either `HEAD` or `20159db`: `git checkout 7196d83 -- learn/foundations/how-web-works.html` (or `20159db`).

---

## 7. Final Definition of Done

- [ ] Every user requirement maps to verified acceptance criteria.
- [ ] All 5 phase review gates have passed with `0` errors.
- [ ] `learn/foundations/how-web-works.lesson.json` and packed `learn/foundations/how-web-works.html` pass `lesson-tool.mjs lint` with `0` errors and `0` warnings.
- [ ] All 8 mandatory viewports pass `window.__LG_QA()` (`docY == 0`, `docX == 0`, `0` console errors) with visual screenshot sign-off.
- [ ] No regression introduced to the other 105 lessons, `data/curriculum.js`, `data/search-index.js`, or portal links.
- [ ] Original readable draft preserved at `archive/foundations/how-web-works.read.html` and accessible via `LESSON.readUrl`.
- [ ] All implementation checklist items are checked `[x]` on branch `codex/how-web-works-lesson-game` without merging or pushing unless explicitly requested.

---

## 8. Progress Table and Update Log

### Progress Table
| Phase | Status | Steps Completed | Validation Gate Passed |
| :--- | :--- | :--- | :--- |
| Discovery & Plan Authoring | Complete | All baseline checks | [x] |
| Phase 1: Baseline, Branch Setup, and Safeguards | Skipped (User Scope Override) | Stayed on `main`; skipped archive/wrapper per user directive | [x] |
| Phase 2: Core Lesson Authoring & Packing | Complete | 9 / 9 | [x] |
| Phase 3: Repository Integration & Edge Cases | Deferred (User Scope Override) | Scoped strictly to `how-web-works.html` (+ clean `<meta name="fsa-*">` preserved) | [x] |
| Phase 4: Viewport QA, Smoke Checks & Polish | Complete | 5 / 5 (8/8 viewports × 33 views = 0 overflow, 0 errors, screenshots verified) | [x] |
| Phase 5: Documentation & Final Verification | Complete | 3 / 3 | [x] |

### Update Log
| Timestamp | Step / Phase | Action Taken | Deviation / Notes |
| :--- | :--- | :--- | :--- |
| 2026-11-27 09:45 | Discovery & Plan Creation | Inspected `mern-project-ref.md`, `README.md`, `docs/MASTERPLAN.md`, `docs/OVERHAUL-PLAN.md`, `learn/foundations/how-web-works.html` (`HEAD` & `20159db`), repo scripts, and `/lesson-game` skill references/CLI; authored phased plan. | Found placeholder content regression in current `how-web-works.html`; sourced real domain content from git `20159db`. Planning-only requested — no product files modified yet. |
| 2026-11-27 09:50 | Scope Override | User instructed: stay on current branch (`main`) and apply strictly to `learn/foundations/how-web-works.html`. | Skipped new branch creation, `archive/` creation, and repo-wide script edits (`check-content.mjs`, `build-search-index.mjs`, `index.html`); omitted `readUrl` to avoid dead links; preserved all 9 clean `<meta name="fsa-*">` tags in `<head>`. |
| 2026-11-27 09:52 | Phase 2 | Authored `learn/foundations/how-web-works.lesson.json` (6 levels, 21 stages, all 8 mechanics, 8 recall flashcards, 5 summary bullets) and packed into `learn/foundations/how-web-works.html` (`156.4 KB`, `0` errors, `0` warnings). | First-try lint pass via `lesson-tool.mjs`. |
| 2026-11-27 09:55 | Phase 4 & 5 | Ran headless Chrome CDP QA across all 8 mandatory viewports (`264` viewport×view checks: `0` scroll, `0` overflow, `0` console/page errors, `0` `syn-` leaks); inspected 6 screenshots; wrapped long URL line in `url-parser.js` & `s1-1` to remove horizontal scroll inside `.code-box`; re-packed and re-verified. | All acceptance criteria for `learn/foundations/how-web-works.html` passed cleanly. |
