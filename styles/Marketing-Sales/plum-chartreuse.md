# Plum Chartreuse

## Overview

Generate clean, modern B2B & fintech sales-strategy decks built on a crisp faint graph-paper white canvas (`#ffffff` with `#ececf2` gridlines), deep plum-indigo (`#2e0249`) tight geometric display typography (`Plus Jakarta Sans` 800), soft lavender (`#c8b8ff`) and chartreuse-lime (`#d4e157`) flat analytics graphics & rounded corner arcs, warm cream (`#f5ebd6`) pill eyebrows, and rounded natural-light office photography.

## Design Philosophy

- **Modern B2B strategy freshness:** Escape cliché blue corporate decks by pairing crisp white graph paper (`#ffffff`) and authoritative deep plum (`#2e0249`) with fresh, flat soft lavender (`#c8b8ff`) and chartreuse-lime (`#d4e157`) — strictly flat matte fills, never purple-to-indigo SaaS gradients!
- **Editorial left stack + flat analytics right:** Anchor covers and strategy slides with a crisp left-aligned typographic stack (warm-cream pill tag, tight deep-plum display headline, concise subtitle, bordered pill CTA) balanced by bold flat lavender/chartreuse vector charts or rounded team photography.
- **Data-rich bento & photo strips:** Rotate cleanly across 3-photo horizontal strips, asymmetric photo-plus-chart bento grids, and central-portrait KPI review spreads (`80%`, `90%`, `95%`).
- **Razor-clean contrast:** Deep plum (`#2e0249`) on `#ffffff` delivers `15.9:1` contrast, while warm cream (`#f5ebd6`) pills hold crisp `#2e0249` text (`13.6:1`).

## Visual Reference

Think of B2B sales strategies, fintech & SaaS GTM plans, quarterly marketing reviews, customer-focus decks, and modern revenue-operations presentations.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #ffffff;            /* crisp white faint graph-paper canvas (grid lines: #ececf2 every 44px) */
--fg: #2e0249;            /* deep plum-indigo primary headlines & strong accents (15.9:1 on #ffffff) */
--accent: #c8b8ff;        /* soft flat lavender corner arcs & bar-chart segments */
--accent2: #d4e157;       /* chartreuse-lime accent dots, squiggles & chart highlights */
--muted: #3d3b4d;         /* dark charcoal-plum body copy & captions (10.5:1 on #ffffff) */
--panel: #f5ebd6;         /* warm cream eyebrow pill & highlight fill (#2e0249 ink: 13.6:1) */
--panel-strong: #2e0249;  /* deep plum icon circles & high-emphasis badges (#ffffff ink: 15.9:1) */
--line: #2e0249;          /* crisp 2px structural rule (used sparingly on cover separator) */
```

Forbidden:
- First-Order purple/indigo diagonal gradients (`from-indigo-500 to-purple-600`) or `bg-clip-text` — all lavender (`#c8b8ff`), plum (`#2e0249`), and chartreuse (`#d4e157`) fills must be 100% flat solid matte!
- glassmorphism (`K3`), blurred glow orbs (`C11`), or generic grey-bordered SaaS card kits (`K2`)
- reflexive `1px` horizontal divider lines between every stacked list item (`SD3`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display title & section heading | Plus Jakarta Sans | 800 (Title Case, tight `-0.03em`, `#2e0249`) |
| Warm-cream eyebrow pill | Plus Jakarta Sans | 700 (`#2e0249` on `#f5ebd6`) |
| Body copy & strategy points | Plus Jakarta Sans | 400 / 500 (`>= 22px`, `#3d3b4d`) |
| KPI numbers & chart labels | Plus Jakarta Sans | 800 (`#2e0249`) |

Suggested sizes:

```text
Cover Title:      86-102px (Plus Jakarta Sans 800, line-height 0.98)
Section Heading:  48-58px (Plus Jakarta Sans 800)
Pill Eyebrow:     20-24px (Plus Jakarta Sans 700, border-radius: 10px)
Body:             22-24px (Plus Jakarta Sans 400/500, line-height 1.5)
Big KPI Figure:   64-80px (Plus Jakarta Sans 800)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Flat Lavender Corner Arcs & Chartreuse Waves:** Thick `36px` soft-lavender (`#ece6ff` / `#c8b8ff`) rounded corner loops paired with tiny chartreuse-lime (`#d4e157`) double-wave squiggles and scattered solid dots.
- **Flat Vector Analytics Graphics:** Crisp flat lavender + chartreuse segmented bar charts, upward zigzag growth arrows, and deep-plum magnifying glasses or pie charts (zero gradients).
- **Warm-Cream Eyebrow Pills:** Soft `#f5ebd6` rounded tags (`padding: 8px 22px`, `border-radius: 10px`) anchoring company names or section labels above headlines.

## Layout Rules

- **Cover (`cover-plum-chartreuse`):** Faint square-grid white canvas with top-left & bottom-right pale lavender corner arcs; left-aligned editorial stack (warm-cream pill, 2-line deep-plum `Plus Jakarta Sans 800` title, subtitle, pill CTA + plum arrow circle) balanced by a large right-side flat lavender/chartreuse bar-chart + magnifying-glass graphic.
- **Interior rhythm:** Alternate between 3-photo horizontal office strips, asymmetric photo-plus-pie-chart bento grids, central-portrait KPI review spreads, and flat vector diagram splits.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Heavy (Photo-Led):** Even when the user provides no images (unless they explicitly opt out), proactively source 4–6 bright corporate, B2B strategy, or team-collaboration photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Photo-Led Style:** When the user does not supply images, source high-quality, non-watermarked bright natural-light corporate, B2B strategy, or team-collaboration photography from the internet (saved locally in `./outputs/html/assets/`).
- **Clean borderless rounded cards:** Frame photography in `border-radius: 16px` containers with zero border and zero soft drop shadow (`object-fit: cover`; `object-position: center 20%` for portraits), optionally overlapping a small flat `#d4e157` or `#c8b8ff` KPI badge on one corner.
- **Logos & UI screenshots:** Place inside `#ffffff` rounded cards (`border: 1.5px solid #ececf2`, `16px` padding, `object-fit: contain`).
- **Offline / No-Photo Fallback:** Replace photo strips with flat lavender/chartreuse vector charts, bar graphs, and deep-plum KPI callouts.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **Zero Purple Gradients (First-Order Guard):** Every `#2e0249` plum and `#c8b8ff` lavender fill is strictly flat solid matte — never linear or radial gradients!
- **Contrast Floor:** `#2e0249` on `#ffffff` (`15.9:1`), `#2e0249` on `#f5ebd6` (`13.6:1`), and `#3d3b4d` on `#ffffff` (`10.5:1`).

## Checklist

- [ ] Is the canvas crisp white (`#ffffff`) with a subtle `44px` square grid (`#ececf2`) and strictly flat lavender/chartreuse accents (zero gradients)?
- [ ] Are headlines set in deep plum (`#2e0249`) `Plus Jakarta Sans` (`800`) paired with `>= 22px` body copy?
- [ ] Are warm-cream (`#f5ebd6`) pills used cleanly for brand/section tags?
- [ ] Are photos bright natural-light office/team shots inside `border-radius: 16px` borderless frames (using real high-quality internet photos when user supplies none)?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
