# Slides Maker

![Release](https://img.shields.io/badge/release-v0.3.0-1f2937)
![Skill](https://img.shields.io/badge/skill-maker-b85038)
![Agents](https://img.shields.io/badge/agents-Antigravity%20%7C%20Codex%20%7C%20Claude%20Code-4b5563)

`maker` is a presentation-design skill (invoked with `/maker`) for turning topics or page-structured Markdown into polished `1600x900` HTML slides, then exporting those slides to a high-fidelity image-based PPTX when needed.

It is designed to work across AI coding agents (Antigravity, Codex, Claude Code, and others). The repository root (`Slides-maker/`) is the full development workspace. `skills/maker/` is the distributable skill bundle that mirrors the shared skill content.

## Quick Start

1. Install dependencies with `npm install` and `npx playwright install chromium`.
2. Prepare one Markdown file grouped by `Page 1`, `Page 2`, and so on.
3. Follow the 3-step flow (`Theme -> Style -> Presentation Structure`), or provide page-by-page Markdown to keep your own slide structure.
4. Generate HTML slides, review them, then export to PNG or PPTX when needed.

If you want a ready-made Markdown skeleton, start from [`references/deck-markdown-template.md`](./references/deck-markdown-template.md).

## What It Does

- Walks the user through an **interactive multiple-choice quiz** (`Theme -> Style -> Presentation Structure`), displaying bundled style preview visuals (`styles/General/previews/gallery.jpg` + individual thumbnails), highlighting 1–2 `(Recommended)` fits first while keeping every style and all 12 presentation structures selectable.
- Accepts page-by-page Markdown as the primary content handoff format.
- Classifies each slide by content role before choosing a layout prototype.
- Enforces a fixed safe content frame so primary content stays presentation-safe.
- Preserves geometry-sensitive diagrams and strict tables when structure carries meaning.
- Reviews every generated HTML slide for overlap, clipping, and readability.
- Supports `presentation_scenario`, `quality_tier`, brand locks, and speaker-notes sidecars for public-stage decks.
- Produces rubric-based audit reports for public-stage review instead of relying on layout checks alone.
- Treats bundled public-stage demos as internal benchmark artifacts, not default public showcase material.
- Exports finished HTML slides to PNG and then to PPTX.

## Typical Use Cases

- Business and policy decks that need disciplined hierarchy and presentation-safe typography.
- Brand, culture, and exhibition decks that need stronger visual direction than standard slide templates.
- Static HTML-to-PPT workflows where final visual fidelity matters more than editable PowerPoint primitives.

## Current Workflow

The core workflow is defined in [`SKILL.md`](./SKILL.md) and mirrored in [`skills/maker/SKILL.md`](./skills/maker/SKILL.md).
Runtime behavior is enforced by the shared engine under [`scripts/slide_engine/`](./scripts/slide_engine/).
The Markdown style files in [`styles/`](./styles/) remain design references and must stay manually synced with that executable manifest.

The important reference chain is:

1. [`references/theme-selector.md`](./references/theme-selector.md) (ask the user to choose a theme first)
2. [`references/style-selector.md`](./references/style-selector.md) (show all styles available in the chosen theme)
3. [`references/presentation-structure-selector.md`](./references/presentation-structure-selector.md) (show all 12 presentation structures when no Markdown structure is given)
4. [`references/presentation-layout-rules.md`](./references/presentation-layout-rules.md)
5. [`references/html-review-checklist.md`](./references/html-review-checklist.md)
6. [`references/presentation-quality-rubric.md`](./references/presentation-quality-rubric.md)
7. [`references/layout-prototypes.md`](./references/layout-prototypes.md)
8. [`references/safe-zone.md`](./references/safe-zone.md)
9. [`references/geometry-preserve.md`](./references/geometry-preserve.md) for diagrams and strict tables
10. The chosen style file in [`styles/<Theme>/`](./styles/General/)

The workflow is content-first:

1. Read Markdown grouped by `Page 1`, `Page 2`, and so on.
2. Infer the role of each slide, such as `cover`, `metric`, `comparison`, or `closing`.
3. Select a layout prototype based on style family and content role.
4. Keep primary content inside the slide safe zone.
5. Preserve diagram geometry when the page contains framework maps, box structures, org charts, or strict tables.
6. Generate one HTML file per slide.
7. Review and revise before delivery.
8. Export to PPT only when needed.

## Public-Stage Task Flow

For public-facing decks, the canonical flow is no longer "generate once and export".
Use a task pipeline instead:

1. Draft generation
2. Polish pass
3. Audit gate
4. Render / export

The public-stage builder writes task artifacts per style directory:

- `task-report.md`
- `task-report.json`
- `deck-manifest.json`
- `speaker-notes.md`

Run the full public-stage benchmark pipeline with:

```powershell
npm run build:public-stage
```

## Layout And Safe Zone Contract

The current system is no longer a loose “fill the page” template. It uses a fixed slide contract:

- Slide canvas: `1600 x 900`
- Main content frame: `y = 108px` to `y = 804px`
- Top reserved zone: `0-96px`
- Bottom reserved zone: `804-900px`
- Primary content must live inside `.main-frame`
- Chrome labels are controlled by `chrome=all|bookend|none`
- Default chrome mode is `bookend`

See:

- [`references/layout-prototypes.md`](./references/layout-prototypes.md)
- [`references/safe-zone.md`](./references/safe-zone.md)
- [`references/geometry-preserve.md`](./references/geometry-preserve.md)

## Style Gallery

Styles are organized by **theme** (currently `General` in [`styles/General/`](./styles/General/)). The skill currently ships with 10 active styles (`C`, `D`, `G`, `J`, `K`, `L`, `M`, `N`, `O`, `P`). Treat the gallery as a visual capability map:
controlled presentation languages that can be applied to different delivery contexts after the polish and audit passes.

### Style Profiles

| Style | Theme | Name | Family | Best For | Public-Stage Fit |
|---|---|---|---|---|---|
| C | General | Risograph Print | poster | campaign reveals, creative launches, indie brand announcements | High |
| D | General | Bauhaus Geometry | geometry | product frameworks, design keynotes, structured launch stories | Very High |
| G | General | Neo Brutalism | brutal | startup launches, manifesto decks, bold keynote moments | High |
| J | General | Memphis Pop | playful | education launches, social campaigns, entertainment programs | High |
| K | General | Diagonal Cobalt | diagonal | executive finance reports, board decks, quarterly reviews, data briefings | Very High |
| L | General | Seminar Geometric | seminar | research seminars, academic symposiums, methodology walkthroughs, design talks | Very High |
| M | General | Noir Ribbon | noir | creative studio credentials, dark-mode agency pitch decks, brand portfolios | High |
| N | General | Grid Doodle | scrapbook | creative workshops, student/team project kickoffs, brainstorms, educational decks | High |
| O | General | Cobalt Volt | campaign | marketing strategy decks, growth agency pitches, SaaS GTM plans, brand positioning | Very High |
| P | General | Marine Marigold | editorial-block | creative briefs, fashion/editorial lookbooks, Swiss brand direction decks | Very High |

Detailed selection guidance lives in:

- [`references/theme-selector.md`](./references/theme-selector.md)
- [`references/style-selector.md`](./references/style-selector.md)
- [`styles/General/`](./styles/General/)

## Repository Structure

```text
Slides-maker/
|- SKILL.md
|- AGENTS.md
|- references/
|  |- deck-markdown-template.md
|  |- geometry-preserve.md
|  |- html-review-checklist.md
|  |- layout-prototypes.md
|  |- presentation-quality-rubric.md
|  |- presentation-layout-rules.md
|  |- presentation-structure-selector.md
|  |- safe-zone.md
|  |- style-selector.md
|  `- theme-selector.md
|- styles/
|  |- README.md
|  `- General/
|     |- previews/
|     |- bauhaus-geometry.md
|     |- cobalt-volt.md
|     |- diagonal-cobalt.md
|     |- grid-doodle.md
|     |- marine-marigold.md
|     |- memphis-pop.md
|     |- neo-brutalism.md
|     |- noir-ribbon.md
|     |- risograph-print.md
|     `- seminar-geometric.md
|- scripts/
|  |- render_slides.mjs
|  |- export_ppt.mjs
|  |- build_public_stage_cases.mjs
|  |- build_twitter_style_cases.mjs
|  |- check_shared_engine_usage.mjs
|  |- build_review_sheets.mjs
|  |- generate_style_previews.mjs
|  |- public_stage_cases/
|  |- slide_engine/
|  `- twitter_style_cases/
|- skills/
|  `- maker/
|     |- SKILL.md
|     |- references/
|     |- styles/
|     `- scripts/
`- outputs/
   |- html/
   |- rendered/
   `- ppt/
```

## Root Workspace vs Skill Bundle

The repository root is the full working project:

- `package.json` and `package-lock.json`
- development scripts
- preview assets
- example generation and audit scripts
- universal AI agent project entrypoint (`AGENTS.md`)

`skills/maker/` is the portable skill payload:

- shared `SKILL.md`
- shared references
- shared styles
- shared `render_slides.mjs` and `export_ppt.mjs`

This means:

- the core skill workflow is identical in both places
- the root is the complete superset
- `skills/maker/` is suitable as a distribution bundle
- standalone dependency installation still happens from the root in this repo

## Entry Points

- [`SKILL.md`](./SKILL.md) is the core skill workflow.
- [`AGENTS.md`](./AGENTS.md) contains repo-local guidance for AI agent development.

## Setup

Install dependencies:

```powershell
npm install
npx playwright install chromium
```

## Main Commands

Render HTML slides to PNG:

```powershell
node .\scripts\render_slides.mjs --input .\outputs\html --output .\outputs\rendered
```

Export PNG slides to PPTX:

```powershell
node .\scripts\export_ppt.mjs --input .\outputs\rendered --output .\outputs\ppt\deck.pptx
```

Run both:

```powershell
npm run build:ppt
```

Build style preview assets:

```powershell
npm run build:style-previews
```

Build the full public-stage internal benchmark:

```powershell
npm run build:public-stage
```

Check that all pipelines still route through the shared engine:

```powershell
npm run check:shared-engine
```

## PPT Export Metadata

PPT author and company are environment-driven:

```powershell
$env:PPT_AUTHOR = "Your Name"
$env:PPT_COMPANY = "Your Team"
```

If unset, the export falls back to:

- `PPT_AUTHOR`: `AI Agent`
- `PPT_COMPANY`: `Slides Maker`

## Recommended Markdown Input

The preferred input is one Markdown file already grouped by slide.

Example:

```markdown
# Page 1
## Title
2026 Market Outlook

## Subtitle
Why Southeast Asia matters now

## Key Points
- EV penetration accelerated in three urban clusters
- Battery localization is improving margin outlook
- Policy support remains uneven by country

# Page 2
## Title
Key Drivers

## Sections
### Demand
- Fleet adoption
- Urban charging growth
```

Reusable template:

- [`references/deck-markdown-template.md`](./references/deck-markdown-template.md)

## Template Library

This repo now treats templates as reusable starting structures instead of outward-facing story demos.
They are meant to shorten production time, standardize hierarchy, and feed the draft step of the pipeline before polishing.

Recommended starting file:

- [`references/deck-markdown-template.md`](./references/deck-markdown-template.md)

Use these when you want:

- a neutral structure with no fixed subject matter
- a reusable deck skeleton for internal workflows
- a clean starting point before applying any specific style

If you need product-grade validation of the repository itself, the canonical benchmark is:

```powershell
npm run build:public-stage
```

The repo demo builders are fixed internal benchmark pipelines:

- they exist as internal benchmark and release-gate pipelines
- public-stage runs use `draft -> polish -> audit -> render/export`
- they are not the default outward-facing demo story for the repository

## Quality Standard

This skill is intentionally stricter than a normal HTML generator.

Every generated slide should satisfy:

- no text collision
- no clipping
- readable type at presentation distance
- strong hierarchy for text-heavy content
- slide-safe spacing and padding
- all main content inside `.main-frame`
- no accidental text in reserved chrome zones
- no repeated layout prototype on consecutive slides

The review rules live in:

- [`references/presentation-layout-rules.md`](./references/presentation-layout-rules.md)
- [`references/html-review-checklist.md`](./references/html-review-checklist.md)
- [`references/presentation-quality-rubric.md`](./references/presentation-quality-rubric.md)

## Outputs

- HTML slides: [`outputs/html/`](./outputs/html/)
- rendered PNGs: [`outputs/rendered/`](./outputs/rendered/)
- PPTX decks: [`outputs/ppt/`](./outputs/ppt/)

## Notes

- The root repo includes helper and audit scripts that are not part of the minimal distribution bundle.
- Existing smoke-test HTML files under `outputs/html/` are just local artifacts, not the canonical layout template.
- The canonical behavior should always be taken from `SKILL.md` plus the reference documents.
