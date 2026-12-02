---
name: maker
description: Design presentation slides, infographic pages, and PPT-style visuals as 1600x900 HTML slides with optional PPT export. Use when the agent needs to walk the user through theme -> style -> presentation structure selection, generate one or more static HTML slides whose layouts follow the chosen structure, or render finished slides into a high-fidelity image-based PPTX.
version: 0.3.0
---

# Slides Maker (`maker`)

Design each slide as a standalone 1600x900 HTML file using `./references/` and `./styles/<Theme>/<style-name>.md` (currently `./styles/General/` — `risograph-print.md`, `bauhaus-geometry.md`, `neo-brutalism.md`, `memphis-pop.md`, `diagonal-cobalt.md`, `seminar-geometric.md`, `noir-ribbon.md`, `grid-doodle.md`, `cobalt-volt.md`, `marine-marigold.md`), then export to PPT only when the user asks for it.

When working inside the full development repository, `./scripts/slide_engine/` mirrors these layout and style contracts as an executable benchmark runtime; installed skill users do not need `scripts/slide_engine/` — all workflow, structure, layout, and style specs live in `./references/` and `./styles/`.

## Workflow

1. Identify the topic, audience, and deliverable.
2. If the user provides a Markdown document, treat each `Page X` section as one slide unless the document clearly indicates a different page structure.
3. Read [theme-selector.md](./references/theme-selector.md) first. Unless the user has already specified a theme or a specific style, ask the user to choose a theme via the host agent's **interactive multiple-choice question tool** (e.g., `ask_question` / `AskUserQuestion`), marking the best-fit theme `(Recommended)` and placing it first, and wait for their selection.
4. Read [style-selector.md](./references/style-selector.md) for the chosen theme.
5. Once the theme is chosen (and the user has not already chosen a specific style), **show the bundled style preview gallery** using the best format for the host agent (`gallery_widget.html` via `<agent-embed>` in Antigravity; inline `gallery.jpg` in Markdown-image UIs like ChatGPT/Claude web; or direct file links to `./styles/<Theme>/previews/gallery.jpg` and `./styles/<Theme>/previews/gallery_widget.html` in CLI agents like Claude Code / Codex) and present **all** styles available in that theme via the host's **interactive multiple-choice question tool** (or a clean numbered menu if no picker tool exists).
6. Format every style option in the chosen theme in plain English:
   - use **only the clean style name** (e.g., `Neo Brutalism`, `Noir Ribbon`, `Bauhaus Geometry`) — **never prefix with `Style X` or internal IDs** in user-facing options or previews
   - always pick **1–2 best-fit styles** for the user's topic, prefix them with `(Recommended)`, and place them **first** in the options list
   - **respect the host picker tool's per-page option limit** so nothing is cut off or loses its shortcut number: cap at **9 options per page** in Antigravity (`ask_question`: 8 + `More styles →`), **4 options per page** in Claude Code (`AskUserQuestion`: 3 + `More styles →`), or show the full numbered list in plain-text/Codex
   - include concise visual description and best-fit content
   - use English by default for these style descriptions
7. Read [presentation-structure-selector.md](./references/presentation-structure-selector.md):
   - If the user has **not** provided page-by-page Markdown (`Page 1`, `Page 2`, ...) and has not named a presentation structure, present **all 11 presentation structures** via the host's **interactive multiple-choice question tool** (or numbered menu fallback), always prefixing **1–2 best-fit structures** for the user's topic with `(Recommended)` and placing them **first** in the options list. Paginate cleanly to stay within the host picker's option limit (max 9 in Antigravity, max 4 in Claude Code, or full numbered list in Codex/CLI), and wait for their choice.
   - Without Markdown given (or without a specific custom structure), build the slide sequence and layouts directly from the chosen presentation structure.
   - When page-by-page Markdown **is** given, follow the Markdown page structure instead of reorganizing their pages.
8. Read [presentation-layout-rules.md](./references/presentation-layout-rules.md).
9. Read [html-review-checklist.md](./references/html-review-checklist.md).
10. When the deck is `client-facing` or `public-stage`, read [presentation-quality-rubric.md](./references/presentation-quality-rubric.md).
11. Read [layout-prototypes.md](./references/layout-prototypes.md). Follow the chosen presentation structure's dedicated layout prototype (and complementary beat layouts), or classify each Markdown page's content role before writing HTML. Do not repeat the same layout on consecutive slides.
12. Read [safe-zone.md](./references/safe-zone.md). Enforce content boundaries on every slide: all primary content must live inside the main frame area (`y = 108px` to `y = 804px`). Include chrome labels only on cover and closing slides when `chrome=bookend`.
13. If a slide contains strict tables, org charts, framework diagrams, or other geometry-sensitive structures, read [geometry-preserve.md](./references/geometry-preserve.md) before writing that slide.
14. Read the chosen style file in `./styles/<Theme>/<style-name>.md` (e.g., `./styles/General/noir-ribbon.md`, `./styles/General/neo-brutalism.md`, etc.) before writing HTML. Follow its palette, typography, surface treatment, and anti-AI guardrails faithfully.
15. Preserve the chosen style's native whitespace, ornament density, contrast, and pacing. Do not normalize all styles toward the same layout density.
16. Recompose page content into slide hierarchy instead of preserving raw Markdown formatting literally, except when geometry-sensitive structure should be preserved.
17. Generate one HTML file per slide in `./outputs/html/`.
18. Review every generated HTML slide before delivery. Treat this as mandatory, not optional.
19. Fix layout, spacing, typography, hierarchy, and geometry issues found in review using the smallest change that keeps the slide true to the chosen style.
20. When `speaker_notes_mode` is enabled, generate a sidecar notes file for presenter use.
21. If the user wants PPT, render the HTML slides to PNG and package them into a PPTX.

For `public-stage` work, treat the flow as a task pipeline:

1. draft generation
2. polish pass
3. audit gate
4. render / export

Do not skip the polish pass and do not export before the audit gate passes.

## Inputs

Use these fields when the user provides them or when you need to make them explicit in your own reasoning:

- `input_markdown`: the source Markdown for the deck, ideally grouped by `Page 1`, `Page 2`, and so on
- `theme`: theme collection name (currently `General`)
- `style`: `Risograph Print`, `Bauhaus Geometry`, `Neo Brutalism`, `Memphis Pop`, `Diagonal Cobalt`, `Seminar Geometric`, `Noir Ribbon`, `Grid Doodle`, `Cobalt Volt`, or `Marine Marigold` (matching `./styles/<Theme>/<style-name>.md`)
- `presentation_structure`: one of the 11 presentation structures (`1`–`11` / `problem-solution`, `comparison`, `pitch-proposal`, `informative-explainer`, `how-to-tutorial`, `process-timeline`, `cause-effect`, `demo-showcase`, `data-statistics`, `case-study`, `project-report`)
- `chrome`: `all`, `bookend`, or `none`
- `geometry_mode`: `auto`, `preserve`, or `recompose`
- `presentation_scenario`: `brand-launch`, `investor-board`, `client-pitch`, or `research-brief`
- `quality_tier`: `internal`, `client-facing`, or `public-stage`
- `speaker_notes_mode`: `none`, `outline`, or `full`
- `brand_profile`: brand lock settings for logo, footer, palette, and font policy
- `deliverable`: `html`, `ppt`, or `both`

Default behavior:

- `input_markdown`: infer page structure from headings when possible
- `theme`: ask the user to pick from the available themes first when unspecified
- `style`: show all styles available in the chosen theme and let the user pick one when unspecified
- `presentation_structure`: when no page-by-page Markdown is given, show all 11 structures and follow the chosen structure; when Markdown is given, follow the Markdown structure
- `chrome`: `none`
- `geometry_mode`: `auto`
- `presentation_scenario`: `brand-launch`
- `quality_tier`: `public-stage`
- `speaker_notes_mode`: `outline`
- `deliverable`: `html`

Repo development note (only applicable in the full repo, not required in the installed skill bundle):

- Internal benchmark builders (`./scripts/build_template_style_cases.mjs` and `./scripts/build_twitter_style_cases.mjs`) render with `chrome=bookend` and validate HTML before PNG/PPT export.

## Theme, Style & Structure Selection

Read [theme-selector.md](./references/theme-selector.md) first, then [style-selector.md](./references/style-selector.md), then [presentation-structure-selector.md](./references/presentation-structure-selector.md).

Use a **step-by-step interactive multiple-choice quiz** (`Theme -> Style -> Presentation Structure`) that adapts cleanly across AI agents (**Antigravity**, **Claude / Claude Code**, and **Codex / ChatGPT**):

- **Interactive picker tool:** Use the host agent's built-in multiple-choice picker (`ask_question` in Antigravity, `AskUserQuestion` in Claude Code, or equivalent). If the host has no picker tool (e.g., Codex CLI or standard chat), present a crisp numbered menu (`1.`–`N.`) so the user can reply with a single number or name.
- **Respect host option limits:** Never exceed the host picker's per-page option limit — max **9** options per page in Antigravity (`1–8` + `9: More options →`), max **4** options per page in Claude Code (`1–3` + `4: More options →`), and include a 2nd convenience option (`Auto-select best fit`) when only 1 theme exists so `minItems >= 2` always passes.

1. **Step 1 — Ask Theme First (Interactive Quiz):** When the user has not already named a theme or a specific style, present all available themes (currently `General`) as clickable multiple-choice options, prefixing the best fit with `(Recommended)` and placing it first. Wait for their selection before showing styles.
2. **Step 2 — Show Style Preview Gallery + All Styles (Interactive Quiz):** Once a theme is chosen (and no specific style was named yet):
   - Display the bundled preview gallery using the best mechanism for the host agent:
     - **Antigravity:** Register `style_gallery.html` in the artifact directory (`write_file` with `UserFacing: true, RequestFeedback: false`), copy `./styles/<Theme>/previews/gallery_widget.html` over it, and embed `<agent-embed src="file:///<ArtifactDir>/style_gallery.html"></agent-embed>` in your chat text right above `ask_question`.
     - **Claude / ChatGPT (image-capable chat):** Embed `./styles/<Theme>/previews/gallery.jpg` directly in chat (or show individual `./styles/<Theme>/previews/style_<id>.jpg` previews).
     - **Codex / Claude Code CLI (terminal-only):** Link directly to `./styles/<Theme>/previews/gallery.jpg` and `./styles/<Theme>/previews/gallery_widget.html` (which opens in any browser with zero server needed) so the user can view all styles immediately.
   - Present **all** styles in that theme using **clean style names only** (e.g., `Noir Ribbon`, `Neo Brutalism` — never `Style M` or `Style G`) as selectable options.
   - Always highlight **1–2 best-fit styles** for the user's topic by prefixing them with `(Recommended)` and placing them **first** in the options list.
   - Paginate cleanly whenever the theme has more styles than the host picker's per-page limit (`More styles →` / `← Back`).
3. **Step 3 — Show All 11 Presentation Structures (Interactive Quiz):** Once a style is chosen — if the user did not provide page-by-page Markdown or a custom structure — present **all 11 presentation structures** (`Problem -> Solution` through `Project report`) as selectable options, always prefixing **1–2 best-fit structures** for the user's topic with `(Recommended)` and placing them **first**, paginating cleanly to fit the host picker's option limit (`More structures →` / `← Back`). Build the slide sequence and layouts from the chosen structure's dedicated layout prototype. If page-by-page Markdown **was** provided, follow the Markdown structure.
- Never hide or omit non-recommended options — every style in the chosen theme and all 11 structures must remain selectable.
- Explain what each style looks like and what kind of material it suits rather than using arbitrary taste words like "nice" or "cool".
- Default the theme/style/structure presentation language to English, even when the working conversation is in another language.
- Keep generated slide copy in the user's source language unless the user explicitly asks for translation.

Examples:

- Structured reports, architecture, product frameworks, research summaries: bias toward `D`.
- Creative proposals, indie brands, launch teasers, print-forward stories: bias toward `C`.
- Bold pitches, startup launches, opinionated manifestos: bias toward `G`.
- Education, entertainment, youth campaigns, festivals: bias toward `J`.
- Executive financial reports, board decks, quarterly reviews, data briefings: bias toward `K`.
- Research seminars, academic symposiums, methodology walkthroughs, geometric design talks: bias toward `L`.
- Creative studio credentials, dark-mode agency pitch decks, monochrome brand portfolios: bias toward `M`.
- Creative workshops, student/team project kickoffs, playful graph-paper brainstorms: bias toward `N`.
- Digital marketing strategy decks, growth agency pitches, modern SaaS go-to-market plans: bias toward `O`.
- Creative briefs, fashion/editorial lookbooks, high-contrast Swiss brand direction: bias toward `P`.

## HTML Rules

- Create one file per slide: `slide_01.html`, `slide_02.html`, and so on.
- Keep the canvas fixed at `1600x900`.
- Use static HTML, CSS, and inline SVG only.
- Do not use JavaScript in the slide files.
- Do not use external images other than Google Fonts.
- Save outputs in `./outputs/html/`.
- Design for projection and presentation first, not for dense document reading.

Use this base structure unless the style file overrides a specific detail:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=1600">
  <title>Slide Title</title>
  <link href="https://fonts.googleapis.com/css2?family=..." rel="stylesheet">
  <style>
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background: #e0e0e0;
      overflow: hidden;
    }
    .slide {
      position: relative;
      width: 1600px;
      height: 900px;
      overflow: hidden;
    }
    .slide::before {
      content: '';
      position: absolute;
      inset: 0;
      z-index: 50;
      pointer-events: none;
    }
    .main-frame {
      position: absolute;
      left: var(--edge, 96px);
      right: var(--edge, 96px);
      top: 108px;
      bottom: 96px;
      z-index: 3;
    }
    /* Optional — include only when user provides sources/footnotes or requests chrome */
    .chrome-bottom {
      position: absolute;
      left: var(--edge, 96px);
      right: var(--edge, 96px);
      bottom: 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 14px;
      color: var(--muted, #999);
      z-index: 2;
    }
  </style>
</head>
<body>
  <div class="slide">
    <!-- Main content frame — present on EVERY slide -->
    <main class="main-frame">
      <!-- All primary content goes here -->
    </main>
    <!-- Omit chrome-top and chrome-bottom by default (chrome=none).
         Only add small footer text when the user provides sources/citations/footnotes
         or explicitly requests headers/page numbers. Never print internal style or layout IDs. -->
  </div>
</body>
</html>
```

## Chrome Labels

Read [safe-zone.md](./references/safe-zone.md).

Apply these rules:

- `chrome=none` (default): omit `.chrome-top` and `.chrome-bottom` completely. Keep the top and bottom safe zones clean.
- Only add small text in `.chrome-bottom` (or `.chrome-top`) when the user provides real sources, citations, footnotes, or brand metadata, or explicitly requests page numbers (`chrome=bookend` or `chrome=all`).
- Never print internal style names (such as `Style D / Bauhaus Geometry`) or internal layout IDs (such as `cover-bauhaus-frame`) on presentation slides.
- The main content frame does not move when chrome visibility changes.

## Style Fidelity

Apply these rules on every slide:

- When creating a new style, adapting a user-provided template into a style or slide deck, or fixing an existing style, always read and follow `./research/avoid-ai-design/why-designs-look-like-ai.md` and `./styles/README.md` in full to eliminate first-, second-, and third-order AI defaults (never introduce reflexive hairline dividers, filler chrome, or generic card boxes that aren't in the template).
- Follow the chosen style file (`./styles/<Theme>/<style-name>.md`) and layout blueprint (`./references/layout-prototypes.md`) faithfully.
- Preserve the style's native whitespace strategy. Minimal and editorial styles should stay restrained.
- Preserve ornament logic. Decorative rules, frames, and accents should support the composition, not dominate it.
- When fixing density or collisions, prefer content edits, card count changes, or local spacing adjustments over turning every style into the same template.
- A successful revision should still look unmistakably like the chosen style family.

## Presentation Typography

Read [presentation-layout-rules.md](./references/presentation-layout-rules.md).

Apply these rules on every slide:

- Prioritize legibility at presentation distance.
- Do not allow text blocks, labels, or numbers to collide with each other.
- Prefer fewer, larger text groups over many small annotations.
- Keep headline and body contrast obvious in size, weight, and spacing.
- If a slide is text-heavy, redesign the hierarchy instead of shrinking everything.
- If a slide contains table-like information, convert it into presentation-friendly structure unless the user explicitly requires a literal dense table.

For presentation use, apply the full typography scale from [presentation-layout-rules.md](./references/presentation-layout-rules.md). The eight roles and their hard minimums are:

| Role | Min |
|---|---|
| Display Title | `44px` |
| Section Heading | `28px` |
| Body | `22px` |
| Table Header | `20px` |
| Table Cell | `18px` |
| Support Copy | `18px` |
| Label / Caption | `16px` |
| Page Number (chrome only) | `14px` |

Do not shrink any role below its minimum. If content does not fit, reduce content, split the slide, or rebuild the hierarchy. When the chosen style is intentionally fancy or experimental, preserve the style but still protect legibility.

## Tables And Text-Heavy Content

Read [presentation-layout-rules.md](./references/presentation-layout-rules.md).

When the user asks for tables, comparisons, or many words:

- Default to redesigned comparison blocks, metric cards, timeline rows, or labeled columns instead of raw spreadsheet tables.
- Use a true table only when row-column comparison is the main point and simplifying it would lose meaning.
- Break large tables into multiple slides when needed.
- Highlight only the few values or row groups that matter.
- Maintain generous padding inside cells or cards so text never feels cramped.
- For dense content, prefer 3-6 major points per slide rather than squeezing everything into one page.

## Geometry-Sensitive Content

Read [geometry-preserve.md](./references/geometry-preserve.md) when a slide contains diagrams, framework maps, org charts, box-and-arrow structures, or strict tables.

Apply these rules:

- `geometry_mode=auto`: preserve geometry when box size, connector position, or table structure carries meaning.
- `geometry_mode=preserve`: keep the structural skeleton intact even if that means reducing copy or splitting the figure across slides.
- `geometry_mode=recompose`: reinterpret the content into slide-friendly cards or bands only when the user explicitly wants that.
- For geometry-sensitive slides, style changes surface treatment only. Do not distort the diagram's core proportions just to match a preferred layout prototype.
- Use explicit tracks, coordinates, or bounded box sizes for the diagram skeleton instead of leaving box proportions fully driven by text length.
- If content does not fit inside the diagram cleanly, shorten labels, split the figure, or move detail into notes. Do not compress the geometry until the structure becomes misleading.

## Mandatory HTML Review

Read [html-review-checklist.md](./references/html-review-checklist.md).

After generating each slide, perform a second-pass review before delivery:

1. Check for overlap, collision, clipping, and crowding.
2. Check that typography is large enough for presentation.
3. Check that text-heavy or table-heavy content has been reformatted for slides.
4. Check that geometry-sensitive diagrams or tables still preserve their intended proportions.
5. Check that the chosen style is still intact after readability adjustments.
6. When tools allow it, render the HTML and inspect the actual visual result instead of relying only on source review.
7. If exporting to PPT, confirm the rendered PNG aspect ratio matches the final PPT slide.
8. Revise the HTML if any item fails.

Never hand off first-draft HTML without this review pass.

## PPT Export

When the user wants `ppt` or `both`, use the bundled scripts:

1. Ensure dependencies are installed with `npm install`.
2. Render HTML slides to PNG:

```powershell
node .\scripts\render_slides.mjs --input .\outputs\html --output .\outputs\rendered
```

3. Build the PPTX:

```powershell
node .\scripts\export_ppt.mjs --input .\outputs\rendered --output .\outputs\ppt\deck.pptx
```

The PPT export is intentionally image-based for fidelity. Each slide becomes one full-bleed PNG inside a 16:9 deck.

## Quality Checks

- The chosen style matches the content type and tone.
- The user can understand why that style was chosen.
- Every slide remains visually coherent within one style family.
- Text does not overlap, collide, clip, or crowd nearby elements.
- Typography is large enough for projection and presentation use.
- Text-heavy and table-like content has been reformatted into stronger slide hierarchy where appropriate.
- A second-pass HTML review happened after generation, not only before.
- PPT pages preserve the HTML composition without cropping or scaling errors.
- Decorative blocks, especially dark or saturated ones, do not invade the primary reading zones unless that overlap is deliberate, padded, and presentation-safe.
- All primary content stays within the main frame area (`108px` to `804px` vertically).
- No text content appears in the top reserved zone (`0-96px`) or bottom reserved zone (`804-900px`) except chrome labels allowed by the current `chrome` mode.
- Consecutive slides use different layout prototypes.
- A 10-slide deck uses at least 5 distinct layout prototypes.
- Refinements preserve the original style instead of flattening all decks toward the same density or ornament pattern.
