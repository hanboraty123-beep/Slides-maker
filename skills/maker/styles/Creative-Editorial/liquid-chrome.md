# Liquid Chrome

## Overview

Generate sleek, avant-garde monochrome studio briefs built on a deep void-black canvas (`#050505`), monumental tight-tracked off-white (`#f4f4f4`) geometric grotesk display (`Syne` / `Space Grotesk`), sculptural metallic liquid-chrome/silver accents (`#c8cacd`), dark gunmetal rounded cards (`#181a1c` with subtle `#383b3f` edges), and moody high-contrast monochrome macro product photography.

## Design Philosophy

- **Industrial-luxury monochrome discipline:** Restrict the entire palette to void black (`#050505`), crisp off-white (`#f4f4f4`), metallic silver (`#c8cacd`), and gunmetal charcoal (`#181a1c`) — zero loud colors, zero purple/cyan SaaS gradients.
- **Monumental grotesk typography:** Stack massive, ultra-tight uppercase `Space Grotesk` (`700`) headlines flush-left (`CREATIVE` / `BRIEF`, `01. PROJECT OVERVIEW`) so typography acts as architecture against the sculptural silver forms.
- **Moody monochrome product photography:** Frame macro product, hardware, or editorial studio photography inside clean `border-radius: 20px` dark gunmetal cards (`1px solid #383b3f`) or full-width horizontal panoramic strips with high-contrast monochrome grading.
- **Clean numbered brief architecture:** Use purposeful sequential numbers (`01.`–`06.`) for true brief chapters (Overview, Audience, Channels, Visual Style) inside a sleek 2×3 dark card grid.

## Visual Reference

Think of industrial-design briefs, luxury audio/hardware product launches, futuristic fashion/architecture studios, monochrome agency proposals, and dark-mode brand direction decks.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #050505;            /* deep void-black studio canvas */
--fg: #f4f4f4;            /* crisp off-white headlines & body text (19.1:1 on #050505) */
--accent: #c8cacd;        /* liquid chrome / brushed silver highlight */
--accent2: #8c9096;       /* gunmetal mid-silver secondary accent */
--muted: #a6aab0;         /* cool silver-grey captions (8.5:1 on #050505) */
--panel: #141618;         /* dark gunmetal rounded card fill */
--panel-strong: #232629;  /* elevated charcoal highlight card */
--line: #3a3d42;          /* crisp 1px gunmetal card edge */
```

Forbidden:
- purple/blue/cyan neon SaaS gradients or blurred bokeh orbs (`C11`)
- heavy `backdrop-filter: blur(...)` glassmorphism over messy backgrounds (`K3`) — use clean opaque `#141618` gunmetal cards with crisp `1px solid #3a3d42` borders
- fake UI navbars (`Home | Content | Contact`) when `chrome=none` — keep slides clean and distraction-free
- `SD2` acid-green terminal styling

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display title & section heading | Space Grotesk | 700 (ALL CAPS, tight tracking `-0.04em`, `#f4f4f4`) |
| Subtitle / chapter lead | DM Sans | 500 (`#a6aab0`) |
| Body copy & brief details | DM Sans | 400 / 500 (`>= 22px`, `#e2e4e8`) |
| Chapter index (`01.`–`06.`) | Space Grotesk | 700 (`#c8cacd`) |

Suggested sizes:

```text
Cover Title:      132-156px (ALL CAPS, Space Grotesk 700, line-height 0.88, letter-spacing -0.04em)
Section Heading:  52-64px (ALL CAPS, Space Grotesk 700)
Subtitle:         26-30px (DM Sans 500)
Body:             22-24px (DM Sans 400, line-height 1.52)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Sculptural Chrome Ribbon / Metallic Backdrop:** High-contrast grayscale metallic photography (or crisp layered silver-to-obsidian metallic SVG curves) weaving behind the right side of the cover headline.
- **Gunmetal Rounded Cards:** Opaque `#141618` cards (`border: 1px solid #3a3d42`, `border-radius: 20px`) for structured 2×3 chapter overviews and product callouts.
- **Panoramic Monochrome Strip:** Edge-to-edge horizontal macro product strip bisecting channel or moodboard slides.

## Layout Rules

- **Cover (`cover-liquid-chrome`):** Flush-left monumental 2-line off-white `Space Grotesk` title + concise subtitle and bottom-left presenter attribution; sculptural metallic chrome visual occupying the right half of the `#050505` void.
- **Interior rhythm:** Alternate between 2×3 gunmetal overview grids, 50/50 editorial + rounded monochrome product splits, full-width horizontal panoramic strips, and 2-up macro visual-style showcases.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Heavy (Photo-Led):** Even when the user provides no images (unless they explicitly opt out), proactively source 4–6 dark-studio industrial, chrome, or sculptural product photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Photo-Led Style:** When the user does not supply images, source high-quality, non-watermarked dark-studio product, architecture, or sculptural chrome/industrial photography from the internet (saved locally in `./outputs/html/assets/`).
- **Rounded gunmetal macro frames:** Frame photography in `border-radius: 20px` containers with `1px solid #3a3d42` (zero soft glow shadow), applying crisp high-contrast monochrome (`filter: grayscale(100%) contrast(1.15) brightness(0.95)`) unless true color is required for a brand mark or UI screenshot. Use `object-fit: cover` (`object-position: center 20%` for portraits).
- **Logos & UI screenshots:** Place inside `#141618` (light logos) or `#f4f4f4` (dark logos) rounded frames with `object-fit: contain` and `16px` padding.
- **Offline / No-Photo Fallback:** Replace photo cards with crisp metallic silver-stroked geometric diagrams or high-contrast typographic stat blocks.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD2` / `C11`:** Pure metallic monochrome (`#050505` / `#f4f4f4` / `#c8cacd`) — zero neon accents, zero blurry glow orbs, zero monospace eyebrows.
- **No Fake Navbars:** Omit fake `Home | Content | Contact` buttons when `chrome=none`.
- **Contrast Floor:** `#f4f4f4` on `#050505` (`19.1:1`) and `#e2e4e8` on `#141618` (`14.4:1`).

## Checklist

- [ ] Is the canvas void black (`#050505`) with strictly monochrome off-white (`#f4f4f4`) and metallic silver (`#c8cacd`) tones?
- [ ] Are headlines set in tight-tracked ALL-CAPS `Space Grotesk` (`700`) paired with `DM Sans` body copy (`>= 22px`)?
- [ ] Are photos graded crisp monochrome inside `border-radius: 20px` gunmetal frames (using real high-quality internet photos when user supplies none)?
- [ ] Are fake UI navbars and blurry glow orbs completely absent?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
