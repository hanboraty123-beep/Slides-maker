# Comic Trivia

## Overview

Generate bold, punchy pop-comic quiz and interactive event decks inspired by Saturday-morning game shows and printed comic stickers: a saturated periwinkle-indigo canvas (`#6068e8`), organic sunshine-yellow (`#f9d448`) corner blobs with thin black contour squiggles, coral-red (`#f04e42`) hard-shadowed display headings, and oversized crisp white speech-bubble / rounded-rectangle cards framed by thick `4px solid #1a1a1a` ink borders and hard offset black shadows.

## Design Philosophy

- **Comic sticker card hierarchy:** Every question, rule set, or key point lives inside a crisp `#ffffff` comic panel or speech bubble (`4px solid #1a1a1a`, `10px 10px 0 #1a1a1a` hard offset shadow) that pops unmistakably off the saturated periwinkle ground.
- **Saturated tri-color comic pop:** Anchor the entire deck in three intentional flat inks — periwinkle (`#6068e8`), sunshine yellow (`#f9d448`), and coral-red (`#f04e42`) — plus soft lavender (`#9ca3f5`) background silhouettes and heavy `#1a1a1a` comic ink.
- **Action sticker callout pills:** Tuck punchy uppercase pills (`LET'S PLAY!`, `30 SECONDS!`, `+1 POINT!`) cleanly onto card corners in yellow (`#f9d448`), coral (`#f04e42`), or periwinkle (`#6068e8`) with `#1a1a1a` borders.
- **Zero-blur comic punch:** Every shadow is a solid, zero-blur offset block (`#1a1a1a`) — never soft SaaS drop shadows or gradients.

## Visual Reference

Think of pub trivia nights, live audience quiz shows, team icebreaker games, interactive workshop challenges, school/club competitions, and playful Q&A event decks.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #6068e8;            /* saturated periwinkle-indigo comic canvas */
--fg: #1a1a1a;            /* heavy comic black ink for card text, outlines & hard shadows (17.4:1 on #ffffff) */
--accent: #f04e42;        /* coral-tomato red display headings & alert pills */
--accent2: #f9d448;       /* sunshine yellow corner blobs & timer/CTA sticker pills */
--muted: #3d4052;         /* dark slate secondary notes inside white cards (9.6:1 on #ffffff) */
--panel: #ffffff;         /* crisp white comic card & speech-bubble fill */
--panel-strong: #f9d448;  /* yellow wavy sticker badge fill (#1a1a1a text: 12.6:1) */
--line: #1a1a1a;          /* 4px solid comic black outline */
```

Supporting background accents:
- Soft lavender floral silhouettes `#9ca3f5`
- Deep indigo wave strokes `#3b40a8`

Forbidden:
- purple-to-indigo SaaS gradients (`from-indigo-500 to-purple-600`) — `#6068e8` must remain 100% flat solid matte ink!
- soft blurred drop shadows or glassmorphism (`K3`)
- generic unbordered cards or thin `1px` grey SaaS boxes (`K2`)
- reflexive `1px` horizontal divider rules between stacked items (`SD3`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Oswald:wght@700&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display title & round heading | Fredoka | 700 (coral `#f04e42` or white fill + `3px` `#1a1a1a` text-stroke + `5px 5px 0 #1a1a1a` shadow) |
| Action badge / timer pill | Oswald | 700 (ALL CAPS, tight tracking) |
| Card body copy & questions | Plus Jakarta Sans | 600 / 700 |
| Card subheadings | Fredoka | 700 |

Suggested sizes:

```text
Cover Title:      96-116px (Fredoka 700, line-height 0.94, comic stroke + hard shadow)
Section Heading:  52-64px (Fredoka 700, coral #f04e42 with crisp #1a1a1a shadow)
Action Pill:      24-30px (ALL CAPS, Oswald 700)
Question / Lead:  32-40px (Plus Jakarta Sans 700, centered inside white comic card)
Body / Rules:     22-26px (Plus Jakarta Sans 600, line-height 1.5)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Oversized Comic Speech Bubble:** Crisp white rounded speech bubble with a pointed tail at bottom-left, `5px solid #1a1a1a` outline, and `10px 10px 0 #1a1a1a` hard black shadow (signature cover container).
- **Yellow Corner Blobs & Contour Squiggles:** Organic sunshine-yellow (`#f9d448`) blobs anchored strictly in the outer corners, paired with parallel wavy indigo strokes (`#3b40a8`) and 4-point coral/purple sparkle stars.
- **Overlapping Corner Sticker Pills:** Wavy yellow (`#f9d448`) or solid coral (`#f04e42`) / periwinkle (`#6068e8`) pill badges (`border: 3px solid #1a1a1a`, `4px 4px 0 #1a1a1a`) anchored cleanly to the bottom-right corner of white content cards.

## Layout Rules

- **Cover (`cover-comic-trivia`):** Giant centered white comic speech bubble holding the stacked `Fredoka` coral-red shadowed title, overlapped at bottom-right by a wavy yellow `Oswald` CTA sticker pill.
- **Interior rhythm:** Alternate between full-width white shadowed rule cards (with bottom-right coral pill), Round/Question spotlight cards (top-left coral `Round N` heading + centered white card + yellow timer pill), Answer reveal cards (with periwinkle `+1 POINT!` pill), and 2-column comic comparison panels.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Moderate:** Even when the user provides no images (unless they explicitly opt out), proactively source 2–3 lively trivia night, team, or host photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Comic panel photo frames:** Place photographs inside crisp `border-radius: 20px` containers with `4px solid #1a1a1a` ink border, `8px 8px 0 #1a1a1a` hard offset shadow, and an optional `8px` `#ffffff` inner mat. Use `object-fit: cover` (`object-position: center 20%` for portraits).
- **Color & surface treatment:** Keep photography bright, saturated, and full-color so it stands up to the `#6068e8` and `#f9d448` palette.
- **Logos & UI screenshots:** Place inside a `#ffffff` comic panel (`4px solid #1a1a1a`, `16px` padding, `object-fit: contain`) so dark and light marks remain crisp.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No First-Order Purple Gradients:** `#6068e8` is strictly a flat matte comic ink — NEVER add purple/blue linear gradients or `bg-clip-text`.
- **No `SD3` / `SD4`:** Separate items inside cards with generous spacing or bullet markers — never thin grey hairline dividers or monospace eyebrows.
- **No Soft SaaS Shadows:** Every card, badge, and headline shadow must be solid `0px`-blur `#1a1a1a`.
- **Contrast Floor:** Keep live body copy `#1a1a1a` on `#ffffff` or `#f9d448`, and `#ffffff` on `#f04e42` or `#6068e8` (`>= 4.5:1`).

## Checklist

- [ ] Is the canvas flat matte periwinkle (`#6068e8`) with zero gradients or blurred glow orbs?
- [ ] Do white comic cards and speech bubbles use thick `4px solid #1a1a1a` outlines and zero-blur offset black shadows?
- [ ] Are headlines set in `Fredoka` (`700`) with comic black outlines/shadows, paired with `Oswald` pills and `Plus Jakarta Sans` body copy (`>= 22px`)?
- [ ] Do yellow corner blobs and sparkle stars stay outside `.main-frame` text?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
