# `/lesson-game` v4.0 Masterpiece Upgrade — Exact Protocol Explorer Blueprint 3D Edition (Three.js + GSAP)

> **Reference Single Source of Truth:** Live pixel-level & stylesheet extraction of [Protocol Explorer](https://protocol-explorer-alpha.vercel.app/) (`/assets/index-CZLM215n.css` verbatim tokens, dimensions, transitions, `@keyframes`, and Light/Dark screenshots)
> **Target Skill:** `C:\Users\almoh\.gemini\config\skills\lesson-game\`
> **Core Directive:** Replicate Protocol Explorer's **exact 4-zone layout, pixel dimensions, spacing, typography, Dark Midnight Blueprint default theme (white theme hidden, lesson title landed cleanly on the right), and smooth micro-interactions** — upgraded with **Three.js (`OrthographicCamera` + crisp `EdgesGeometry` 3D hardware models)** and **GSAP (`3.12.5` camera, packet flight, arrival shockwaves, and UI transitions)** while preserving **Egyptian Arabic + English mixing («كابتن كود»)** and all **9 tactile game mechanics** with zero multi-language bloat.

---

## Part 1 — Deep Analysis of Protocol Explorer (`protocol-explorer-alpha.vercel.app`)

### 1.1 Design Philosophy: "Interactive Technical Blueprint"

Protocol Explorer succeeds visually because it refuses to look like a generic dark-mode SaaS app or a noisy WebGL game. Instead, it treats software education like a **precision CAD / engineering blueprint**:

| Design Dimension | How Protocol Explorer Does It | Why It Works Pedagogically |
| :--- | :--- | :--- |
| **Surface Geometry** | Flat `1px` framed panels, sharp radii (`0px–3px`, subtle `7px` on buttons), L-shaped reticle corner brackets (`.corner.tl/tr/bl/br`) framing focal zones. | Eliminates decorative noise so the student's eyes go immediately to the moving data and structural relationships. |
| **Shadow & Blur Discipline** | Almost zero drop shadows on panels; shadows appear *only* on floating overlays (`stage-controls`, modals). Only one subtle `backdrop-filter: blur(2px)` on modal backdrops. | Prevents visual muddiness and keeps frame rates locked at 60fps even on low-end student laptops. |
| **Color Token Inversion** | Every single color is defined as semantic tokens on `:root` (Light Blueprint `#fdfdfe` paper / `#0032a0` cobalt ink) and cleanly remapped in-place under `:root[data-theme="dark"]` (`#0b1020` midnight navy / `#afc4f2` periwinkle ink). | Zero duplicated CSS rules; switching between daylight reading and night study is instant and harmonious. |
| **Semantic Phase Colors** | Every color carries meaning, never decoration: **Active/Primary Blue** (`#1f5fe0`), **Request/Warning/ICE Amber** (`#f8b900`), **Secure/Success Mint-Green** (`#00a86b` / `#00ef98`), **TLS/Transport Cyan** (`#0fb9cb`), **Media/Async Violet** (`#7656e0`), **Drop/Error Crimson** (`#d6404c`). | Students internalize the lifecycle of a system at a glance — e.g., watching an amber unencrypted handshake turn into emerald encrypted traffic. |
| **Zero-Scroll 100vh Shell** | `html, body { height: 100%; overflow: hidden; }` with bounded internal scroll panes and animated CSS Grid track collapse (`0.46s cubic-bezier(.4, 0, .2, 1)`) for **Sidebar Collapse** and **Diagram-Only Focus Mode**. | The student never loses the diagram while reading the explanation; the explanation and visualization stay locked side-by-side at all times. |

---

### 1.2 The "3D" Secret: Pure Isometric Vector SVG (Zero WebGL, Zero Three.js)

The most important technical discovery from inspecting Protocol Explorer's live DOM is:

> **`canvasCount = 0`. There is NO WebGL, NO Three.js, NO Spline, and NO external 3D bundle.**

The entire "3D" experience is engineered using **one crisp inline `<svg>` scene** built on a clean 5-layer stack:

1. **Blueprint Grid Layer**: Subtle isometric background grid giving instant spatial depth without visual clutter.
2. **Lanes Layer (`g.lanes`)**: Dashed isometric network paths (`stroke-dasharray: 6 5`, `stroke-width: 2`). Inactive links remain quiet/muted; active hops thicken slightly (`2.4px`), light up in the step's semantic color, and animate marching dashes (`@keyframes lane-flow`) strictly in the direction of flow.
3. **Pulse & Shadow Layer (`g.pulse-layer`)**: Soft isometric ground shadows and radial arrival pulses when a node receives or processes data.
4. **Isometric 3D Node Layer (`g.node`)**: Unified 2:1 isometric line-art hardware/component icons (Laptops, Routers, Server Racks, Databases, Cloud) with crisp `<text>` labels and IP/endpoint subtitles.
5. **Packet & Contextual Callout Layers (`g.packet-layer`, `g.note-layer`)**:
   - Traveling payload tokens (glowing dot + crisp floating pill badge + optional padlock icon for encrypted/authenticated hops).
   - In-scene micro-callouts anchored directly above the active node (e.g., an animated URL bar flipping from globe → green padlock, or an amber pill `CHECK WHO MAY ANNOUNCE` over a router).

#### Why Pure Isometric SVG Is 10× Better Than WebGL for `/lesson-game`
- **Infinite vector sharpness**: Code, IPs, URLs, and Arabic/English labels stay razor-sharp at every zoom level and DPI.
- **Tiny footprint**: Adds only **~5–7 KB gzipped** to our single-file HTML studio (vs. 150–600 KB for Three.js), keeping `/lesson-game` strictly offline-capable and well under the `260 KB` single-file budget.
- **Iframe & sandbox bulletproof**: Runs reliably inside CodeHub's `TaskViewer.tsx` iframe on weak school/student machines with zero WebGL context loss.
- **Native accessibility & interactivity**: Every node is a real DOM `<g>` / `<button>` target — enabling click-to-inspect and direct interactive game challenges (`trace` mechanic) with zero raycasting math.

---

### 1.3 Animation & Camera Choreography Philosophy

Protocol Explorer does **not** give users free 3D orbit controls — and that is a deliberate pedagogical masterpiece:

1. **Guided Cinematic `viewBox` Camera (Attention Direction)**
   - Free orbit lets beginners get lost or rotate the diagram upside down.
   - Instead, the engine interpolates the SVG's `viewBox` per beat using smooth cubic-out easing (`cubic-bezier(.16, 1, .3, 1)`):
     - Zoom into the initiating actor (e.g., Client typing a URL) →
     - Pull back smoothly to frame both `from` and `to` nodes as the payload travels →
     - Zoom into the receiving actor as it processes →
     - Zoom out to full topology overview at completion so the learner sees the whole mental map.
2. **Contrast-Driven Attention (Quiet Background, Loud Active Hop)**
   - Non-participating branches stay visibly dim while the active link marches and pulses.
   - Example from WebRTC: during live media streaming, packets flow rapidly along the direct P2P path while the Signalling & STUN servers stay visibly dim — proving *"the server sees none of it"* visually without needing a paragraph of theory.
3. **Learner-Paced Transport Controls**
   - `Prev (<)`, `Play / Pause / Replay`, `Step`, `Reset`, and `Speed (0.5× / 1× / 1.5× / 2×)`.
   - Motion is **causal, never decorative**, and cleanly snaps under `prefers-reduced-motion: reduce`.

---

### 1.4 Pedagogical Architecture: Triple-Abstraction Synchronization

Protocol Explorer teaches complex systems by keeping **three mental models synchronized to the exact same step index**:

```
┌─────────────────────────────────────────────────────────────────────────┐
│  1. SPATIAL MODEL (3D Isometric Diagram)                                │
│     "WHERE does data live, move, branch, or get blocked?"               │
├─────────────────────────────────────────────────────────────────────────┤
│  2. TEMPORAL MODEL (Auto-Generated Swimlane Sequence Diagram)           │
│     "IN WHAT EXACT ORDER do actors talk, wait, and respond?"            │
├─────────────────────────────────────────────────────────────────────────┤
│  3. FORENSIC MODEL (Live Trace Log + Deep Layer/Payload Inspector)      │
│     "WHAT IS ACTUALLY INSIDE the request, packet, query, or state?"     │
└─────────────────────────────────────────────────────────────────────────┘
```

**And here is the gap Protocol Explorer leaves open — which `/lesson-game` ALREADY solves:**
Protocol Explorer is **watch-and-inspect only** (zero coding labs, zero active recall, zero hands-on challenges, zero diagnostic misconception feedback). By fusing Protocol Explorer's **Triple-Abstraction 3D Blueprint Stage** directly into `/lesson-game`'s **Editorial Studio + 8 Game Mechanics + Egyptian Arabic «كابتن كود» voice**, we get something better than either one alone:

> **See it alive in 3D → Understand it in Egyptian Arabic → Inspect the real code/payload → Build & debug it yourself in tactile games!**

---

## Part 2 — Adaptation Strategy for `/lesson-game` (Egyptian Arabic + English Mixing)

### 2.1 What We Adopt, Adapt, and Intentionally Skip

| Feature from Protocol Explorer | Decision | Exact Design for `/lesson-game` v3.0 |
| :--- | :---: | :--- |
| **Pure Isometric 3D Vector SVG + 12 Hardware/CS Icons** | **ADOPT** | Built-in 12-icon 3D isometric catalog (`browser`, `client`, `router`, `server`, `db`, `api`, `cloud`, `shield`, `cache`, `queue`, `dom`, `worker`) rendered cleanly inside `Explain` mode (`docs[].scene`) and `trace` challenges. |
| **Guided `viewBox` Camera + Marching-Ant Lanes + Traveling Packet Cards + Node Pulses + In-Scene Badges** | **ADOPT** | Smooth `requestAnimationFrame` `viewBox` framing + directional dashed links + animated payload cards (with optional padlock) + arrival pulses + floating callout badges over active nodes. |
| **Dual View (`NETWORK 3D` ↔ `SEQUENCE` Swimlane)** | **ADOPT** | Both views auto-render from the **exact same `scene` JSON** — zero duplicate authoring! |
| **Live Flow Trace + Deep Forensic Inspector Modal** | **ADOPT & ADAPT** | Compact live trace strip docked below the stage; clicking any inspectable step opens a clean **Forensic Inspector** (proportional layer bar + decoded layer cards + raw payload/code/hex) tailored not only for networking packets, but also **HTTP/REST/GraphQL, Express middleware, MongoDB pipelines, React renders, JS Event Loop ticks, and SQL execution**. |
| **Transport Bar (`Play/Pause/Replay`, `Step`, `Prev`, `Reset`, `0.5×–2×`) + Stage Focus Mode** | **ADOPT** | Compact control dock right on the Blueprint Stage + 1-click **`تكبير المشهد`** (Focus Mode) that expands the 3D stage full-bleed with a live synced Egyptian-Arabic narration bar! |
| **Light/Dark Theme Token Inversion** | **ADOPT & ADAPT** | Keep **CodeHub Warm Café Latte Daylight** (`#E7DEC8` / `#F1E9D7` / `#15808D`) as the primary default, and add a 1-click **Midnight Blueprint Dark Mode** toggle (`#0B1020` / `#0F1628` / `#38BDF8` / `#00EF98`) persisted in `lg2:ui:theme`. |
| **Command Palette (`Ctrl+K`) + Keyboard Shortcuts (`?`)** | **ADOPT** | Instant jump across sections, sub-topics, and challenges (`Ctrl+K`) + crisp keyboard shortcut sheet (`?`), reusing the existing single modal slot (Law L9). |
| **Active-Step ↔ Code Line Spotlight** | **NEW FUSION** | Optional `step.codeLine` highlights the exact line inside the doc's `.coding-lab` while the 3D animation hits that beat! |
| **Interactive 3D Challenge Mechanic (`trace`)** | **NEW FUSION** | 9th optional mechanic: paused 3D isometric diagram where the learner clicks the exact target 3D node where data/execution goes next — animating the hop live on success! |
| **22-Language i18n Menu** | **SKIP** | Explicitly omitted. Strictly **Egyptian Arabic («كابتن كود») + English technical terms (`<bdi>`)**. Zero localization boilerplate. |
| **76px Global Topbar** | **SKIP** | Preserve `/lesson-game`'s **Headerless Single-Row Standard** (`.app { grid-template-rows: minmax(0,1fr) }`) so CodeHub's short TaskViewer iframe (`1366×374`, `1280×347`) never loses vertical space. |

---

### 2.2 Preserving Egyptian Arabic + English Mixing («كابتن كود»)

Every new 3D Blueprint surface follows the exact CodeHub linguistic contract:
- **RTL Egyptian Arabic for UI, Narration & Explanations**:
  - Tabs: `المشهد 3D` · `التسلسل` · `سجل التدفق` · `فحص التفاصيل` · `تكبير المشهد`
  - Controls: `تشغيل` / `إيقاف` / `إعادة` · `خطوة` · `السابق` · `نظرة شاملة`
  - Step Narration (`step.say`): Natural conversational Egyptian Arabic with English technical nouns prefixed naturally with «الـ» and wrapped in `<bdi>` when needed:
    > *"الـ `<bdi>React</bdi>` بيبعت `<bdi>POST request</bdi>` على `<bdi>/api/login</bdi>` ومعاه الإيميل والباسورد في الـ `<bdi>JSON body</bdi>`."*
- **Strict LTR Pinning (`dir="ltr"`) for Technical Artifacts**:
  - `.bp-svg` (3D Isometric SVG), `.seq-svg` (Sequence Swimlane), `.bp-inspect` (Proportional Bar + Decoded Layers + Raw Payload), and `.code-box` are **explicitly pinned `direction: ltr; unicode-bidi: isolate;`** so paths (`/api/users`), arrows (`Client → API`), IPs (`192.168.1.10`), status codes (`200 OK`), and code never invert in RTL!
- **Zero MSA Drift**: `lesson-tool.mjs` extends its Egyptian voice lint checks to `scene.steps[].say`, `scene.steps[].title`, and `trace` feedback too.

---

## Part 3 — Clean, Non-Over-Engineered Technical Contract (v3.0)

### 3.1 Declarative `docs[].scene` Schema

Adding a full 3D animated blueprint + auto-generated sequence diagram + forensic inspector to any teaching tab requires **one clean optional `scene` object** inside `docs[i]`:

```json
{
  "tab": "رحلة الـ Request",
  "heading": "إزاي React و Express و MongoDB بيكلموا بعض؟",
  "body": [
    "لما اليوزر يدوس «تسجيل دخول»، الطلب مش بيروح للـ <bdi>Database</bdi> مباشرة — بيعدّي على خطوات مرتبة ومحميّة."
  ],
  "callout": {
    "kind": "analogy",
    "title": "فكّر فيها زي مطعم شيك 🍽️",
    "text": "الـ React هو الزبون، الـ Express هو الويتر، الـ JWT Middleware هو الأمن على الباب، وMongoDB هو المطبخ!"
  },
  "scene": {
    "title": "MERN Auth Request Flow",
    "nodes": [
      { "id": "client", "icon": "browser", "label": "React App", "sub": ":5173", "x": 110, "y": 215 },
      { "id": "api", "icon": "api", "label": "Express API", "sub": ":5000", "x": 355, "y": 145 },
      { "id": "auth", "icon": "shield", "label": "JWT Guard", "sub": "verify()", "x": 355, "y": 295 },
      { "id": "db", "icon": "db", "label": "MongoDB", "sub": "users", "x": 610, "y": 215 }
    ],
    "links": [
      { "from": "client", "to": "api", "label": "HTTPS" },
      { "from": "api", "to": "auth" },
      { "from": "api", "to": "db", "label": "Mongoose" }
    ],
    "steps": [
      {
        "title": "إرسال الطلب من React",
        "say": "الـ browser بيبعت POST request لـ Express ومعاه الـ token في الـ Authorization header.",
        "from": "client",
        "to": "api",
        "tone": "amber",
        "packet": "POST /api/orders",
        "lock": true,
        "badge": { "node": "client", "text": "fetch('/api/orders')" },
        "codeLine": 2,
        "facts": [
          ["METHOD", "POST"],
          ["AUTH", "Bearer JWT"],
          ["ENCRYPTED", "TLS 1.3"]
        ],
        "inspect": {
          "summary": "HTTP POST Request",
          "segments": [
            { "name": "Request Line", "bytes": 28, "tone": "amber" },
            { "name": "Headers + JWT", "bytes": 184, "tone": "accent" },
            { "name": "JSON Body", "bytes": 62, "tone": "ok" }
          ],
          "layers": [
            { "name": "HTTP REQUEST", "tone": "amber", "fields": [["Method", "POST"], ["Path", "/api/orders"]] },
            { "name": "HEADERS", "tone": "accent", "fields": [["Authorization", "Bearer eyJhbG..."], ["Content-Type", "application/json"]] },
            { "name": "JSON BODY", "tone": "ok", "fields": [["item", "\"Espresso\""], ["qty", "2"]] }
          ],
          "raw": "POST /api/orders HTTP/1.1\nAuthorization: Bearer eyJhbGci...\n\n{\"item\":\"Espresso\",\"qty\":2}"
        }
      },
      {
        "title": "التحقق من الـ JWT",
        "say": "الـ Express بيوقف الطلب عند الـ JWT Middleware عشان يتأكد إن التوقيع سليم ومش منتهي.",
        "from": "api",
        "to": "auth",
        "tone": "accent",
        "packet": "jwt.verify()",
        "lock": true,
        "badge": { "node": "auth", "text": "VALID SIGNATURE ✓" },
        "codeLine": 4,
        "facts": [
          ["GUARD", "verifyToken()"],
          ["RESULT", "req.user attached"]
        ]
      },
      {
        "title": "حفظ الطلب في MongoDB",
        "say": "بعد ما الأمن عدّاه، Mongoose بيبعت أمر insertOne للـ MongoDB collection.",
        "from": "api",
        "to": "db",
        "tone": "violet",
        "packet": "Order.create()",
        "badge": { "node": "db", "text": "INSERT OK" },
        "codeLine": 6
      },
      {
        "title": "الرد بـ 201 Created",
        "say": "الـ API بيرجع JSON فيه الطلب الجديد بحالة 201، وReact يحدّث الشاشة فوراً.",
        "from": "api",
        "to": "client",
        "tone": "ok",
        "packet": "201 Created",
        "lock": true,
        "badge": { "node": "client", "text": "UI UPDATED ✓" },
        "codeLine": 8
      }
    ]
  },
  "filename": "orders.route.js",
  "lang": "js",
  "code": "router.post('/api/orders',\n  verifyToken,\n  async (req, res) => {\n    const order = await Order.create(req.body);\n    res.status(201).json(order);\n  }\n);"
}
```

#### Smart Defaults (So Authors Write Minimal JSON)
- **`nodes[].x` & `y` are optional**: If omitted, the engine auto-arranges 2–7 nodes along a balanced isometric diamond/arc layout on the `740×420` coordinate stage!
- **`links[]` is optional**: If omitted, the engine auto-generates unique undirected links from every `from → to` pair in `steps[]`!
- **`step.focus` is optional**: Defaults to framing `[from, to]` with comfortable padding; `step.focus: "all"` frames the entire topology!
- **`step.inspect` is optional**: Only attach deep inspection where forensic detail adds real learning value.
- **100% Backward Compatible**: Existing `docs[]` without `scene` render identically to v2.

---

### 3.2 Built-in 12 Isometric 3D Vector Icon Catalog

All icons are pure 2:1 isometric SVG `<symbol>` definitions styled with `currentColor` + CSS variables so they work seamlessly in both Warm Café Latte Light and Midnight Blueprint Dark:

| Icon ID | Visual Metaphor | Best Subjects |
| :--- | :--- | :--- |
| `browser` | Isometric laptop with viewport bar | Frontend, React, HTML/CSS, HTTP Client |
| `client` | Isometric user terminal / mobile device | End-user, Mobile, CLI, Peer B |
| `router` | Isometric router box with twin antennas | Networking, NAT, Gateways, Load Balancer |
| `server` | Isometric 3D server rack tower | Backend, Node/Express, Web Server, Origin |
| `db` | Isometric stacked 3D database cylinder | MongoDB, PostgreSQL, SQL, Storage |
| `api` | Isometric hexagonal prism gateway | REST API, GraphQL, Middleware, Proxy |
| `cloud` | Isometric wireframe cloud backbone | Internet, CDN, DNS, Cloud Services |
| `shield` | Isometric 3D security shield | Auth, JWT, TLS/HTTPS, Firewall, CORS |
| `cache` | Isometric layered memory block | Redis, Browser Cache, RAM, State Store |
| `queue` | Isometric stacked message queue | Event Queue, WebSockets, Kafka, Workers |
| `dom` | Isometric stacked UI/DOM planes | DOM Tree, Virtual DOM, CSS Box/Render Tree |
| `worker` | Isometric compute cube / engine | JS Event Loop, Call Stack, Web Worker, CPU |

---

### 3.3 New 9th Game Mechanic — `trace` («تتبّع المسار 3D»)

Reuses the exact same isometric SVG renderer for active spatial testing!

```json
{
  "id": "s-trace-1",
  "type": "trace",
  "prompt": "الـ Client بعت Request محمي بـ JWT — أول محطة الـ Express هيبعتله الطلب عشان يتأكد من الهوية هي مين؟ اضغط على الـ Node الصح!",
  "from": "api",
  "answer": "auth",
  "packet": "verify(jwt)",
  "tone": "amber",
  "history": [
    { "from": "client", "to": "api", "packet": "POST /orders", "tone": "accent" }
  ],
  "nodes": [
    { "id": "client", "icon": "browser", "label": "React App", "why": "ده مصدر الطلب نفسه، الطلب وصل خلاص لـ Express." },
    { "id": "api", "icon": "api", "label": "Express API", "why": "الطلب واقف هنا دلوقتي — اختار المحطة اللي بعده!" },
    { "id": "auth", "icon": "shield", "label": "JWT Guard", "why": "بالظبط! الـ Middleware بيفحص الـ JWT قبل أي تعامل مع الـ Database." },
    { "id": "db", "icon": "db", "label": "MongoDB", "why": "خطر! مينفعش نروح للـ Database قبل ما نتحقق من الـ Token الأول." }
  ],
  "links": [
    { "from": "client", "to": "api" },
    { "from": "api", "to": "auth" },
    { "from": "api", "to": "db" }
  ],
  "hint": "قبل ما تلمس الـ Database، لازم «الأمن» يفحص الـ Token.",
  "why": "أي Route محمي بيعدّي على الـ Auth Middleware الأول قبل ما يكلم MongoDB."
}
```

- Clicking the correct 3D isometric node animates the packet flying from `from` → `answer`, pulses emerald, and awards XP!
- Clicking a wrong node shakes coral and displays that specific node's Egyptian-Arabic diagnostic `why`!
- After 2 misses, the target node shows an amber beacon pulse; after 3 misses, auto-reveals + unlocks Next (preserving Law L6 / Zero Dead Ends).

---

## Part 4 — Concrete File-by-File Implementation Plan

Every step below is tight, modular, and avoids over-engineering:

| Step | Target File | Exact Implementation Scope |
| :---: | :--- | :--- |
| **1** | `assets/lesson-shell.html` | 1) Remove dead `.topbar` CSS. 2) Add `:root[data-theme="dark"]` Midnight Blueprint token inversion + persisted theme toggle button (`🌙`/`☀️`) in `.rail-head` & `.ws-heading`. 3) Add 12 isometric 3D SVG `<symbol>` icons. 4) Build lightweight Blueprint 3D Engine (`renderBlueprintStage()`): isometric SVG renderer, auto-layout fallback, smooth `viewBox` camera (`rAF` cubic-out), marching-ant active link + directional packet animation + arrival pulse + in-scene callout badge, auto-generated `SEQUENCE` swimlane tab, synced Egyptian-Arabic step narrator + `facts[]` table, `codeLine` spotlight in `.coding-lab`, live `FLOW LOG` trace strip + Forensic Deep Inspector modal, transport bar (`Prev/Play/Pause/Replay/Step/Reset/Speed`), and `تكبير المشهد` Focus Mode. 5) Add 9th mechanic `MECHANICS.trace`. 6) Add `Ctrl+K` Quick Jump Command Palette + `?` Keyboard Shortcuts sheet + playback keyboard bindings (`Space`, `ArrowRight`/`ArrowLeft`, `R`, `F`, `B`). 7) Extend `runQA()` to also audit `scene` views and `trace` stages with `0` overflow across all 8 viewports. |
| **2** | `scripts/lesson-tool.mjs` | 1) Add `'trace'` to `VALID_TYPES`. 2) Add schema validation for `docs[].scene` (`nodes[]`, `steps[]`, valid `from`/`to` node IDs, icon IDs, `inspect` structure, Egyptian MSA check on `steps[].say`). 3) Add schema validation for `trace` mechanic (`nodes[]`, `from`, `answer`, diagnostic `why`). 4) Set shell gzip warning target cleanly to `38 KB` (still ultra-lean single-file). |
| **3** | `references/blueprint-stage.md` | New focused reference doc covering the 3D Isometric Blueprint Stage (`docs[].scene`), 12-icon catalog, `codeLine` sync, Forensic Inspector patterns (HTTP/MERN/JS/SQL/Network), and `trace` mechanic authoring guide in Egyptian Arabic. |
| **4** | `references/mechanics.md` & `references/content-mapping.md` & `references/compact-laws.md` | Update to document `docs[].scene`, the 9th mechanic `trace`, Blueprint Night theme inversion, `Ctrl+K` / `?`, and Law L10 (purposeful SVG choreography allowed, still zero WebGL/Three.js/GSAP/AOS). |
| **5** | `SKILL.md` | Upgrade top-level skill instructions & description to v3.0 Blueprint 3D Studio Edition — keeping the 6-step deterministic workflow, Warm Café Latte default + Blueprint Dark toggle, Egyptian Arabic + English mixing, and Headerless Standard. |
| **6** | `examples/mern-flow-demo.lesson.json` + `.game.html` | Create a real MERN Full-Stack pilot lesson (React → Express → JWT → MongoDB + Event Loop) using 3D `scene` + Sequence + Forensic Inspector + `codeLine` sync + `trace` + classic mechanics, pack it with `lesson-tool.mjs`, and verify `0` lint errors on BOTH the new pilot AND legacy `examples/lect02.game.html` (100% backward compatibility). |

---

## Part 5 — Verification Gates

1. **Backward Compatibility Gate**: `node scripts/lesson-tool.mjs pack examples/lect02.lesson.json ...` and `lint examples/lect02.game.html` → **0 errors**.
2. **New v3.0 Engine Gate**: Pack & lint `examples/mern-flow-demo.lesson.json` → **0 errors**, shell gzip size `< 38 KB`, packed file `< 260 KB`, zero `<header` tags, zero forbidden APIs.
3. **Viewport & Visual QA Gate**: Run automated QA (`__LG_QA()`) across all 8 mandatory viewports (`1440×900`, `1366×660`, `1366×374`, `1280×347`, `1024×768`, `768×916`, `390×736`, `390×417`) verifying `docY == 0`, `docX == 0`, zero JS console errors, working 3D Play/Step/Sequence/Inspect/Focus/Theme/Ctrl+K/`trace` interactions.
