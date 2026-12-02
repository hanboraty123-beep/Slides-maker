# Slides Maker (`maker`) — AI Agent Project Instructions & Workspace Memory

This repository (`Slides-maker`) develops and distributes the **`maker`** presentation design skill (invoked as `/maker`): turning user topics or page-structured Markdown into polished `1600x900` static HTML slides, with optional PNG rendering and 16:9 image-based PPTX export.

Read [`SKILL.md`](./SKILL.md) in full before generating slides or modifying the skill.

---

## How This Workspace Works (Two-Layer Architecture)

| Layer | Location | Who Uses It |
|---|---|---|
| **1. Root Development Workspace** | Repository root (`SKILL.md`, `references/`, `styles/`, `research/`, `scripts/`, `outputs/`) | Maintainers developing styles, presentation structures, layouts, and running local benchmark/audit scripts (`scripts/slide_engine/`). |
| **2. Portable Skill Bundle** | [`skills/maker/`](./skills/maker/) | **External users who install the skill.** Their agent ONLY sees files inside `skills/maker/`, so it must remain **100% self-contained** (zero broken links, zero dependency on `scripts/slide_engine/`). |

---

## Current Product Context & User Flow (Source of Truth)

- **3-Step Cross-Agent Interactive Quiz Flow:** `Theme -> Style -> Presentation Structure`
  - Works across **Antigravity**, **Claude / Claude Code**, and **Codex / ChatGPT**: uses the host agent's interactive multiple-choice question tool (`ask_question` in Antigravity, `AskUserQuestion` in Claude Code) or a clean numbered menu in Codex / plain-text chat.
  - **Host-safe pagination:** Never exceed the host picker's option limit — max 9 per page in Antigravity (`1–8` + `9: More options →`), max 4 per page in Claude Code (`1–3` + `4: More options →`), or full numbered list in Codex/CLI.
  - **Clean user-facing style names only:** Never show `Style C` / `Style G` / `Style M` prefixes in user-facing quiz options, gallery previews, or style filenames — use only the clean name (`Neo Brutalism` → `neo-brutalism.md`, `Noir Ribbon` → `noir-ribbon.md`, etc.).
  1. **Theme:** Ask the user to choose a theme first (unless already specified), marking the best fit `(Recommended)` first (and adding `Auto-select best fit` when only 1 theme exists so `minItems >= 2`).
  2. **Style:** Show bundled style previews using the host's best visual mechanism (`gallery_widget.html` via `<agent-embed>` in Antigravity, inline `gallery.jpg` in ChatGPT/Claude web, or clickable local paths to `gallery.jpg` + `gallery_widget.html` in Codex/Claude Code CLI) alongside all styles in the theme (paginated to host limits), always prefixing **1–2 best-fit styles** with `(Recommended)` and placing them first.
  3. **Presentation Structure:**
     - **Without page-by-page Markdown:** Present **all 12 presentation structures** as selectable choices (paginated to host limits), always prefixing **1–2 best-fit structures** with `(Recommended)` and placing them first, and build the slide sequence and layouts directly from the chosen structure's beat sequence, multi-size scaling rules (4–15+ slides with `section-divider` breathers), density rhythm, and dedicated layout prototype.
     - **With page-by-page Markdown (`Page 1`, `Page 2`, ...):** Follow the user's Markdown page structure instead of reorganizing their pages.
- **No Light/Dark (`background_mode`) Switching:** Removed intentionally to keep styles clean and authentic. Every style uses its own native canvas and surface palette.
- **Clean Chrome Default:** `chrome=none` by default. Never print internal style names or layout IDs on slides. Only add footer text when the user provides real sources/citations/footnotes or explicitly asks for page numbers.
- **Inline Chat Preview (HTML Decks):** Whenever delivering HTML slides in Antigravity, follow [`references/chat-preview-widget.md`](./references/chat-preview-widget.md) to write a self-contained `deck_preview.html` artifact (`<iframe srcdoc>` + responsive 16:9 `ResizeObserver` scaling + single compact Prev/Next/dots bar) and embed it directly in chat via `<agent-embed>`.
- **Anti-AI Craft:** Every style and slide must obey [`research/avoid-ai-design/why-designs-look-like-ai.md`](./research/avoid-ai-design/why-designs-look-like-ai.md) and [`styles/README.md`](./styles/README.md) (no reflexive hairline dividers, no generic card kits, no SaaS gradient/glassmorphism defaults, no forced paper grain on flat/institutional styles).

---

## Current Inventory Snapshot

### Active Themes & Styles
- **Theme `General`** (`styles/General/` — **10 active styles**):
  - **Risograph Print** (`risograph-print.md`)
  - **Bauhaus Geometry** (`bauhaus-geometry.md`)
  - **Neo Brutalism** (`neo-brutalism.md`)
  - **Memphis Pop** (`memphis-pop.md`)
  - **Diagonal Cobalt** (`diagonal-cobalt.md`)
  - **Seminar Geometric** (`seminar-geometric.md`)
  - **Noir Ribbon** (`noir-ribbon.md`)
  - **Grid Doodle** (`grid-doodle.md`)
  - **Cobalt Volt** (`cobalt-volt.md`)
  - **Marine Marigold** (`marine-marigold.md`)

### Active Presentation Structures (12 Structures & Dedicated Layouts + `section-divider`)
Defined in [`references/presentation-structure-selector.md`](./references/presentation-structure-selector.md), [`references/layout-prototypes.md`](./references/layout-prototypes.md), and mirrored in `scripts/slide_engine/structures.mjs`, `structure_renderers.mjs`, `structure_shell.mjs`:

1. **Problem -> Solution** (`problem-solution-bridge`)
2. **Comparison** (`comparison-verdict`)
3. **Pitch / Proposal** (`pitch-canvas`)
4. **Informative / Explainer** (`explainer-breakdown`)
5. **How-to / Tutorial** (`tutorial-steps`)
6. **Process / Timeline** (`timeline-stages`)
7. **Cause and Effect** (`cause-effect-flow`)
8. **Demo / Product showcase** (`demo-walkthrough`)
9. **Data / Statistics** (`data-brief`)
10. **Case study** (`case-study-arc`)
11. **Project report** (`project-report-grid`)
12. **Executive Briefing** (`executive-pyramid`)

---

## Workspace Map (Where Is Where)

| Path | Purpose |
|------|---------|
| `SKILL.md` | Canonical skill definition, 3-step workflow, inputs, HTML rules, and quality checks |
| `AGENTS.md` | **This file** — project memory, workspace map, active inventory, and mandatory maintenance rules |
| `README.md` | Human-facing repository overview, commands, and style gallery |
| `references/` | All modular skill references: `theme-selector.md`, `style-selector.md`, `presentation-structure-selector.md`, `layout-prototypes.md`, `presentation-layout-rules.md`, `safe-zone.md`, `geometry-preserve.md`, `html-review-checklist.md`, `presentation-quality-rubric.md`, `deck-markdown-template.md`, `chat-preview-widget.md` |
| `styles/` | Theme folders containing human-facing style design specs — currently `styles/General/<style-name>.md` (10 styles) — bundled preview visuals (`styles/General/previews/gallery_widget.html`, `gallery.jpg`, and `<style-name>.jpg`), plus `styles/README.md` authoring rules |
| `research/` | Anti-AI design principles (`research/avoid-ai-design/why-designs-look-like-ai.md`) — mandatory reference when creating or fixing styles |
| `scripts/` | Rendering (`render_slides.mjs`), PPTX export (`export_ppt.mjs`), zero-token deck preview packer (`build_chat_preview.mjs`), style preview gallery builder (`build_style_gallery.mjs`), shared-engine check (`check_shared_engine_usage.mjs`), and internal benchmark/audit tooling |
| `scripts/slide_engine/` | Executable runtime mirror for styles (`styles.mjs`), structures (`structures.mjs`, `structure_renderers.mjs`, `structure_shell.mjs`), layout selection (`layout_selection.mjs`), shell (`shell.mjs`), renderers (`renderers.mjs`), validation, and audit |
| `skills/maker/` | **Portable distributable skill bundle** mirroring `SKILL.md`, `references/`, `styles/`, `research/avoid-ai-design/`, and standalone `scripts/render_slides.mjs`, `export_ppt.mjs`, `build_chat_preview.mjs` |
| `outputs/html/` | Generated `1600x900` HTML slides and local style preview decks |
| `outputs/rendered/` | Rendered PNG slides from Playwright |
| `outputs/ppt/` | Exported 16:9 PPTX decks |

---

## Reference Reading Order

Follow [`SKILL.md`](./SKILL.md) as the canonical workflow and load references in this order as needed:

1. `references/theme-selector.md` (ask the user to choose a theme first when theme/style is unspecified)
2. `references/style-selector.md` (show all styles available in the chosen theme)
3. `references/presentation-structure-selector.md` (show all 12 presentation structures when no page-by-page Markdown is given)
4. `references/presentation-layout-rules.md`
5. `references/html-review-checklist.md`
6. `references/presentation-quality-rubric.md` (for `client-facing` or `public-stage` decks)
7. `references/layout-prototypes.md`
8. `references/safe-zone.md`
9. `references/geometry-preserve.md` (for diagrams, org charts, framework maps, or strict tables)
10. `styles/<Theme>/<style-name>.md` (e.g., `styles/General/noir-ribbon.md`, for the chosen style before writing HTML)
11. `references/chat-preview-widget.md` (when delivering HTML slides in Antigravity, to embed the interactive inline deck preview)

---

## Mandatory Maintenance Rules

- **Living `AGENTS.md` Rule (Mandatory):** Whenever adding, removing, renaming, or modifying any **theme, style, presentation structure, layout prototype, folder, workflow step, or project rule**, **always update `AGENTS.md` in the same turn** (Inventory Snapshot, Workspace Map, Current Product Context, and Reference Reading Order) so future sessions never lose context.
- **Portable Bundle Self-Containment Rule (Mandatory):** External users install only `skills/maker/`. Every workflow step, presentation structure beat sequence, layout CSS/zone blueprint, style guide, and anti-AI research link must exist directly inside `skills/maker/` with **zero broken relative links** and **zero runtime dependency on `scripts/slide_engine/`**.
- **Fix the Root Cause (Mandatory):** Whenever the user asks to fix an issue in generated output (such as HTML slides) — and **especially whenever the user flags something as looking like AI** — never patch only the HTML output. Always trace and update the source definitions as well: `research/avoid-ai-design/why-designs-look-like-ai.md`, `styles/README.md`, the affected `styles/<Theme>/<style-name>.md`, `references/`, `scripts/slide_engine/`, `AGENTS.md`, and synced `skills/maker/`. If anything about the intended fix is unclear, ask the user instead of guessing.
- **Template-to-Style Rule (Mandatory):** Whenever the user provides a template (e.g., a Canva/Figma URL, PDF, or image) and asks to "create a style for this", treat that template as the visual reference to author and register a complete new reusable style following the Full-Sync Rule below.
- **Full-Sync Rule for New/Updated Themes, Styles, Structures, Layouts, or Templates (Mandatory):** Never leave docs, engine, or the portable bundle out of sync. Always update **all** related files in the same turn:
  - **Theme changes:** `styles/<Theme>/`, `references/theme-selector.md`, `references/style-selector.md`, `scripts/slide_engine/styles.mjs`, `SKILL.md`, `AGENTS.md`, and `README.md`.
  - **Style changes:** `styles/<Theme>/<style-name>.md`, `styles/<Theme>/previews/` (`<style-name>.jpg` + regenerated `gallery.jpg` & `gallery_widget.html` via `node ./scripts/build_style_gallery.mjs`), `scripts/slide_engine/` (`styles.mjs`, `shell.mjs`, `renderers.mjs`, `layout_selection.mjs` as needed), `references/theme-selector.md`, `references/style-selector.md`, `references/layout-prototypes.md`, `SKILL.md`, `AGENTS.md`, and `README.md`.
  - **Presentation structure / layout prototype changes:** `references/presentation-structure-selector.md`, `references/layout-prototypes.md`, `scripts/slide_engine/` (`structures.mjs`, `structure_renderers.mjs`, `structure_shell.mjs`, `layout_selection.mjs`, `renderers.mjs`, `shell.mjs`), `SKILL.md`, `AGENTS.md`, and `README.md`.
  - **Always finish by:** syncing all modified `SKILL.md`, `references/`, `styles/` (preserving theme subfolders), `research/avoid-ai-design/`, and core export scripts into `skills/maker/` (including deleting any removed or moved files from `skills/maker/`), and verifying with `node ./scripts/check_shared_engine_usage.mjs`.
- **Anti-AI Style Rule (Mandatory):** Before creating a new style, adapting a user-provided template into a style or slide deck, or modifying/fixing any existing style, read and follow [`research/avoid-ai-design/why-designs-look-like-ai.md`](./research/avoid-ai-design/why-designs-look-like-ai.md) and [`styles/README.md`](./styles/README.md) in full.

---

## Common Commands

Verify shared engine integrity:

```powershell
npm run check:shared-engine
```

Set optional deck metadata via environment variables before exporting:

```powershell
$env:PPT_AUTHOR = "Your Name"
$env:PPT_COMPANY = "Your Team"
```

Render HTML slides to PNG and export to PPTX:

```powershell
node .\scripts\render_slides.mjs --input .\outputs\html --output .\outputs\rendered
node .\scripts\export_ppt.mjs --input .\outputs\rendered --output .\outputs\ppt\deck.pptx
```
