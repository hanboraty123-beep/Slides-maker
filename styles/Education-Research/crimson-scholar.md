# Crimson Scholar

## Overview

Generate refined, minimalist editorial research decks on a pure white canvas (`#ffffff`) anchored by rich vermilion-brick red (`#b8230a`), dramatic heavy-over-light geometric sans typography (`Plus Jakarta Sans` 800 + 300), solid crimson pill tags, numbered red circular connectors, and signature interlocking stepped L-shaped rounded photo masks.

## Design Philosophy

- **Editorial white + single vermilion-brick accent:** Let generous pure white (`#ffffff`) space carry the authority, using one unmistakable academic vermilion-brick red (`#b8230a`) for display headlines, institution pills, and key center highlight cards — never generic crimson-and-black templates or terracotta-cream `SD1` clichés.
- **Weight-paired display contrast:** Pair extra-bold (`800`) and light (`300`) weights of `Plus Jakarta Sans` in `#b8230a` (e.g., **Educational** / Research, **Research** Objectives) for instant modern editorial polish.
- **Stepped L-shaped rounded photo masks:** Frame key editorial photography inside clean custom stepped/interlocking rounded silhouettes (`border-radius: 28px`) or chamfered horizontal cards that elevate the slide above standard rectangles.
- **Structured 3-card focal highlight:** On objectives or comparison slides, pair two crisp red-outlined white cards flanking one solid `#b8230a` crimson center highlight card with `#ffffff` text.

## Visual Reference

Think of university department briefings, humanities & education research presentations, academic grant proposals, policy whitepaper decks, and clean scholarly symposiums.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #ffffff;            /* pure minimalist editorial white canvas */
--fg: #262626;            /* deep neutral charcoal body copy (15.1:1 on #ffffff) */
--accent: #b8230a;        /* vermilion-brick red titles, pills & center highlight card (6.3:1 on #ffffff) */
--accent2: #8e1906;       /* deeper crimson hover/structural emphasis */
--muted: #595959;         /* medium neutral grey captions (7.0:1 on #ffffff) */
--panel: #ffffff;         /* crisp white card with 2px solid #b8230a border */
--panel-strong: #b8230a;  /* solid crimson highlight card (#ffffff text: 6.3:1) */
--line: #b8230a;          /* crisp 2px crimson structural connectors */
```

Forbidden:
- warm cream parchment + high-contrast serif (`SD1`) — keep pure `#ffffff` white + modern geometric sans!
- blurred drop shadows, gradients, or glassmorphism (`K3`)
- reflexive `1px` grey divider lines between every stacked bullet (`SD3`) — reserve crimson connector lines only for explicit numbered sequences (`1 — 2 — 3`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display bold word / primary heading | Plus Jakarta Sans | 800 (`#b8230a`) |
| Display light companion word | Plus Jakarta Sans | 300 (`#b8230a`) |
| Pill tag & highlight card header | Plus Jakarta Sans | 600 / 700 (`#ffffff` on `#b8230a`) |
| Body copy & citations | Plus Jakarta Sans | 400 / 500 (`#262626`) |

Suggested sizes:

```text
Cover Title:      92-112px (Plus Jakarta Sans 800 + 300 stacked, line-height 0.98)
Section Heading:  50-62px (Plus Jakarta Sans 800 + 300 inline)
Pill Label:       20-24px (Plus Jakarta Sans 500/600)
Body:             22-24px (Plus Jakarta Sans 400/500, line-height 1.52)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Stepped L-Shaped Rounded Photo Silhouette:** Interlocking multi-rectangle SVG `<clipPath>` with smooth `28px` rounded corners framing cover or spotlight photography.
- **Solid & Outlined Crimson Pills:** Clean `border-radius: 999px` pill headers (`#b8230a` solid fill or `2px solid #b8230a` outline) for institution names or section markers (omit placeholder URLs when `chrome=none`).
- **Numbered Crimson Connector Nodes:** Solid `#b8230a` circles (`38px`) holding white numerals linked by a crisp `2px` `#b8230a` line for true ordered sequences (objectives, research questions, methodology steps).

## Layout Rules

- **Cover (`cover-crimson-scholar`):** Asymmetric 52/48 split — left column holds the solid crimson institution pill, heavy/light stacked crimson title, and concise summary; right column holds the large stepped L-shaped rounded photo mask + clean bottom-right presenter attribution.
- **Interior rhythm:** Alternate between upper-split heading + chamfered photo over 2-column text, 3-card objectives (outlined / solid crimson / outlined), left-photo + right stacked numbered questions, and vertical-photo literature reviews.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Moderate:** Even when the user provides no images (unless they explicitly opt out), proactively source 2–4 library, humanities, campus, or researcher photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Stepped L-shaped or rounded editorial masks:** Use a clean SVG `<clipPath>` stepped rounded silhouette on hero/cover photography, and crisp `border-radius: 20px` (or single-corner chamfer) frames with zero drop shadow on interior slides. Use `object-fit: cover` (`object-position: center 20%` for portraits).
- **Color & surface treatment:** Warm, natural editorial photography (libraries, classrooms, field research) in full color.
- **Logos & UI screenshots:** Place directly on `#ffffff` or inside a `2px solid #b8230a` rounded frame (`border-radius: 16px`, `16px` padding, `object-fit: contain`).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD1` Drift:** Pure `#ffffff` canvas + geometric `Plus Jakarta Sans` — never warm beige paper or serif display.
- **No `SD6` Decorative Numerals:** Use numbered crimson circles (`1`, `2`, `3`) only when items are genuine ordered objectives, questions, or steps.
- **Contrast Floor:** `#b8230a` on `#ffffff` is `6.3:1`, and `#262626` on `#ffffff` is `15.1:1` — always comfortably WCAG AA+.

## Checklist

- [ ] Is the canvas pure white (`#ffffff`) with vermilion-brick red (`#b8230a`) as the single bold editorial accent?
- [ ] Do titles pair `Plus Jakarta Sans` `800` and `300` weights cleanly?
- [ ] Are hero images framed in crisp stepped/rounded masks with zero soft shadows?
- [ ] Is body copy `>= 22px` in `#262626` charcoal with generous whitespace?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
