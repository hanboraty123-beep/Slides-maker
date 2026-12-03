# Grid Doodle

## Overview

Generate energetic, approachable notebook-style decks inspired by studio brainstorm whiteboards and hand-drawn classroom project zines: a crisp white graph-paper canvas (`#ffffff` with subtle `28px` `#e6e8ec` grid lines), organic perimeter color blobs (mint, cyan, orchid pink, tangerine, sunny yellow, lime, cornflower) paired with **offset darker outline strokes**, and solid `#111111` ink-bordered pill bars and taped sticky-note cards.

## Design Philosophy

- **Graph-paper workshop canvas:** Keep the center reading zone clean, bright white graph paper (`#ffffff`) while colorful organic blobs frame only the outer perimeter edges.
- **Misregistered offset-stroke motif:** Pair every flat pastel/vivid perimeter blob with a thin, slightly shifted darker outline stroke (`2px`–`3px`) so shapes feel hand-drawn and printed rather than sterile vector clip-art.
- **Tactile ink-bordered containers:** Use crisp `2.5px–3px` solid `#111111` black borders on numbered agenda pills, sticky-note cards (with warm orange corner tape strips), and circular photo frames with thin colored rings.
- **Chunky uppercase + friendly notebook voice:** Pair chunky rounded ALL-CAPS display headings (`Baloo 2`) with casual, highly readable notebook-style body copy (`Quicksand` + `Patrick Hand` for short subtitles/author tags).

## Visual Reference

Think of creative project kickoffs, design-thinking workshops, student showcase decks, brainstorm boards, and playful illustrated team presentations on graph paper with sticky notes and marker highlights.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #ffffff;            /* crisp graph-paper canvas (grid lines: #e6e8ec every 28px) */
--fg: #111111;            /* solid marker-black headlines, body text, and card borders (18.9:1 on #ffffff) */
--accent: #00b8ec;        /* bright cyan blob & highlight */
--accent2: #ff8c38;       /* tangerine orange tape & accent blob */
--muted: #454a52;         /* dark charcoal secondary notes (8.8:1 on #ffffff) */
--panel: #f7f9fc;         /* clean paper card fill */
--panel-strong: #ffd447;  /* sunny yellow highlight sticky-note / pill fill */
--line: #111111;          /* 2.5px–3px solid ink border on pills and sticky notes */
```

Supporting perimeter blob & sticky-note palette (use flat fills paired with darker matching offset strokes; keep `#111111` ink on all filled pills/notes for >= 8:1 contrast):
- Mint sage `#b5d9ac` (stroke `#3f6b47`)
- Bright cyan `#00b8ec` (stroke `#0b6699`)
- Orchid pink `#f7a6f5` (stroke `#b83ea8`)
- Tangerine `#ff8c38` (stroke `#c44d15`)
- Sunny yellow `#ffc700` (stroke `#b56c00`)
- Lime `#a7d86e` (stroke `#4b7a24`)
- Cornflower `#79a6f2` (stroke `#2d58a8`)
- Coral `#e66a65` (stroke `#9c2d29`)

Forbidden:
- gradients, blurred drop shadows, or glassmorphism (`K3`)
- dark-mode backgrounds or neon-on-black console aesthetics (`SD2`)
- thin grey SaaS card borders (`K2`) — borders must be intentional `2.5px–3px` solid `#111111` ink or omitted completely
- reflexive `1px` horizontal divider rules between stacked items (`SD3`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&family=Patrick+Hand&family=Quicksand:wght@500;600;700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display title & section heading | Baloo 2 | 800 (ALL CAPS) |
| Subtitle / presenter note / handwritten callout | Patrick Hand | 400 (Sentence case) |
| Body copy & sticky-note text | Quicksand | 500 / 700 |
| Pill labels & badge numbers | Baloo 2 | 700 |

Suggested sizes:

```text
Cover Title:      84-104px (ALL CAPS, Baloo 2 800, line-height 0.96)
Section Heading:  48-60px (ALL CAPS, Baloo 2 800)
Subtitle:         28-34px (Patrick Hand, sentence case)
Body:             22-24px (Quicksand 500/600, line-height 1.5)
Pill / Note Title:24-28px (Baloo 2 700, uppercase)
Support Copy:     18-20px
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Perimeter Offset-Stroked Blobs:** Rounded organic blobs bleeding off the slide corners/edges, each paired with a slightly shifted `2.5px` darker-hue outline stroke. Keep them outside the center reading zone.
- **Graph-Paper Notebook Background:** Subtle `28px × 28px` `#e6e8ec` square grid on a crisp `#ffffff` canvas.
- **Numbered Pill Bars & Taped Sticky Notes:** Solid `#111111` `2.5px` bordered pills (`border-radius: 14px`–`999px`) or sticky-note rectangles with small angled orange tape strips (`#ff8c38`) at top corners.
- **Circular Photo / Avatar Frames:** Clean circular crops with `3px` colored rings (cyan, orange, green) when showcasing team members or project photos.

## Layout Rules

- **Cover (`cover-doodle-notebook`):** Centered chunky ALL-CAPS headline and handwritten subtitle on open graph paper framed by multicolor offset-stroked perimeter blobs.
- **Interior rhythm:** Alternate between numbered pill agendas (left doodle icon + right stacked colored pills), taped sticky-note 2×3 or 3-column data grids, and clean open-grid synthesis slides.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Moderate:** Even when the user provides no images (unless they explicitly opt out), proactively source 2–3 bright, non-watermarked workshop, team, or project photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Taped notebook frames (rectangular photos / screenshots):** Place inside a `#ffffff` matted frame with `2.5px solid #111111` ink border, `8px–10px` white inner padding, and an angled tangerine `#ff8c38` corner tape strip (zero blurred shadow).
- **Circular avatar / spotlight frames:** Use `border-radius: 50%` (`object-fit: cover; object-position: center 20%`) with a crisp `3px` solid colored ring (`#00b8ec`, `#ff8c38`, or `#a7d86e`) for team portraits or project highlights. Keep full-color, bright photography.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD1` / `SD2`:** Never drift into warm-cream terracotta editorial or dark console layouts.
- **No `SD3` (Reflexive Hairline Dividers):** Separate notes via bounded sticky-note/pill shapes or generous graph-paper whitespace — never stamp `1px` grey divider lines.
- **No `SD4` (Template Chrome):** Never use tracked-out ALL-CAPS monospace eyebrows or internal layout IDs.
- **Legibility First:** Never let perimeter blobs invade primary text or lower contrast below WCAG AA `4.5:1`.

## Checklist

- [ ] Is the canvas crisp white (`#ffffff`) with a subtle `28px` graph-paper grid?
- [ ] Do perimeter color blobs include offset darker outline strokes and stay clear of live text?
- [ ] Are headlines set in ALL-CAPS `Baloo 2` (`800`) paired with `Quicksand` body copy (`>= 22px`) and `Patrick Hand` subtitles?
- [ ] Are cards/pills outlined with crisp `2.5px–3px` solid `#111111` ink borders and zero blurred drop shadows?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
