# Image Sourcing & Treatment Guidelines

Use this guide whenever a deck includes **user-provided images** or **internet-sourced photographs/visuals** (never AI-generated images unless the user explicitly asks for them).

---

## 1. Image Modes

| Mode | When to Use | Workflow |
|---|---|---|
| **User-Provided** | User attaches images, shares local file paths, or references images in Markdown (`![alt](path)` / `Image: path`) | Copy or reference the exact image files in `./outputs/html/assets/` so every slide resolves locally. Preserve original meaning and never crop out key subjects (faces, logos, UI text). |
| **Internet-Sourced (Default for ALL Styles)** | User does **not** supply images (applies to **every style** across all themes, scaled to the style's Photo Density Tier below) **or** explicitly asks to find real photos/visuals from the web | Search reputable, non-watermarked sources (Unsplash, Pexels, Wikimedia Commons, Pixabay, official press kits). **Download every selected high-resolution image locally** into `./outputs/html/assets/` (e.g., `slide_02_hero.jpg`) and verify the file decodes cleanly (`naturalWidth > 0`) before referencing it in HTML. Always include at least 1–2 topic-matched real photos even in graphic/typographic styles so decks never look like generic AI-generated vector templates. |
| **No Images (Explicit Opt-Out / Offline Fallback)** | User **explicitly** requests "no images" / "text-only" / "pure vector", or the environment has no network access | Keep slides pure HTML + CSS + inline SVG diagrams/charts (or use a style's typographic/color-block fallback). Never inject empty grey placeholder boxes or watermarked stock previews. |

### Photo Density Tiers (When Auto-Sourcing Internet Images)

Match the number of auto-sourced photos to the chosen style's visual identity so every deck feels grounded and bespoke without overwhelming graphic styles:

| Tier | Target Coverage | Best-Fit Styles | Typical Placement |
|---|---|---|---|
| **Heavy (Photo-Led)** | ~60–80% of slides | Photo-led `Creative & Editorial` & `Marketing & Sales` styles (e.g., `Terracotta Atelier`, `Safety Orange Swiss`, `Obsidian Amber`, `Bento Social`, `Velvet Folio`, `Signal Agency`) | Cover hero/split, editorial feature panels, collage tiles, full-bleed split showcases |
| **Moderate** | ~30–50% of slides (typically 2–4 slides in an 8–10 slide deck) | `Playful & Events`, editorial-leaning `General`, and visual `Education & Research` styles (e.g., `Marine Marigold`, `Diagonal Cobalt`, `Noir Ribbon`, `Carnival Storybook`, `Comic Trivia`, `Lab Binder`, `Crimson Scholar`) | Cover accent or key showcase, case study, speaker/team portraits, or real-world proof slides |
| **Light (Curated Accent)** | ~15–25% of slides (at least 1–2 slides per deck) | Strict graphic, chalkboard, blueprint, or high-contrast typographic styles (e.g., `Blueprint Math`, `Blackboard Chalk`, `Chalkboard Line`, `Ink Knockout`, `Lime Zine`, `Neo Brutalism`, `Seminar Geometric`, `Risograph Print`) | 1–2 curated real-world reference photos (lab/artifact specimen, architectural detail, duotone/B&W editorial accent) framed strictly in the style's `## Image Treatment` rules |

> **Preview Thumbnail Rule (Maintainers):** Whenever creating or regenerating style preview thumbnails (`styles/<Theme>/previews/`), **always use real, high-quality, non-watermarked photography** downloaded locally during preview rendering (baked into static `.jpg` thumbnails and self-contained base64 `gallery_widget.html`). **Never reuse the same internet photo across multiple style preview thumbnails** in a gallery — every thumbnail must feature a unique, subject-matched photograph.

---

## 2. Sourcing & Quality Rules (Internet Images)

1. **Download locally — never fragile hotlinks:** Save remote images into `./outputs/html/assets/` and reference them with relative paths (`./assets/<filename>`) in `slide_XX.html`. This prevents 403/CORS failures, broken hotlinks, and offline rendering issues in Playwright.
2. **Zero watermarks or low-res thumbnails:** Reject watermarked stock previews (Shutterstock, Getty, iStock, Adobe Stock comps) and blurry thumbnails. Target at least **1200px wide** for hero/half-slide visuals and **600px wide** for cards/portraits.
3. **Orientation matching:** Match the photo's natural aspect ratio to its container — use landscape photos for wide bands/banners, portrait or square photos for tall split panels or avatars.
4. **Honest attribution:** When an internet image requires credit (e.g., Wikimedia Commons CC-BY / Unsplash photographer credit) or the user requests sources, place a subtle `14px` credit line in `.chrome-bottom` (or a clean `16px` caption beneath the frame).

---

## 3. HTML & CSS Integration Rules

- **Style-native framing:** Always follow the chosen style's `## Image Treatment` section in `./styles/<Theme>/<style-name>.md` (border radius, stroke/border, shadow or zero-shadow rule, optional monochrome/duotone CSS filter, and surface rules).
- **Clean cropping (`object-fit`):**
  - Use `width: 100%; height: 100%; object-fit: cover; display: block;` inside an explicit-dimension container (`overflow: hidden`) for photography so images never stretch or distort.
  - Use `object-fit: contain;` with clean padding for **logos, UI screenshots, diagrams, and product cutouts** so nothing is clipped.
  - Use `object-position: center 20%;` (or `top`) for human portraits so heads are never sliced off.
- **Text legibility over photos:** Prefer placing text on a solid style-native surface **beside** the image (split layout) rather than on top of busy photography. If text must sit over a photo, place it inside an opaque style-native slab/panel or use a dark/light solid scrim that guarantees `>= 4.5:1` WCAG AA contrast.
- **Safe zone:** Images inside `.main-frame` respect the `y = 108px` to `804px` safe zone. Full-bleed edge/split images may touch canvas edges only when the chosen style explicitly uses edge-to-edge split panels (e.g., `Marine Marigold`, `Diagonal Cobalt`, `Bauhaus Geometry`, `Noir Ribbon`), while keeping all live text inside `.main-frame`.

---

## 4. Inline Chat Preview & Rendering Notes

- **Individual slide files (`slide_XX.html`):** Reference `./assets/<filename>` cleanly so files stay readable and fast to edit.
- **Playwright PNG / PPTX export (`render_slides.mjs`):** Automatically verifies that every `<img>` finished loading with `naturalWidth > 0` before screenshotting.
- **Inline chat preview (`deck_preview.html` / `build_chat_preview.mjs`):** Because `<iframe srcdoc="...">` has no file base URL, relative `./assets/...` paths will not load inside `srcdoc`. `build_chat_preview.mjs` automatically converts local `./assets/...` `<img>` `src` attributes into base64 `data:` URIs when packing the preview HTML. When writing `deck_preview.html` directly in Antigravity for a deck with local images, either run `build_chat_preview.mjs` or inline the image data URIs inside the preview copy.
