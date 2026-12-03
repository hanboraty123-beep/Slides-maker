# Velvet Folio

## Overview

Generate high-fashion luxury art-director portfolios built on deep crimson velvet (`#8c0d0d`) and stark gallery white (`#ffffff`), defined by towering razor-thin high-contrast serif display (`Cormorant Garamond` light), a signature bottom-left 3-up square editorial thumbnail strip, minimalist bracketed metadata tags (`[Creative Process]`), spiral-notebook split spreads, and dramatic alternating black-and-white vs. rich still-life photography.

## Design Philosophy

- **Luxury crimson + gallery white restraint:** Alternate between sumptuous deep crimson (`#8c0d0d`) covers/panels and stark, museum-quiet gallery white (`#ffffff`) spreads so every photograph and thin serif letterform breathes with fashion-magazine authority.
- **Towering light-weight serif display:** Span full-width, razor-thin uppercase `Cormorant Garamond` (`300`, tight `-0.03em`) headlines (`PORTFOLIO`, `ABOUT ME`) across the top or bottom edge, contrasting dramatically against compact minimalist sans-serif body copy (`DM Sans`).
- **Editorial contact-strip & spiral splits:** Anchor the cover with 3 crisp `1:1` square editorial thumbnails aligned bottom-left, and join interior monochrome/crimson splits with a sleek white spiral-notebook binding edge or paperclipped crimson index cards.
- **Curated B&W + still-life photography:** Pair moody high-contrast black-and-white fashion/motion photography with rich, tactile color still-life shots (crimson, olive, silver) — zero stock-office smiles.

## Visual Reference

Think of fashion creative-director portfolios, luxury brand lookbooks, art-direction credentials, editorial photography monographs, and avant-garde studio reels.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #8c0d0d;            /* deep velvet crimson cover & feature canvas (alt gallery canvas: #ffffff) */
--fg: #ffffff;            /* crisp gallery-white display & copy on crimson (8.9:1 on #8c0d0d) */
--accent: #8c0d0d;        /* deep crimson serif headings & index cards on white (8.9:1 on #ffffff) */
--accent2: #111111;       /* stark gallery black body copy on white (18.9:1 on #ffffff) */
--muted: #e6c5c5;         /* soft rose-white secondary notes on crimson (6.2:1 on #8c0d0d) */
--panel: #ffffff;         /* stark gallery-white spread surface */
--panel-strong: #8c0d0d;  /* crimson paperclipped overlay card */
--line: #d9d9d9;          /* subtle spiral-binding metallic accent */
```

Forbidden:
- generic warm-cream terracotta (`SD1`) — keep white stark `#ffffff` and red deep rich wine-crimson `#8c0d0d`!
- rounded SaaS cards, soft blurred shadows, or gradients (`K2`, `K3`)
- reflexive `1px` grey divider lines between stacked items (`SD3`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Towering editorial serif display | Cormorant Garamond | 300 (ALL CAPS, razor-thin luxury proportion) |
| Italic editorial subtitle / caption | Cormorant Garamond | 300 Italic |
| Body copy & capability lists | DM Sans | 400 / 500 (`>= 22px`) |
| Bracketed tags (`[Creative Process]`) | DM Sans | 500 |

Suggested sizes:

```text
Cover Title:      196-230px (ALL CAPS, Cormorant Garamond 300, line-height 0.86, letter-spacing -0.03em)
Section Heading:  92-118px (ALL CAPS, Cormorant Garamond 300)
Italic Subtitle:  36-44px (Cormorant Garamond 300 Italic)
Body:             22-24px (DM Sans 400, line-height 1.52)
Capability List:  28-34px (ALL CAPS, Cormorant Garamond 400)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **3-Up Square Contact-Strip Thumbnails:** Three crisp `0px`-radius `1:1` square editorial photographs aligned horizontally along the bottom-left of the deep crimson cover.
- **Spiral-Notebook Split Seam:** Clean white/silver wire-coil binding loops bridging a 50/50 split between full-bleed monochrome photography and a deep crimson capability panel.
- **Paperclipped Crimson Index Card:** A crisp `#8c0d0d` rectangular title card clipped with a sleek silver paperclip centered over a moody full-bleed B&W background photo.

## Layout Rules

- **Cover (`cover-velvet-folio`):** Deep crimson (`#8c0d0d`) canvas with towering edge-to-edge light white serif `PORTFOLIO` across the upper half, 3 square editorial thumbnails anchored bottom-left, and italic subtitle bottom-right.
- **Interior rhythm:** Alternate between stark white About spreads (top-left copy + bottom oversized crimson serif + top-right tilted clipped portrait), 50/50 B&W photo + crimson spiral splits, full-bleed dark B&W process dividers with centered crimson card, and 2×3 red-white-photo checkerboard galleries.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default (full-bleed split photography may touch canvas edges).

## Image Treatment

- **Photo Density Tier — Heavy (Photo-Led):** Even when the user provides no images (unless they explicitly opt out), proactively source 4–6 fashion, still-life, or moody monochrome editorial photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Photo-Led Style:** When the user does not supply images, source high-quality, non-watermarked fashion, still-life, architectural, or moody monochrome editorial photography from the internet (saved locally in `./outputs/html/assets/`).
- **Sharp 0px-radius gallery crops:** Use `border-radius: 0`, zero drop shadow, `object-fit: cover` (`object-position: center 20%` for portraits). Alternate stark monochrome (`filter: grayscale(100%) contrast(1.15)`) with rich, moody full-color still-life shots.
- **Logos & UI screenshots:** Place inside `#ffffff` sharp-cornered gallery tiles (`16px` padding, `object-fit: contain`).
- **Offline / No-Photo Fallback:** Replace photo tiles with stark `#111111` / `#ffffff` / `#8c0d0d` checkerboard typographic plates and oversized `Cormorant Garamond` numerals.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD1` Cream-Terracotta Drift:** Deep velvet crimson (`#8c0d0d`) + stark `#ffffff` + razor-thin `300`-weight serif is high-fashion editorial, never warm beige-and-terracotta SaaS.
- **No `SD3` / `SD4`:** Separate copy with museum whitespace, never hairline grey dividers or monospace eyebrows.
- **Contrast Floor:** `#ffffff` on `#8c0d0d` (`8.9:1`), `#8c0d0d` on `#ffffff` (`8.9:1`), and `#111111` on `#ffffff` (`18.9:1`).

## Checklist

- [ ] Does the palette stay strictly deep crimson (`#8c0d0d`), stark gallery white (`#ffffff`), and black (`#111111`)?
- [ ] Are display headlines towering light-weight (`300`) ALL-CAPS `Cormorant Garamond` paired with `DM Sans` body copy (`>= 22px`)?
- [ ] Are photographs sharp `0px`-radius editorial shots (using real high-quality internet photos when user supplies none)?
- [ ] Does the cover feature the signature bottom-left 3-up square thumbnail strip?
- [ ] Do all live text blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
