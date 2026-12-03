# Lime Zine

## Overview

Generate punchy, graphic neo-brutalist editorial design decks built on stark jet black (`#080808`) and pure crisp white (`#ffffff`) split canvases, electric pastel-lime (`#c8f560`) tilted black-bordered highlight stickers, bold geometric ALL-CAPS display typography (`Space Grotesk` / `Syne`), hard-shadowed Memphis zig-zags & squiggles, and flat duotone black-white-lime editorial vector illustrations.

## Design Philosophy

- **50/50 white-and-black editorial split:** Open with a razor-sharp vertical split — crisp `#ffffff` typographic stage on the left, full-bleed `#080808` vector illustration stage on the right — then shift into high-contrast dark-mode interior slides punctuated by lime-green (`#c8f560`) structural anchors.
- **Tilted lime highlight stickers:** Give key headline words or callout labels physical zine punch by placing them inside slightly rotated (`-2deg` to `2deg`) `#c8f560` rectangles with crisp `3px solid #080808` borders and `#080808` ink (`15.8:1` contrast).
- **Duotone vector craft (Vector-First):** Unlike photo-led editorial decks, this style celebrates bold 2D flat editorial illustration — clean black linework, crisp white fills, and electric lime (`#c8f560`) accents — alongside hard-shadowed zig-zag bolts and wavy ribbon accents.
- **Zero soft blur:** Every border, shadow, and sticker is `0px`-blur crisp print ink.

## Visual Reference

Think of editorial design manifestos, studio methodology decks, design-system talks, creative agency workshops, and bold zine-inspired presentations.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #080808;            /* stark jet-black interior canvas (cover uses 50/50 #ffffff | #080808 split) */
--fg: #ffffff;            /* crisp white text on dark slides (19.9:1 on #080808) */
--accent: #c8f560;        /* electric pastel lime stickers, charts & vector fills (#080808 ink: 15.8:1) */
--accent2: #ffffff;       /* pure white high-contrast secondary surface */
--muted: #cfd4c8;         /* cool pale-grey secondary copy on black (13.2:1 on #080808) */
--panel: #ffffff;         /* crisp white tilted sticker card on dark slides (#080808 ink: 19.9:1) */
--panel-strong: #c8f560;  /* lime-green pill / highlight sticker fill */
--line: #080808;          /* 3px solid black ink border */
```

Forbidden:
- gradients, blurred drop shadows, or glassmorphism (`K3`)
- hacker/terminal monospace eyebrows (`SD2`, `SD4`) — keep typography modern editorial geometric sans, never green-on-black code console!
- white text on `#c8f560` lime (always use `#080808` jet black on lime!)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display title & section heading | Space Grotesk | 700 (ALL CAPS, tight tracking `-0.02em`) |
| Tilted sticker highlight text | Space Grotesk | 700 (ALL CAPS, `#080808` on `#c8f560`) |
| Body copy & agenda items | DM Sans | 500 / 600 (`>= 22px`) |
| Chart labels & numbers | Space Grotesk | 700 |

Suggested sizes:

```text
Cover Title:      86-108px (ALL CAPS, Space Grotesk 700, line-height 0.96)
Section Heading:  52-64px (ALL CAPS, Space Grotesk 700)
Sticker Tag:      22-28px (ALL CAPS, Space Grotesk 700)
Body:             22-24px (DM Sans 500, line-height 1.5)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Tilted Lime Sticker Blocks:** Rectangular `#c8f560` highlight cards (`border: 3px solid #080808`, `transform: rotate(-2deg)`) framing key display words or agenda rows.
- **Hard-Shadowed Zig-Zags & Ribbons:** Thick lime (`#c8f560`) zig-zag lightning bolts and wavy tubes outlined in `3px solid #080808` with solid `5px 5px 0 #080808` shadows tucked along outer margins.
- **Duotone Flat Editorial Vectors:** Crisp black-outlined white-and-lime modular layout illustrations, geometric charts, and collaborative studio graphics.

## Layout Rules

- **Cover (`cover-lime-zine`):** 50/50 vertical split — crisp `#ffffff` left side with stacked `Space Grotesk` title (key word inside a tilted `#c8f560` sticker) + concise point-of-view copy; `#080808` right side with bold white-and-lime editorial illustration.
- **Interior rhythm:** Alternate between white 2-column lime-pill agendas, dark-mode text-plus-illustration splits, numbered `01`/`02`/`03` tilted white sticker timelines, and bold lime bar-chart data slides.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Even when the user provides no images (unless they explicitly opt out), proactively source 1–2 high-contrast monochrome editorial photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Light Photo Accent (Auto-Sourced When None Provided):** Include 1–2 curated, non-watermarked real-world photos (saved locally in `./outputs/html/assets/`) even when the user provides none, converting editorial photos to crisp high-contrast monochrome (`filter: grayscale(100%) contrast(1.18)`) inside a `border-radius: 0`, `3px solid #080808` frame with a `8px 8px 0 #c8f560` hard lime offset shadow (zero blur). Use `object-fit: cover` (`object-position: center 20%` for portraits).
- **Logos & UI screenshots:** Place inside a `#ffffff` card (`3px solid #080808`, `16px` padding, `object-fit: contain`).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD2` Console Drift:** Never use monospace fonts, terminal prompts, or glowing neon lime blurs — keep every lime accent flat, matte, and ink-bordered like printed screenprint stickers.
- **No `SD3` / `SD4`:** Separate agenda items via solid lime pill bars, never thin grey divider lines or tracked ALL-CAPS eyebrows.
- **Contrast Floor:** `#080808` on `#c8f560` (`15.8:1`) and `#ffffff` on `#080808` (`19.9:1`).

## Checklist

- [ ] Does the deck use stark `#ffffff`, `#080808`, and flat electric pastel lime (`#c8f560`) with zero gradients or blurs?
- [ ] Are headlines set in ALL-CAPS `Space Grotesk` (`700`) with tilted black-bordered lime sticker accents?
- [ ] Is body copy `>= 22px` in `DM Sans` with `#080808` ink on lime/white and `#ffffff` on black?
- [ ] Are zig-zags and vector shapes crisp ink-outlined flat graphics?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
