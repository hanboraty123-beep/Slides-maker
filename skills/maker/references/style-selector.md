# Style Selector

Read [`theme-selector.md`](./theme-selector.md) **first** to ask the user to pick a theme. Once a theme is selected, **load ONLY that theme's catalog file** (`./styles/<Theme>/README.md`) so you never waste context reading styles from unselected themes.

## Theme Style Catalogs (Load Chosen Theme Only)

| Theme | Style Catalog (Read This Only) | Count | Inline Widget | Comparison Sheet |
|---|---|---:|---|---|
| **General** | [`./styles/General/README.md`](../styles/General/README.md) | 10 | `./styles/General/previews/gallery_widget.html` | `./styles/General/previews/gallery.jpg` |
| **Business & Finance** | [`./styles/Business-Finance/README.md`](../styles/Business-Finance/README.md) | 4 | `./styles/Business-Finance/previews/gallery_widget.html` | `./styles/Business-Finance/previews/gallery.jpg` |
| **Tech & Startup** | [`./styles/Tech-Startup/README.md`](../styles/Tech-Startup/README.md) | 11 | `./styles/Tech-Startup/previews/gallery_widget.html` | `./styles/Tech-Startup/previews/gallery.jpg` |
| **Creative & Editorial** | [`./styles/Creative-Editorial/README.md`](../styles/Creative-Editorial/README.md) | 10 | `./styles/Creative-Editorial/previews/gallery_widget.html` | `./styles/Creative-Editorial/previews/gallery.jpg` |
| **Education & Research** | [`./styles/Education-Research/README.md`](../styles/Education-Research/README.md) | 12 | `./styles/Education-Research/previews/gallery_widget.html` | `./styles/Education-Research/previews/gallery.jpg` |
| **Marketing & Sales** | [`./styles/Marketing-Sales/README.md`](../styles/Marketing-Sales/README.md) | 5 | `./styles/Marketing-Sales/previews/gallery_widget.html` | `./styles/Marketing-Sales/previews/gallery.jpg` |
| **Playful & Events** | [`./styles/Playful-Events/README.md`](../styles/Playful-Events/README.md) | 7 | `./styles/Playful-Events/previews/gallery_widget.html` | `./styles/Playful-Events/previews/gallery.jpg` |
| **Sports** | [`./styles/Sports/README.md`](../styles/Sports/README.md) | 10 | `./styles/Sports/previews/gallery_widget.html` | `./styles/Sports/previews/gallery.jpg` |
| **Environment** | [`./styles/Environment/README.md`](../styles/Environment/README.md) | 7 | `./styles/Environment/previews/gallery_widget.html` | `./styles/Environment/previews/gallery.jpg` |
| **Foods** | [`./styles/Foods/README.md`](../styles/Foods/README.md) | 9 | `./styles/Foods/previews/gallery_widget.html` | `./styles/Foods/previews/gallery.jpg` |
| **Culture & Religion** | [`./styles/Culture-Religion/README.md`](../styles/Culture-Religion/README.md) | 11 | `./styles/Culture-Religion/previews/gallery_widget.html` | `./styles/Culture-Religion/previews/gallery.jpg` |
| **My Styles** *(User Custom)* | `~/.slides-maker/custom-styles/README.md` | Dynamic | `~/.slides-maker/custom-styles/previews/gallery_widget.html` *(if present)* | `~/.slides-maker/custom-styles/previews/gallery.jpg` *(if present)* |

## Subject Grounding (Before Recommending)

Ground your `(Recommended)` picks in the subject's real world (e.g., executive disclosures, lab notebooks, exhibition posters, fine-dining menus, tournament playbooks, heritage monographs) so the style serves the material instead of feeling like a costume. Match the user's topic against the `Visual Description` and `Best For` columns in the chosen theme's `README.md`.

## Cross-Agent Visual Gallery + Interactive Quiz Shape (Mandatory)

When asking the user to pick a style (Step 2 of 3), **show the bundled style previews and present a clean multiple-choice picker** adapted to the host agent (**Antigravity**, **Claude / Claude Code**, or **Codex / ChatGPT**):

1. **Display Style Previews (Using Bundled Assets in `./styles/<Theme>/previews/` or `~/.slides-maker/custom-styles/previews/`):**
   - **Antigravity (inline Generative UI embed):** Create `style_gallery.html` in the conversation's artifact directory via `write_file` (`ArtifactMetadata: { UserFacing: true, RequestFeedback: false, Summary: "..." }`), then copy `gallery_widget.html` over `<ArtifactDir>/style_gallery.html` (fully self-contained with base64-inlined thumbnails). Output `<agent-embed src="file:///<ArtifactDir>/style_gallery.html"></agent-embed>` right above the `ask_question` call.
   - **Claude web / ChatGPT / Markdown-image UIs:** Embed `gallery.jpg` directly in chat, or individual `<style-name>.jpg` thumbnails if zoomed inspection is requested.
   - **Claude Code CLI / Codex CLI (terminal-only):** Show clickable local file paths to `gallery.jpg` and `gallery_widget.html` right above the picker.
   - **Graceful fallback for `My Styles`:** If `~/.slides-maker/custom-styles/previews/` has no rendered gallery yet (e.g., Playwright wasn't installed), skip the image embed and show each custom style's clean name + `Visual Description` from `~/.slides-maker/custom-styles/README.md`.
2. **Present Styles as Clean Multiple-Choice Options (No `Style X` Prefix):**
   - Use the host picker tool (`ask_question` in Antigravity, `AskUserQuestion` in Claude Code, or a numbered menu `1.`–`N.` in Codex / plain-text chat).
   - **Use only the clean style name** (e.g., `Noir Ribbon`, `Bauhaus Geometry`) — **never** prefix with `Style M —` or internal IDs.
   - **Always highlight 1–2 best-fit styles** by prefixing them with `(Recommended)` and placing them **first** in the options list.
   - **When in `My Styles`:** Always include **`+ Create a new style`** as an option so the user can add another custom style anytime (choosing it opens [`custom-style-creator.md`](./custom-style-creator.md)).
   - **Respect host per-page option limits:**
     - **Antigravity (`ask_question`, max 9):** Show top 8 styles + `9: More styles →` when > 9 styles exist (with `← Back to Page 1` on Page 2).
     - **Claude Code (`AskUserQuestion`, max 4):** Show 3 styles + `4: More styles →` per page (with `← Back` on subsequent pages).
     - **Codex / ChatGPT / plain-text:** Show all styles in the chosen theme as a clean numbered list (`1.`–`N.`) with the 1–2 `(Recommended)` styles first.

After the user selects a style, load **only** its spec file (`./styles/<Theme>/<style-name>.md`, or `~/.slides-maker/custom-styles/<style-name>.md` for `My Styles`) and proceed to [`presentation-structure-selector.md`](./presentation-structure-selector.md) (unless a page-by-page Markdown structure or presentation structure was already given).
