# Style Selector

Read [`theme-selector.md`](./theme-selector.md) **first** to ask the user to pick a theme. Once a theme is selected, use this file to show the user **all styles available in that theme** when they have not already picked a specific style.

## Theme: `General` (`./styles/General/`)

- **Inline Chat Widget (Preferred in Antigravity):** `./styles/General/previews/gallery_widget.html`
- **Combined Visual Comparison Sheet:** `./styles/General/previews/gallery.jpg`

| Style Name | Spec File | Preview Image | Visual Description | Best For |
|---|---|---|---|---|
| **Risograph Print** | `./styles/General/risograph-print.md` | `./styles/General/previews/risograph-print.jpg` | Strict two-ink multiply overprint, 2-3px registration shift, tactile workshop print energy | Creative proposals, indie brands, launch teasers, event promos |
| **Bauhaus Geometry** | `./styles/General/bauhaus-geometry.md` | `./styles/General/previews/bauhaus-geometry.jpg` | Flat architectural geometry, cool stone + Bauhaus cobalt + ochre, modernist poster clarity | Architecture, design talks, product frameworks, reports, conference decks |
| **Neo Brutalism** | `./styles/General/neo-brutalism.md` | `./styles/General/previews/neo-brutalism.jpg` | High-contrast newsprint + signal yellow/vermilion/cobalt blocks, 3px borders, zero-blur hard shadows | Startup pitches, product launches, bold opinionated manifestos |
| **Memphis Pop** | `./styles/General/memphis-pop.md` | `./styles/General/previews/memphis-pop.jpg` | Bright opaque geometric collisions, crisp outlines, cheerful Fredoka + Outfit energy | Entertainment, education, social campaigns, kids, festival content |
| **Diagonal Cobalt** | `./styles/General/diagonal-cobalt.md` | `./styles/General/previews/diagonal-cobalt.jpg` | Flat matte tri-tone (obsidian, pure white, institutional cobalt) with razor-sharp 45-degree diagonal corner blocks | Executive finance reports, board decks, quarterly reviews, data-driven briefings |
| **Seminar Geometric** | `./styles/General/seminar-geometric.md` | `./styles/General/previews/seminar-geometric.jpg` | Four-surface flat matte Bauhaus-retro palette (charcoal, ivory, plum, cerulean) + electric tangerine geometric vector bursts and borderless rounded panels | Research seminars, academic symposiums, methodology walkthroughs, design talks |
| **Noir Ribbon** | `./styles/General/noir-ribbon.md` | `./styles/General/previews/noir-ribbon.jpg` | Dark matte charcoal monochrome canvas, airy Sora + Manrope type, 5×2 dot matrix, and one grainy stippled chromatic ribbon | Creative studio credentials, dark-mode pitch decks, agency proposals, brand portfolios |
| **Grid Doodle** | `./styles/General/grid-doodle.md` | `./styles/General/previews/grid-doodle.jpg` | Crisp white graph-paper notebook canvas, multicolor offset-stroked perimeter blobs, black-bordered pill bars & taped sticky notes | Creative workshops, student/team project kickoffs, brainstorms, educational decks |
| **Cobalt Volt** | `./styles/General/cobalt-volt.md` | `./styles/General/previews/cobalt-volt.jpg` | Royal cobalt blue canvas, tight-tracked DM Sans headlines, electric volt chartreuse vector accents (stacked ellipses, scribble underlines, checkerboards) & white UI pills | Marketing strategy decks, growth agency pitches, SaaS GTM plans, brand positioning |
| **Marine Marigold** | `./styles/General/marine-marigold.md` | `./styles/General/previews/marine-marigold.jpg` | Stark zero-ornament Swiss color-blocking in deep marine navy + marigold amber, heavy Montserrat grotesk headlines, razor-sharp 0px split screens | Creative briefs, fashion/editorial lookbooks, brand direction decks, agency credentials |

## Subject Grounding (Before Recommending)

Before recommending from the `General` theme, ground the choice in the subject's real world so the style serves the material instead of feeling like a costume:

- Ask what the subject's world already prints or presents (exhibition posters, architecture manuals, indie zines, packaging, gig flyers, festival programs, quarterly financial disclosures, university symposium posters, dark-mode studio portfolios, graph-paper project notebooks, digital campaign pitch decks, or fashion-agency creative briefs).
- Choose **Diagonal Cobalt** for executive financial reports, investor/board updates, and high-contrast corporate data briefings; **Seminar Geometric** for research seminars, academic symposiums, and structured methodology decks; **Noir Ribbon** for dark-mode creative studio credentials and monochrome brand portfolios; **Grid Doodle** for playful workshops, creative project kickoffs, and educational brainstorms; **Cobalt Volt** for modern digital marketing strategy and growth agency pitches; **Marine Marigold** for high-contrast creative briefs and editorial brand direction; **Bauhaus Geometry** for analytical, structured, or architectural decks; **Risograph Print** for editorial print craft and indie launches; **Neo Brutalism** for confrontational or high-energy pitches; and **Memphis Pop** for playful, educational, or community-driven topics.

## Recommendation Rules

- Recommend **Diagonal Cobalt** for executive finance, quarterly reviews, board briefings, and corporate data decks.
- Recommend **Seminar Geometric** for research seminars, academic talks, study methodology, and geometric visual storytelling.
- Recommend **Noir Ribbon** for creative studio credentials, dark-mode agency pitches, and monochrome brand portfolios.
- Recommend **Grid Doodle** for creative project kickoffs, classroom/student showcases, design-thinking workshops, and friendly team brainstorms.
- Recommend **Cobalt Volt** for marketing strategy decks, digital growth agency pitches, and modern SaaS go-to-market plans.
- Recommend **Marine Marigold** for creative briefs, fashion/editorial brand direction, and stark Swiss-grid agency lookbooks.
- Recommend **Bauhaus Geometry** for analytical, structured, architectural, or serious design material.
- Recommend **Risograph Print** or **Neo Brutalism** for bold campaign, startup pitch, or creative launch material.
- Recommend **Memphis Pop** for energetic, educational, youth, entertainment, or festival material.

## Cross-Agent Visual Gallery + Interactive Quiz Shape (Mandatory)

When asking the user to pick a style (Step 2 of 3), **show the bundled style previews and present a clean multiple-choice picker** adapted to the host agent (**Antigravity**, **Claude / Claude Code**, or **Codex / ChatGPT**):

1. **Display Style Previews (Using Bundled Assets in `./styles/<Theme>/previews/`):**
   - **Antigravity (inline Generative UI embed):** Create `style_gallery.html` in the conversation's artifact directory via `write_file` (`ArtifactMetadata: { UserFacing: true, RequestFeedback: false, Summary: "..." }`) to register it as an artifact, then copy `./styles/<Theme>/previews/gallery_widget.html` over `<ArtifactDir>/style_gallery.html` (because `gallery_widget.html` is fully self-contained with base64-inlined thumbnails — relative `<img>` URLs are blocked by the iframe sandbox). Output `<agent-embed src="file:///<ArtifactDir>/style_gallery.html"></agent-embed>` in your chat text **in the same turn** right above the `ask_question` call.
   - **Claude web / ChatGPT / Markdown-image UIs:** Embed `./styles/<Theme>/previews/gallery.jpg` directly in chat (`![General Theme Style Gallery](./styles/General/previews/gallery.jpg)`), or display individual `./styles/<Theme>/previews/<style-name>.jpg` thumbnails if the user asks to zoom in on specific styles.
   - **Claude Code CLI / Codex CLI (terminal-only environments):** Show clickable local file paths to `./styles/<Theme>/previews/gallery.jpg` and `./styles/<Theme>/previews/gallery_widget.html` (self-contained HTML that opens directly in any browser without a server) right above the picker so the user can view every style immediately.
2. **Present Styles as Clean Multiple-Choice Options (No `Style X` Prefix):**
   - Use the host agent's interactive multiple-choice question tool (`ask_question` in Antigravity, `AskUserQuestion` in Claude Code, or a crisp numbered menu `1.`–`10.` in Codex / plain-text chat).
   - **Use only the clean style name** (e.g., `Noir Ribbon`, `Bauhaus Geometry`, `Neo Brutalism`) — **never** prefix with `Style M —` or `Style G —`.
   - **Always highlight 1–2 recommended styles** for the user's topic by prefixing them with `(Recommended)` and placing them **first** in the options list:
     - `(Recommended) Noir Ribbon — Dark matte charcoal monochrome canvas with a stippled chromatic ribbon`
     - `Neo Brutalism — High-contrast newsprint with hard-shadow blocks`
   - **Respect the host picker tool's per-page option limit** so every option stays numbered and nothing is clipped:
     - **Antigravity (`ask_question`, max 9):** Show the top 8 styles + option `9: More styles (show remaining 2) →`, then remaining styles + `← Back to Page 1`.
     - **Claude Code (`AskUserQuestion`, max 4):** Show 3 styles + option `4: More styles →` per page until the user picks a style (with `← Back` on subsequent pages).
     - **Codex / ChatGPT / plain-text fallback:** Show all 10 styles as a clean numbered list (`1.`–`10.`) with the 1–2 `(Recommended)` styles first so the user can reply with a single number or name.

After the user selects a style, load its spec file (`./styles/<Theme>/<style-name>.md`, e.g., `./styles/General/noir-ribbon.md`) and proceed to [`presentation-structure-selector.md`](./presentation-structure-selector.md) (unless a page-by-page Markdown structure or presentation structure was already given).
