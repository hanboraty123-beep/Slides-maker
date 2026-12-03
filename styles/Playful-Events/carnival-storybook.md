# Carnival Storybook

## Overview

Generate warm, joyful, flat-illustrated festival and community decks inspired by vintage fairground posters and picture-book editorial spreads: an open warm-cream paper canvas (`#f8ebd5`), deep slate-charcoal ink (`#363842`), flat vector carnival motifs (striped big-top tent, perforated admission tickets, balloons, cotton candy, bunting), and bouncy hand-cut display lettering paired with clean storybook body copy.

## Design Philosophy

- **Open picture-book breathing room:** Leave generous uninterrupted warm-cream canvas (`#f8ebd5`) around short, crisp text blocks so flat vector illustrations feel like an editorial children's book rather than a crowded flyer.
- **Flat matte primary fairground palette:** Use joyful, flat, zero-gradient carnival colors — coral-red (`#e85241`), goldenrod (`#f4be48`), sky blue (`#4b9fe1`), cotton-candy pink (`#f29cb8`), and warm kraft tan (`#b89668`) — never muted terracotta-and-serif `SD1` clichés.
- **Bouncy hand-cut display voice:** Pair chunky playful display typography (`DynaPuff` / `Fredoka`) with warm rounded sans body copy (`Nunito`) and crisp dark slate ink (`#363842`).
- **Alternating left/right editorial rhythm:** Alternate text-left / illustration-right and illustration-left / text-right spreads across consecutive slides so the deck feels paced like an illustrated storybook.

## Visual Reference

Think of community festivals, cultural carnivals, family-day programs, library/museum youth events, summer fairground schedules, and warm illustrated storytelling decks.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #f8ebd5;            /* warm cream storybook canvas */
--fg: #363842;            /* deep slate-charcoal headlines & body text (9.9:1 on #f8ebd5) */
--accent: #e85241;        /* fairground coral-red tent stripes & highlights */
--accent2: #4b9fe1;       /* carnival sky-blue balloons & secondary accents */
--muted: #5a5d69;         /* warm slate secondary captions (5.8:1 on #f8ebd5) */
--panel: #fff8ec;         /* lighter cream callout / ticket card fill */
--panel-strong: #f4be48;  /* goldenrod admission ticket & badge fill (#363842 text: 7.4:1) */
--line: #b89668;          /* warm kraft tan scallop curls & ticket perforations */
```

Supporting flat illustration accents:
- Cotton-candy pink `#f29cb8`
- Goldenrod `#f4be48`
- Sky blue `#4b9fe1`
- Coral red `#e85241`
- Kraft tan `#b89668`

Forbidden:
- high-contrast editorial serif + terracotta-only palettes (`SD1`) — always keep bouncy cartoon sans + multi-hue fairground colors
- heavy black outlines or comic drop shadows (keep illustrations flat, borderless, and soft-edged)
- paper-grain noise filters forced blindly over text, gradients, or glassmorphism (`K3`)
- reflexive `1px` grey divider lines or identical SaaS card grids (`SD3`, `K2`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=DynaPuff:wght@600;700&family=Nunito:wght@500;600;700;800&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display title & section heading | DynaPuff | 700 (Title Case, bouncy hand-cut rhythm) |
| Subtitle / storybook tagline | Nunito | 700 (Sentence case) |
| Body copy & callout text | Nunito | 600 / 700 |
| Ticket labels & tags | DynaPuff | 600 |

Suggested sizes:

```text
Cover Title:      92-116px (DynaPuff 700, line-height 0.96, gentle playful baseline)
Section Heading:  48-60px (DynaPuff 700, line-height 1.06)
Subtitle:         28-34px (Nunito 700)
Body:             22-24px (Nunito 600, line-height 1.55)
Ticket / Tag:     20-24px (DynaPuff 600)
Support Copy:     18-20px
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Flat Borderless Fairground Illustrations:** Clean inline SVG circus tent apex (alternating coral `#e85241` and cream `#fff8ec` stripes with sky-blue scallop valance), balloon triplets (coral, sky blue, goldenrod), and goldenrod admission tickets with dashed perforation lines (`#4b9fe1`).
- **Kraft-Tan Scallop Curls:** Soft, hand-drawn tan (`#b89668`) looping wave/scallop strokes tucked quietly into slide corners to frame the open canvas.
- **Notched Admission Ticket Callouts:** Rectangular goldenrod (`#f4be48`) or pale-cream (`#fff8ec`) cards with semicircular side notches and an inner dashed border for dates, schedules, or key facts.

## Layout Rules

- **Cover (`cover-carnival-storybook`):** Centered oversized `DynaPuff` title + clean `Nunito` subtitle in the upper-middle canvas, framed by flat carnival illustrations anchored cleanly along the bottom and outer edges.
- **Interior rhythm:** Alternate asymmetric 55/45 editorial splits (left text + right flat illustration, then left illustration + right text), notched admission-ticket highlight rows, and centered closing spreads.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Moderate:** Even when the user provides no images (unless they explicitly opt out), proactively source 2–3 festive outdoor fairground, community, or family-event photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Borderless storybook cutouts & soft-rounded frames:** Frame event photography inside `border-radius: 24px` rectangles with zero drop shadow and an optional `6px solid #fff8ec` soft paper mat (or notched ticket mask). Use `object-fit: cover` (`object-position: center 20%` for portraits).
- **Color & surface treatment:** Use bright, warm, daylight full-color photography that harmonizes with `#f8ebd5` cream; avoid harsh monochrome or dark moody filters.
- **Logos & UI screenshots:** Place on a clean `#fff8ec` rounded mat (`border-radius: 20px`, `16px` padding, `object-fit: contain`) without grey SaaS borders.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD1` ("Claude Look") drift:** Even though the ground is warm cream, NEVER pair it with serif display typography or terracotta-only accents — always use bouncy `DynaPuff` display + multi-color primary carnival hues (red, sky blue, goldenrod, pink).
- **No `SD3` / `SD4`:** Separate copy with clean storybook whitespace and alternating split composition — never hairline rules or ALL-CAPS monospace eyebrows.
- **No `K2` SaaS Card Kits:** Let body text sit directly on the open `#f8ebd5` canvas unless intentionally styled as a notched admission ticket.
- **Legibility First:** Never place text over detailed illustration fills; keep `#363842` ink on `#f8ebd5`, `#fff8ec`, or `#f4be48` (`>= 7:1` contrast).

## Checklist

- [ ] Is the canvas open warm cream (`#f8ebd5`) with generous breathing room and flat borderless fairground accents?
- [ ] Are headlines set in `DynaPuff` (`700`) paired with `Nunito` body copy (`>= 22px`) in `#363842` ink?
- [ ] Does the palette use multi-hue fairground primaries (coral `#e85241`, sky blue `#4b9fe1`, goldenrod `#f4be48`, pink `#f29cb8`) with zero gradients or drop shadows?
- [ ] Do interior slides alternate left/right text and visual composition cleanly?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
