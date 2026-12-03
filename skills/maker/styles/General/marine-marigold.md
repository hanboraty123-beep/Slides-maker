# Marine Marigold

## Overview

Generate stark, high-fashion editorial and creative-brief decks rooted in Swiss lookbooks and agency brand books: flat, full-bleed color-blocking in **deep marine navy (`#003b73`)** and **bold marigold amber (`#fdb813`)**, zero decorative ornaments, zero borders or shadows, heavy geometric grotesk typography (`Montserrat`), crisp multi-column text grids, and sharp edge-to-edge rectangular split-screen geometry.

## Design Philosophy

- **Pure two-tone color-blocking (zero ornaments):** Strip away every doodle, gradient, glow, rounded pill, drop shadow, and border. Let stark full-bleed marine navy (`#003b73`) and marigold amber (`#fdb813`) carry 100% of the visual authority.
- **Alternating surface polarity:** Anchor the deck on deep marine navy (`#003b73`) with bold marigold (`#fdb813`) headlines and crisp marigold color-blocked panels (`#fdb813` fill with `#111111` ink), or alternate full-bleed marigold slides with `#111111` black display type for dramatic pacing.
- **Monolithic grotesk type scale:** Open with a giant, tight-tracked centered Title Case cover (`Montserrat` 800/900) and switch to commanding ALL-CAPS heavy display headings on interior slides, paired with disciplined narrow multi-column editorial body copy (`Source Sans 3`).
- **Razor-sharp `0px` split geometry:** Every panel, visual split, and column edge uses `border-radius: 0px` and aligns strictly to an invisible Swiss grid.

## Visual Reference

Think of fashion-agency creative briefs, luxury streetwear lookbooks, Swiss exhibition catalogs, and high-contrast editorial brand direction decks in marine blue and marigold yellow.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #003b73;            /* deep marine navy canvas */
--fg: #fdb813;            /* bold marigold amber headlines & structural numbers (7.1:1 on #003b73) */
--body: #f5f7fa;          /* crisp off-white body text on marine navy (11.2:1 on #003b73) */
--accent: #fdb813;        /* marigold amber full-bleed split panels & highlight blocks */
--accent2: #111111;       /* solid ink-black text inside marigold panels (10.9:1 on #fdb813) */
--muted: #b8cde0;         /* cool pale-blue metadata on marine navy (6.9:1 on #003b73) */
--panel: #fdb813;         /* flat marigold color-block surface (0px radius, zero shadow, #111111 ink) */
--panel-strong: #002b54;  /* deeper marine panel for subtle dark-on-dark editorial structure */
--line: rgba(253, 184, 19, 0.28);
```

Contrast & surface-ownership rules:
- **Strict ink pairing:** On `#003b73` marine navy, set display headings in `#fdb813` marigold and body copy in `#f5f7fa` off-white (or `#fdb813` at >= 22px bold). On `#fdb813` marigold blocks, always use solid `#111111` ink (`10.9:1` contrast) — never white text on yellow.

Forbidden:
- decorative ornaments, doodles, gradients, glows (`C11`), drop shadows, or `border-radius > 0`
- reflexive `1px` horizontal divider lines (`SD3`) or SaaS card borders (`K2`)
- monospace eyebrows (`SD4`) or glassmorphism (`K3`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800;900&family=Source+Sans+3:wght@400;500;600;700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Cover title | Montserrat | 800 / 900 (Title Case, `-0.04em` tracking) |
| Interior section headings | Montserrat | 800 / 900 (ALL CAPS, `-0.03em` tracking) |
| Section index markers (`01.`, `(001)`) | Montserrat | 700 / 800 |
| Body copy & multi-column notes | Source Sans 3 | 400 / 600 |

Suggested sizes:

```text
Cover Title:      104-128px (Title Case, Montserrat 800, line-height 0.94, letter-spacing -0.04em)
Section Heading:  56-72px (ALL CAPS, Montserrat 800, line-height 0.98)
Subheading:       24-28px (Montserrat 700)
Body:             22-24px (Source Sans 3 400/500, line-height 1.48)
Index / Metric:   64-88px (Montserrat 900)
Support Copy:     18-20px
Label / Caption:  16-18px (uppercase tracking 0.04em)
Page Number:      14px
```

## Signature Visual Motifs (Pure Geometry)

- **Edge-to-Edge Marigold Split Block:** A sharp `0px`-radius `#fdb813` vertical color block anchored flush to the right or left canvas edge (`width: 34%–44%`), creating an instant lookbook split without any decorative clutter.
- **Monolithic Centered Cover:** Oversized two-line Title Case `Montserrat` headline in `#fdb813` centered on `#003b73` marine navy, balanced by crisp corner metadata anchors when provided.
- **Indexed Multi-Column Editorial Grid:** Clean `(001)` / `(002)` or `01.`–`06.` bold marigold/black markers sitting above tidy equal-width body columns with zero enclosing boxes or horizontal rules.

## Layout Rules

- **Cover (`cover-marine-marigold`):** Commanding centered or left-anchored giant Title Case headline in `#fdb813` over `#003b73` marine navy, with clean corner/bottom metadata and a sharp vertical marigold structural block.
- **Interior rhythm:** Alternate full-width dark marine editorial grids with sharp 50/50 or 60/40 marine-and-marigold vertical split slides.
- **Zero-box discipline:** Never wrap text in rounded cards or bordered boxes. Separate columns with strict alignment and generous negative space.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Moderate:** Even when the user provides no images (unless they explicitly opt out), proactively source 2–4 bold, non-watermarked editorial, fashion, or brand-direction photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Frame:** Razor-sharp `0px`-radius full-bleed split-screen panels (`width: 38%–50%`, full slide height) or flush Swiss-grid blocks (`object-fit: cover`), with strictly zero borders, zero drop shadows, zero rounded corners, and zero decorative overlays.
- **Editorial tone:** Pair high-contrast editorial color or crisp monochrome photography directly against flat `#003b73` marine navy or `#fdb813` marigold blocks; use `object-fit: contain` on a solid flat block only when displaying logos or UI screenshots.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD2` / `SD4`:** Not a dark developer console — zero monospace labels, zero terminal grids, zero neon cyan/green.
- **No `SD3` (Reflexive Hairline Dividers):** Never stamp `1px` rules between items or columns; color-block edges and whitespace do all structural work.
- **No `K2` / `K3` / `K4`:** Zero rounded cards, zero glassmorphism, zero left-border accent stripes.
- **Zero Ornaments:** Resist adding decorative circles, blobs, or glow orbs — purity of color-blocking and typography IS the style.

## Checklist

- [ ] Is the canvas flat deep marine navy `#003b73` paired with flat marigold amber `#fdb813`?
- [ ] Are all panels and split blocks strictly `border-radius: 0px` with zero shadows, gradients, or decorative doodles?
- [ ] Are headlines set in heavy `Montserrat` (`800`/`900`) and body copy in `Source Sans 3` (`>= 22px`)?
- [ ] Does every marigold surface use solid `#111111` black ink and every marine surface use `#fdb813` or `#f5f7fa`?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
