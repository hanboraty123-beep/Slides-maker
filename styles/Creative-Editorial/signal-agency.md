# Signal Agency

## Overview

Generate high-impact creative agency pitch decks alternating between concrete off-white (`#f2f2f0`) and deep asphalt charcoal (`#181818`), driven by monumental condensed uppercase grotesque typography (`Anton`), electric signal-red (`#d8261e`) ink splatters and hand-drawn KPI circles, delicate handwritten script accents (`Caveat` / `Sacramento`), scalloped dark postage-stamp narrative frames, and bold studio photography.

## Design Philosophy

- **High-voltage agency contrast:** Rotate decisively across concrete off-white (`#f2f2f0`), deep asphalt charcoal (`#181818`), and bold signal-red (`#d8261e`) split panels so every pitch beat — credentials, philosophy, metrics, portfolio, team — lands with punch.
- **Monumental condensed type + script whisper:** Stack towering flush-left `Anton` uppercase headlines (`BRAND & CREATIVE SOLUTIONS`, `HOW WE THINK`) contrasted against one quiet handwritten script subhead (`Creative Agency`) and clean `DM Sans` (`>= 22px`) body copy.
- **Hand-drawn red marker emphasis:** Use expressive signal-red (`#d8261e`) hand-drawn marker ellipses and curved arrows to circle standout KPIs (`120+`, `12 YEARS`) or point toward portfolio mockups — never stiff corporate charts.
- **Saturated studio photography:** Frame team portraits and brand mockups inside crisp `0px`-radius 2×2 grids with vibrant editorial lighting that pops off the monochrome concrete/asphalt architecture.

## Visual Reference

Think of bold branding & advertising agency pitches, creative studio credentials, campaign proposals, design-agency portfolios, and high-energy client decks.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #f2f2f0;            /* light concrete off-white canvas (alt dark canvas: #181818) */
--fg: #181818;            /* deep asphalt black headlines & body copy (16.4:1 on #f2f2f0) */
--accent: #d8261e;        /* signal crimson-red splatters, marker circles & split halves (#ffffff text: 5.0:1) */
--accent2: #181818;       /* asphalt charcoal scalloped frames & dark KPI slides (#ffffff text: 17.8:1) */
--muted: #525252;         /* dark concrete secondary copy (7.1:1 on #f2f2f0) */
--panel: #181818;         /* dark asphalt stamp / sidebar fill */
--panel-strong: #d8261e;  /* signal-red portfolio half / emphasis block */
--line: #d8261e;          /* hand-drawn red marker stroke */
```

Forbidden:
- gradients, glassmorphism, or soft blurred shadows (`K3`)
- generic rounded SaaS cards (`K2`) or reflexive `1px` grey divider lines (`SD3`)
- purple/cyan tech-startup clichés (`SD2`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Anton&family=DM+Sans:wght@400;500;600;700&family=Sacramento&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Monumental display title & KPIs | Anton | 400 (ALL CAPS, `#181818`, `#d8261e`, or `#ffffff`) |
| Expressive script accent | Sacramento | 400 (Title Case, `#525252` or `#f2f2f0`) |
| Body copy & service rows | DM Sans | 400 / 500 (`>= 22px`) |
| Service & team labels | Anton | 400 (UPPERCASE) |

Suggested sizes:

```text
Cover Title:      132-154px (ALL CAPS, Anton, line-height 0.88)
Script Subtitle:  52-64px (Sacramento 400)
Section Heading:  64-82px (ALL CAPS, Anton)
Big KPI Figure:   96-120px (Anton, circled with red marker stroke)
Body:             22-24px (DM Sans 400/500, line-height 1.5)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Signal-Red Ink Splatters & Marker Circles:** Crisp flat `#d8261e` dry-brush/splatter perimeter marks and hand-drawn marker ellipses circling key metrics or words.
- **Scalloped Asphalt Postage-Stamp Frame:** Centered `#181818` dark card with crisp semicircular perforated side edges holding oversized red display headers.
- **Red/White & Charcoal/White Split Panels:** Bold 1/3 dark textured sidebars or 50/50 signal-red left halves pointing into crisp 2×2 portfolio grids.

## Layout Rules

- **Cover (`cover-signal-agency`):** Concrete off-white (`#f2f2f0`) ground with giant flush-left 3-line black `Anton` title + `Sacramento` script subhead below, bold red/high-contrast editorial hero photo or cutout on the right, and crisp red ink splatter accents in outer corners.
- **Interior rhythm:** Alternate between scalloped dark About cards, 2×2 principles splits, 1/3 dark-sidebar service lists, dark asphalt KPI slides with red marker circles, and 50/50 red-left / 2×2-mockup-right portfolio spreads.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Heavy (Photo-Led):** Even when the user provides no images (unless they explicitly opt out), proactively source 4–6 bold agency, studio object, or commercial campaign photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Photo-Led Style:** When the user does not supply images, source high-quality, non-watermarked bold studio object, agency, commercial mockup, or vibrant studio portrait photography from the internet (saved locally in `./outputs/html/assets/`).
- **Sharp 0px-radius agency frames:** Place portfolio mockups and team portraits inside sharp `border-radius: 0` grids with zero drop shadow (`object-fit: cover`; `object-position: center 20%` for portraits). Keep color bold, crisp, and saturated.
- **Logos & UI screenshots:** Display client logos cleanly on `#f2f2f0` or `#ffffff` (`object-fit: contain`, `16px` padding).
- **Offline / No-Photo Fallback:** Replace photo grids with high-contrast `#d8261e` / `#181818` typographic case-study slabs and marker-circled KPIs.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD1` / `SD2`:** Stark concrete off-white + asphalt black + signal red — never warm cream terracotta or dark console.
- **Zero Soft Blur:** All ink splatters, marker circles, and split panels are crisp flat vector graphics.
- **Contrast Floor:** `#181818` on `#f2f2f0` (`16.4:1`), `#ffffff` on `#181818` (`17.8:1`), and `#ffffff` large/bold on `#d8261e` (`5.0:1`).

## Checklist

- [ ] Does the deck use concrete off-white (`#f2f2f0`), asphalt charcoal (`#181818`), and signal red (`#d8261e`)?
- [ ] Are headlines monumental ALL-CAPS `Anton` paired with `Sacramento` script accents and `DM Sans` body copy (`>= 22px`)?
- [ ] Are photos crisp `0px`-radius high-impact studio/editorial shots (using real high-quality internet photos when user supplies none)?
- [ ] Are red ink splatters and marker circles kept flat and clear of live body text?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
