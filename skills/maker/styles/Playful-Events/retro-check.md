# Retro Check

## Overview

Generate groovy 1990s festival and event-planning decks inspired by indie music-fest posters and retro sticker zines: a warm butter-cream wavy checkerboard canvas (`#fff6d6` / `#fdebb0`), chunky black-outlined retro display typography (`Alfa Slab One`), bold alternating coral-red (`#ee3e38`), retro teal (`#36b5a0`), and marigold (`#f6c324`) ribbon banners and agenda pills, plus starburst and scalloped photo frames with layered yellow-and-black borders.

## Design Philosophy

- **Wavy retro checkerboard canvas:** Build the slide ground from a low-contrast, warm butter-cream wavy checkerboard (`#fff6d6` and `#fdebb0`) so it radiates 90s festival warmth while keeping `#1e1e1e` text razor-legible (`>= 13:1` contrast).
- **Outlined sticker-poster energy:** Give display headlines, notched ribbon banners, and corner retro stickers (cassette, crescent moon, daisy, lightning bolt, star glasses) crisp `2.5px–3px solid #1e1e1e` outlines so every block feels screen-printed and die-cut.
- **Alternating tri-color pill rhythm:** Alternate coral-red (`#ee3e38`), retro teal (`#36b5a0`), and marigold (`#f6c324`) across agenda bars, team nameplates, and stage cards for lively festival pacing without visual chaos.
- **Shaped layered-border photography:** Clip event photos into tilted starbursts, scalloped stamps, or arched frames backed by marigold (`#f6c324`) and solid `#1e1e1e` outlines.

## Visual Reference

Think of retro music festivals, 90s nostalgia parties, indie market pop-ups, cultural event-planner pitches, festival lineups, and colorful community event briefs.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #fff6d6;            /* warm butter-cream base of the wavy checkerboard (alt check: #fdebb0) */
--fg: #1e1e1e;            /* deep ink charcoal headlines, outlines & body copy (14.8:1 on #fff6d6) */
--accent: #ee3e38;        /* retro coral-red display letters, ribbons & agenda pills */
--accent2: #36b5a0;       /* retro teal display letters, ribbons & alternating pills */
--muted: #4a453b;         /* warm charcoal-brown secondary notes (8.4:1 on #fff6d6) */
--panel: #fffdf4;         /* crisp light cream info card fill */
--panel-strong: #f6c324;  /* marigold yellow ribbon banner & layered photo border (#1e1e1e text: 10.7:1) */
--line: #1e1e1e;          /* 2.5px–3px solid retro poster ink outline */
```

Forbidden:
- modern SaaS gradients, glassmorphism, or soft blurred shadows (`K3`)
- dark-mode neon synthwave clichés (`SD2`) — keep the 90s aesthetic sunny, daytime, and print-poster matte
- muted beige-and-serif `SD1` editorial drift
- reflexive `1px` grey divider lines (`SD3`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Outfit:wght@500;600;700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display title & section heading | Alfa Slab One | 400 (ALL CAPS, coral `#ee3e38` or teal `#36b5a0` fill with `2.5px #1e1e1e` outline) |
| Ribbon banner subtitle | Alfa Slab One | 400 (ALL CAPS, white or `#1e1e1e` on marigold/teal ribbon) |
| Body copy & descriptions | Outfit | 500 / 600 |
| Agenda pills & nameplates | Outfit | 700 (ALL CAPS) |

Suggested sizes:

```text
Cover Title:      86-108px (ALL CAPS, Alfa Slab One, line-height 0.96, crisp #1e1e1e outline)
Section Heading:  48-60px (ALL CAPS, Alfa Slab One)
Ribbon Subtitle:  28-34px (ALL CAPS, Alfa Slab One)
Body:             22-24px (Outfit 500/600, line-height 1.5)
Agenda Pill:      20-24px (ALL CAPS, Outfit 700)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Low-Contrast Wavy Checkerboard Ground:** Subtle inline SVG `<pattern>` of gently undulating butter-cream (`#fff6d6`) and pale yellow (`#fdebb0`) checks covering the full `1600x900` background.
- **Layered Notched Ribbon Banners:** Slightly angled marigold (`#f6c324`) ribbon backed by a `6px` offset coral-red (`#ee3e38`) or teal (`#36b5a0`) shadow strip, both outlined in `2.5px solid #1e1e1e`.
- **Alternating Red & Teal Agenda Pills:** 2-column × 4-row pill bars alternating `#ee3e38` and `#36b5a0` fills with `#1e1e1e` borders and crisp white/cream uppercase labels.
- **Die-Cut 90s Perimeter Stickers:** Flat black-outlined inline SVG accents (crescent moon, retro daisy, lightning bolt, cassette tape, 5-point twin stars) tucked cleanly along the outer margins.

## Layout Rules

- **Cover (`cover-retro-check`):** Stacked 2-line outlined `Alfa Slab One` display title (line 1 coral `#ee3e38`, line 2 teal `#36b5a0`) over a layered marigold-and-red notched ribbon subtitle, flanked by short corner metadata blurbs and die-cut perimeter stickers.
- **Interior rhythm:** Alternate between 2-column alternating red/teal pill agendas, asymmetric copy + starburst/scalloped photo splits, and 3-column festival-flow / committee showcases with colored nameplate pills.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Moderate:** Even when the user provides no images (unless they explicitly opt out), proactively source 2–3 retro concert, festival, or pop-up market photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Layered retro-shaped frames (event / venue / lineup photos):** Clip photos into a crisp arched, scalloped, or tilted rectangle (`border-radius: 18px`, `transform: rotate(-1.5deg)`) with a `3px solid #1e1e1e` border and a layered `8px 8px 0 #f6c324` + `11px 11px 0 #1e1e1e` double-stepped retro backing (zero blur). Use `object-fit: cover` (`object-position: center 20%` for portraits).
- **Color & surface treatment:** Warm, lively full-color event photography; never dull greyscale.
- **Logos & UI screenshots:** Place inside a `#fffdf4` card with `3px solid #1e1e1e`, `6px 6px 0 #36b5a0`, and `16px` padding (`object-fit: contain`).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD1` / `SD2`:** Stay bright, warm butter-cream with bold primary retro coral + teal + marigold — never muted cream-terracotta editorial or dark neon synthwave.
- **No `SD3` / `SD4`:** Separate agenda items via alternating solid pill bars, never thin horizontal lines or tracked ALL-CAPS mono eyebrows.
- **Checkerboard Contrast Guard:** Keep the wavy checkerboard strictly low-contrast (`#fff6d6` vs `#fdebb0`) so it never fights body copy legibility.
- **Contrast Floor:** Keep `#1e1e1e` text on `#fff6d6` / `#f6c324` (`>= 10:1`) and `#ffffff` text on `#ee3e38` / `#1f7a6b` (darken teal pill fills to `#1f7a6b` when holding white text so contrast stays `>= 4.8:1`!).

## Checklist

- [ ] Is the canvas a low-contrast warm butter-cream wavy checkerboard (`#fff6d6` / `#fdebb0`)?
- [ ] Are headlines set in ALL-CAPS `Alfa Slab One` with crisp `#1e1e1e` outlines, paired with `Outfit` body copy (`>= 22px`)?
- [ ] Do ribbons, pills, and photo frames use solid `#1e1e1e` borders and zero-blur layered color backings?
- [ ] Does white text on colored pills meet `>= 4.5:1` contrast (using `#1f7a6b` dark teal or `#1e1e1e` ink on lighter teal `#36b5a0`)?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
