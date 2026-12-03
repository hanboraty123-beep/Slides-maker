# Theme Selector

Use this file **before** [`style-selector.md`](./style-selector.md) whenever the user has not already specified both a theme and a style.

## Selection Flow (Interactive Quiz: Theme -> Style -> Presentation Structure)

Run this 3-step selection as an **interactive multiple-choice quiz** using the host agent's multiple-choice picker tool (`ask_question` in Antigravity, `AskUserQuestion` in Claude Code). Fall back to a numbered plain-text list only if no picker tool exists.

1. **Step 1 — Pick a Theme:** Check `~/.slides-maker/custom-styles/` for any saved custom `.md` style specs (excluding `README.md`), then ask the user to choose a theme (unless already named). Prefix the best-fit built-in theme with `(Recommended)` and place it first, and **always pin the custom style option on Page 1** right before `More themes →`:
   - If **0** custom styles exist: label it **`Create your own style`** (choosing it opens [`custom-style-creator.md`](./custom-style-creator.md) so the user can paste a template URL, attach a file, or share brand guidelines).
   - If **1+** custom styles exist: label it **`My Styles (<N>)`** (choosing it opens Step 2 using `~/.slides-maker/custom-styles/README.md`, with a `+ Create a new style` option included).
2. **Step 2 — Preview & Pick a Style:** Once chosen, read [`style-selector.md`](./style-selector.md) and **only** `./styles/<Theme>/README.md` (or `~/.slides-maker/custom-styles/README.md` for `My Styles`), show the bundled preview gallery (`gallery_widget.html` or `gallery.jpg` if present, or text descriptions fallback), and present all styles in that theme with 1–2 `(Recommended)` first.
3. **Step 3 — Pick a Presentation Structure:** Once chosen, open [`presentation-structure-selector.md`](./presentation-structure-selector.md) and present all 12 structures with 1–2 `(Recommended)` first (skip if page-by-page Markdown or a structure was already given).
4. Load **only** the chosen style file from `./styles/<Theme>/<style-name>.md` (or `~/.slides-maker/custom-styles/<style-name>.md` for `My Styles`).

## Available Themes (11 Built-In Themes · 96 Styles + User Custom Styles)

| Theme | Folder | Styles | Best For |
|---|---|---:|---|
| **General** | `./styles/General/` | 10 | Versatile cross-domain decks: corporate finance, research seminars, editorial briefs, pitches, workshops, launches |
| **Business & Finance** | `./styles/Business-Finance/` | 4 | Corporate reports, board decks, economics briefings, wealth & fintech explainers, financial strategy |
| **Tech & Startup** | `./styles/Tech-Startup/` | 11 | Startup pitches, SaaS & AI launches, product demos, developer infrastructure, VR/spatial tech, enterprise telemetry |
| **Creative & Editorial** | `./styles/Creative-Editorial/` | 10 | Agency portfolios, creative briefs, brand direction, fashion & culture lookbooks, studio reels |
| **Education & Research** | `./styles/Education-Research/` | 12 | Academic seminars, university lectures, thesis defenses, STEM & science projects, classroom workshops |
| **Marketing & Sales** | `./styles/Marketing-Sales/` | 5 | Campaign proposals, GTM plans, sales reports, agency pitches, social-media playbooks, growth strategy |
| **Playful & Events** | `./styles/Playful-Events/` | 7 | Workshops, festivals, game nights, trivia & quiz events, campus orientation, community storytelling |
| **Sports** | `./styles/Sports/` | 10 | Athletic clubs, coaching playbooks, tournaments, youth sports seminars, racquet & field sports, mind-sports |
| **Environment** | `./styles/Environment/` | 7 | Sustainability, climate, ecology, conservation, biomes, and clean-energy presentations |
| **Foods** | `./styles/Foods/` | 9 | Culinary, fine dining, bakeries, street food, nutrition, menu, hospitality, and food-brand presentations |
| **Culture & Religion** | `./styles/Culture-Religion/` | 11 | Heritage, history, world religions, community, arts, cultural festivals, and faith-based presentations |
| **My Styles** *(or **Create your own style** when empty)* | `~/.slides-maker/custom-styles/` | User-defined | Your own reusable styles created from template URLs, attached files (PDF, image, PPTX, HTML), or brand guidelines |

## Interactive Quiz Shape

Before calling the picker, check `~/.slides-maker/custom-styles/` (Windows: `%USERPROFILE%\.slides-maker\custom-styles\`) to count saved `.md` style specs (excluding `README.md`).

Call the multiple-choice picker with one single-select question (`Step 1 of 3 — Choose a Theme`) including all 11 built-in themes plus the dynamic custom option, paginated cleanly to host picker limits:
- **Antigravity (`ask_question`, max 9):** Top 7 built-in themes (`(Recommended)` first) + **`My Styles (<N>)`** *(or **`Create your own style`** when 0 exist)* in slot 8 + `More themes →` in slot 9 (Page 2 shows the remaining 4 built-in themes + `← Back to Page 1`).
- **Claude Code (`AskUserQuestion`, max 4):** Top 2 built-in themes (`(Recommended)` first) + **`My Styles (<N>)`** *(or **`Create your own style`** when 0 exist)* in slot 3 + `More themes →` in slot 4.
- **Codex / ChatGPT / CLI (numbered list):** All 11 built-in themes (`(Recommended)` first) followed by **`My Styles (<N>)`** *(or **`Create your own style`** when 0 exist)*.

Wait for the user's theme selection:
- If they choose **`Create your own style`**, read [`custom-style-creator.md`](./custom-style-creator.md) and walk them through creating & saving their style, then continue straight to Step 3.
- If they choose **`My Styles (<N>)`** or any built-in theme, move to [`style-selector.md`](./style-selector.md) + that theme's `README.md`.
