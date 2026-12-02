# Theme Selector

Use this file **before** [`style-selector.md`](./style-selector.md) whenever the user has not already specified both a theme and a style.

## Selection Flow (Interactive Quiz: Theme -> Style -> Presentation Structure)

Run this 3-step selection as an **interactive multiple-choice quiz** using the host agent's multiple-choice picker tool (e.g., `ask_question` in Antigravity, `AskUserQuestion` in Claude Code). Only fall back to a numbered plain-text list if no interactive picker tool exists.

1. **Step 1 — Pick a Theme:** Ask the user to choose a theme via the interactive multiple-choice tool (unless they already named a theme or a specific style). Prefix the best-fit theme with `(Recommended)` and place it first.
2. **Step 2 — Preview & Pick a Style:** Wait for the user's theme choice. Once chosen, open [`style-selector.md`](./style-selector.md), **show the bundled style preview visuals** (`./styles/<Theme>/previews/gallery_widget.html`, `gallery.jpg`, and `<style-name>.jpg` thumbnails), and present **all styles available in that theme** as clickable multiple-choice options with 1–2 best fits prefixed `(Recommended)` and placed first.
3. **Step 3 — Pick a Presentation Structure:** Wait for the user's style choice. Once chosen, open [`presentation-structure-selector.md`](./presentation-structure-selector.md) and present **all 11 presentation structures** as clickable multiple-choice options with 1–2 best fits prefixed `(Recommended)` and placed first (unless the user already provided a page-by-page Markdown structure or named a presentation structure).
4. Load the chosen style file from `./styles/<Theme>/<style-name>.md` (e.g., `./styles/General/noir-ribbon.md`).

## Available Themes

| Theme | Folder | Preview Gallery | Styles Included | Best For |
|---|---|---|---|---|
| **General** | `./styles/General/` | `./styles/General/previews/gallery.jpg` | 10 styles (`Risograph Print`, `Bauhaus Geometry`, `Neo Brutalism`, `Memphis Pop`, `Diagonal Cobalt`, `Seminar Geometric`, `Noir Ribbon`, `Grid Doodle`, `Cobalt Volt`, `Marine Marigold`) | Versatile cross-domain presentation styles spanning corporate finance, research seminars, editorial creative briefs, marketing pitches, workshops, and campaign launches |

## Interactive Quiz Shape

Call the multiple-choice picker tool with one single-select question (`Step 1 of 3 — Choose a Theme`) and one option per theme (note: most interactive picker tools require at least **2 options**, so when only one theme is currently available, include a second convenience option to auto-select the best fit):

- `(Recommended) General — Versatile cross-domain collection (10 visual styles)`
- `Auto-select best fit — Skip browsing and let the agent choose the best theme & style for this topic`

Wait for the user's theme selection (or honor it immediately if they already specified one), then move to [`style-selector.md`](./style-selector.md).
