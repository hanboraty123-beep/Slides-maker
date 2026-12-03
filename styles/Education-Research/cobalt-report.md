# Cobalt Report

## Overview

Generate bold, energetic student and editorial report decks built on a vibrant cobalt-blue canvas (`#1763d0`) with subtle deeper-blue organic backdrops (`#1254b5`), chunky white uppercase display typography (`Archivo Black`), crisp white dark-ink pill badges, and high-contrast ink-outlined (`#0f0f0f`) editorial vector illustrations in golden yellow (`#fcd232`), tangerine orange-red (`#f25c2a`), and white.

## Design Philosophy

- **Saturated cobalt editorial stage:** Anchor the entire deck in vivid matte cobalt blue (`#1763d0`) with soft flat deeper-cobalt (`#1254b5`) organic shapes so crisp white headlines and pop-yellow/tangerine ink-outlined illustrations leap off the screen.
- **Chunky poster display + clean pill tags:** Pair heavy ALL-CAPS `Archivo Black` white display headings with crisp `#ffffff` rounded pill tags (`#0f0f0f` ink) and clear `DM Sans` (`>= 22px`) white body copy.
- **Ink-outlined editorial illustration craft:** Style every diagram, clipboard, pencil, stair-trophy, and icon with crisp `3px solid #0f0f0f` black ink outlines, solid hard `#0f0f0f` shadows, and flat golden-yellow (`#fcd232`), tangerine (`#f25c2a`), and white fills.
- **High-impact split layouts:** Pair strong left/right typography blocks with oversized outlined vector clusters, or flank centered takeaways symmetrically with editorial props.

## Visual Reference

Think of high-school and university group research reports, business-meets-education case presentations, student competition pitches, and bold illustrated explainer decks.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #1763d0;            /* vibrant matte cobalt-blue canvas (subtle backdrop shape: #1254b5) */
--fg: #ffffff;            /* crisp white headlines & body text (5.8:1 on #1763d0) */
--accent: #fcd232;        /* golden yellow illustrations & callout cards (#0f0f0f ink: 13.8:1) */
--accent2: #f25c2a;       /* tangerine orange-red clipboards & highlights */
--muted: #dbe9ff;         /* soft ice-white secondary captions (4.9:1 on #1763d0) */
--panel: #ffffff;         /* crisp white pill badges & ink-outlined info cards (#0f0f0f ink: 19.1:1) */
--panel-strong: #fcd232;  /* golden yellow ink-outlined highlight card */
--line: #0f0f0f;          /* 3px solid black editorial ink outline */
```

Forbidden:
- gradients, blurred drop shadows, or glassmorphism (`K3`)
- thin grey SaaS cards (`K2`) or reflexive `1px` horizontal divider lines (`SD3`)
- white text on `#fcd232` golden yellow or `#f25c2a` tangerine (always use `#0f0f0f` ink on yellow and white cards!)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=DM+Sans:wght@500;600;700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display title & section heading | Archivo Black | 400 (ALL CAPS, `#ffffff`) |
| Presenter pill badge | DM Sans | 700 (`#0f0f0f` on `#ffffff` pill) |
| Body copy & structured notes | DM Sans | 500 / 600 (`#ffffff` on `#1763d0` or `#0f0f0f` on `#ffffff` cards) |
| Card headings | Archivo Black | 400 |

Suggested sizes:

```text
Cover Title:      98-118px (ALL CAPS, Archivo Black, line-height 0.94)
Section Heading:  50-62px (ALL CAPS, Archivo Black)
Pill Badge:       22-26px (DM Sans 700)
Body:             22-25px (DM Sans 500/600, line-height 1.5)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Ink-Outlined Editorial Illustrations:** Bold `#0f0f0f`-stroked inline SVG props (tangerine folder + checklist + magnifying glass, golden pencil over notebook sheets, white gear cog, golden trophy on black-shadowed stairs) with hard solid shadows.
- **Fine Yellow Corner Loops:** Delicate `2px` `#fcd232` continuous looping accent line tucked cleanly into top-left or bottom-right cobalt margins.
- **Crisp White Pill & Card Blocks:** Rounded white (`#ffffff`) or golden (`#fcd232`) containers with `3px solid #0f0f0f` borders and `6px 6px 0 #0f0f0f` hard offset shadows.

## Layout Rules

- **Cover (`cover-cobalt-report`):** Left-aligned crisp white presenter pill stacked above a heavy 2-line white `Archivo Black` ALL-CAPS title; top-center and right-side clusters of bold ink-outlined yellow/tangerine/white report illustrations.
- **Interior rhythm:** Alternate between visual-left / text-right splits, text-left / visual-right problem formulations, circular-avatar team member grids, and centered takeaways flanked by editorial icons.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Moderate:** Even when the user provides no images (unless they explicitly opt out), proactively source 2–3 project-context, field, or team photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Ink-outlined circular portraits & cards:** Frame team headshots in `border-radius: 50%` circles (`object-fit: cover; object-position: center 20%`) with a `3px solid #0f0f0f` border and `4px` `#ffffff` outer ring; frame rectangular photos in `border-radius: 16px` containers with `3px solid #0f0f0f` and `8px 8px 0 #fcd232` hard backing (zero blur).
- **Logos & UI screenshots:** Place inside a `#ffffff` card (`3px solid #0f0f0f`, `16px` padding, `object-fit: contain`).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD1` / `SD2`:** Vivid daytime matte cobalt blue with bold editorial ink illustrations — never dark console or warm cream serif.
- **No Soft Shadows:** All shadows must be crisp `0px`-blur `#0f0f0f` hard offsets.
- **Contrast Floor:** `#ffffff` on `#1763d0` (`5.8:1`) and `#0f0f0f` on `#ffffff` / `#fcd232` (`>= 13.8:1`).

## Checklist

- [ ] Is the canvas flat matte cobalt blue (`#1763d0`) with subtle darker-cobalt (`#1254b5`) organic shapes?
- [ ] Are headlines set in ALL-CAPS `Archivo Black` (`#ffffff`) paired with `DM Sans` body copy (`>= 22px`)?
- [ ] Do editorial illustrations use `3px solid #0f0f0f` ink outlines with golden yellow (`#fcd232`) and tangerine (`#f25c2a`) fills?
- [ ] Are all shadows hard zero-blur offsets?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
