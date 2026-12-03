# Custom Style Creator (`My Styles`)

Use this guide whenever the user selects **`Create your own style`** (Step 1), selects **`+ Create a new style`** inside **`My Styles`** (Step 2), or shares a template URL, file, or brand guide to turn into a reusable custom style.

## Storage Location (User-Level, Survives Skill Updates)

All user-created custom styles live in the user's home directory so they persist across skill updates and work across every project:

- **Cross-platform path:** `~/.slides-maker/custom-styles/`
  - **Windows:** `%USERPROFILE%\.slides-maker\custom-styles\`
  - **macOS / Linux:** `$HOME/.slides-maker/custom-styles/`

### Folder Structure

```text
~/.slides-maker/custom-styles/
├── README.md                  # Custom style catalog table (same format as built-in themes)
├── <style-slug>.md            # Reusable custom style specification
└── previews/                  # Optional — generated when Playwright is available
    ├── <style-slug>.html      # 1600x900 1-slide preview source
    ├── <style-slug>.jpg       # 800x450 rendered thumbnail
    ├── gallery.jpg            # Compiled contact sheet (for ChatGPT / Claude / CLI)
    └── gallery_widget.html    # Self-contained base64 widget (for Antigravity <agent-embed>)
```

---

## Step-by-Step Creation Workflow

### 1. Gather the Template Input

Ask the user to share their visual reference (if they haven't already). Accept **any** of the following:

- **Template URL:** Canva, Figma, Slidesgo, Behance, Dribbble, website, or design showcase link.
- **Attached File(s):** Screenshots/images (`.png`, `.jpg`, `.webp`), `.pdf` decks, `.pptx` files, or `.html` slides.
- **Brand Guidelines / Text Description:** Hex palette, typography, visual references, and desired mood/material world.
- **Optional Style Name:** Ask or propose a clean 2–3 word style name (e.g., `Nordic Slate`, `Studio Vermilion`) — **never** use internal prefixes like `Style X` or `Custom 1`.

### 2. Mandatory Anti-AI & Craft Audit (Before Authoring)

Before writing the custom style spec, **read and follow all three core guidelines**:

1. [`../research/avoid-ai-design/why-designs-look-like-ai.md`](../research/avoid-ai-design/why-designs-look-like-ai.md)
2. [`../styles/README.md`](../styles/README.md)
3. [`./image-guidelines.md`](./image-guidelines.md)

Analyze the user's template through these rules:

- **Ground in a real-world print or material lineage** using the 5 Grounding Questions.
- **Eliminate First-Order & Second-Order AI defaults:** No unrequested purple/indigo gradients, no `Inter` monoculture, no reflexive thin horizontal divider lines (`SD3`), no tracked ALL-CAPS eyebrow spam (`SD4`), no decorative `01 / 02 / 03` numerals on unordered lists (`SD6`), no identical bordered card kits (`K2`), no glassmorphism (`K3`), and no `chrome` clutter (keep `chrome=none` by default).
- **Avoid Third-Order reflexes:** Do not force paper grain or handmade texture onto flat, institutional, or digital templates.
- **Preserve authentic domain props & visual signatures** from the user's template (distinctive framing, shapes, motifs, typography contrast, color blocking) while ensuring WCAG AA `4.5:1` contrast and typography hard minimums (`Display >= 44px`, `Heading >= 28px`, `Body >= 22px`, `Table Cell >= 18px`, `Caption >= 16px`).

### 3. Author & Save the Style Spec

1. Create `~/.slides-maker/custom-styles/` if it does not already exist.
2. Convert the clean style name into a lowercase kebab-case filename: `<style-slug>.md` (e.g., `nordic-slate.md`).
3. Write `~/.slides-maker/custom-styles/<style-slug>.md` with these required sections:
   - **Title & Material Lineage:** Clean style name, real-world design lineage, and reference source summary.
   - **Color Palette:** Exact hex tokens for canvas, primary ink, secondary ink, surface fills, primary/secondary accents, and contrast notes.
   - **Typography:** Display font, body font, optional mono/accent font (with Google Fonts import URL), weights, tracking, and enforcement of hard minimums.
   - **Layout & Whitespace Rhythm:** Safe-zone compliance (`y = 108px` to `804px`), grid rhythm, alignment, and spacing principles.
   - **Graphic Elements & Domain Props:** Authentic visual motifs, framing, rules, or inline SVG props drawn from the template.
   - **`## Image Treatment` (Mandatory):**
     - **Photo Density Tier & Auto-Sourcing:** Declare **Heavy (Photo-Led)**, **Moderate**, or **Light (Curated Accent)** (every style uses at least 1–2 real non-watermarked photos per deck unless the user opts out).
     - **Frame Geometry:** Exact `border-radius`, border/outline, shadow (or zero-shadow rule), and `object-fit`.
     - **Color & Surface Treatment:** How photography integrates with the template's canvas and palette.
     - **True-Color / UI Exceptions:** Clean `object-fit: contain` framing for logos, UI screenshots, and diagrams.
   - **Anti-AI Guardrails:** Explicit do/don't rules tailored to this style so future slides never drift into generic AI defaults.
4. Create or update `~/.slides-maker/custom-styles/README.md` using the standard per-theme catalog format:

```markdown
# My Styles — Custom Style Catalog

User-created presentation styles stored in `~/.slides-maker/custom-styles/`.

| Style | File | Visual Description | Best For |
|---|---|---|---|
| **Nordic Slate** | [`nordic-slate.md`](./nordic-slate.md) | Cool stone canvas, crisp geometric grotesque type, cobalt rule accents | Strategy decks, architecture briefs, product updates |
```

### 4. Auto-Generate Preview Thumbnail & Gallery (Graceful Fallback)

After saving the style spec, generate a 1-slide `1600x900` preview so future runs of `My Styles` show visual preview cards:

1. Write a representative `1600x900` cover slide demonstrating the new style to `~/.slides-maker/custom-styles/previews/<style-slug>.html` (using real non-watermarked local imagery if the style is photo-led, and obeying all safe-zone and typography minimums).
2. Run the bundled custom gallery builder:
   ```powershell
   node ./scripts/build_custom_style_gallery.mjs
   ```
   This renders any `.html` files in `~/.slides-maker/custom-styles/previews/` into `<style-slug>.jpg` thumbnails and rebuilds `gallery.jpg` and `gallery_widget.html`.
3. **Graceful fallback:** If Node.js or Playwright/Chromium is unavailable in the user's environment, do **not** fail or block the user. Keep the saved `<style-slug>.md` and `README.md`; future `My Styles` selections will cleanly fall back to the text catalog descriptions.

### 5. Continue Straight Into the Deck

Once the custom style is saved:
- Confirm the saved path (`~/.slides-maker/custom-styles/<style-slug>.md`) briefly.
- If the user already has a deck topic or Markdown input in this session, **proceed immediately to Step 3 ([`presentation-structure-selector.md`](./presentation-structure-selector.md))** using the newly created style (skipping Step 1 and Step 2).
- If the user only wanted to create and save a style without building a deck yet, stop cleanly after confirming it is ready in **`My Styles`**.
