# Marquee Game Night

## Overview

Generate high-contrast, theatrical game-show and event-night decks inspired by vintage Vegas marquee signs and late-night trivia stages: a deep obsidian stage canvas (`#0d0d10`) with subtle curved vinyl groove lines, scarlet-red (`#d91628`) bulb-studded marquee arrow frames at the outer edges, gold-rimmed beveled ribbon plaques (`#e8b339`), and crisp white-stroked blocky display headlines paired with slanted brush accents.

## Design Philosophy

- **Theatrical marquee stage, never dark SaaS console:** The dark ground comes from a lit entertainment stage with crimson velvet and warm metallic gold signage — never acid-green terminal UI or blurred neon orbs (`SD2`, `C11`).
- **Beveled gold-trimmed plaques:** Group rounds, rules, quiz options, and highlights inside sharp hexagonal/beveled crimson (`#b81222`) or charcoal (`#1a1a20`) plaques rimmed with crisp `3px` metallic gold (`#e8b339`) borders and evenly spaced bulb dots.
- **Edge-anchored stage props:** Keep marquee arrow frames and geometric die/chip motifs anchored to the outer left/right/bottom-right margins so the central `1600x900` stage stays open, legible, and high-impact.
- **High-energy headline contrast:** Pair bold condensed ALL-CAPS display (`Archivo Black` / `Bungee`) with a playful slanted brush subtitle (`Pacifico`) and clean high-contrast sans body copy (`Outfit`).

## Visual Reference

Think of trivia nights, casino/game-night socials, live game-show broadcasts, interactive audience quizzes, award-night countdowns, and themed party decks with illuminated marquee signage.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #0d0d10;            /* deep obsidian stage canvas with subtle 1px curved groove lines (#191920) */
--fg: #ffffff;            /* crisp marquee white body & primary text (19.4:1 on #0d0d10) */
--accent: #d91628;        /* marquee scarlet red signage & primary plaques */
--accent2: #e8b339;       /* warm metallic gold bevel trim, pips & callouts (10.7:1 on #0d0d10) */
--muted: #c9ccd4;         /* light silver-grey secondary copy (12.6:1 on #0d0d10) */
--panel: #191920;         /* matte charcoal card/plaque fill */
--panel-strong: #b81222;  /* deep crimson beveled ribbon fill (#ffffff text: 6.4:1) */
--line: #e8b339;          /* crisp 2.5px–3px metallic gold plaque border */
```

Forbidden:
- blurry neon glow orbs or radial bokeh blobs (`C11`) — bulbs must be crisp solid circular dots (`#fff8e6` / `#ffffff`)
- acid-green/cyan developer console styling or monospace eyebrows (`SD2`, `SD4`)
- glassmorphism (`backdrop-filter: blur(...)`) or generic rounded grey SaaS cards (`K2`, `K3`)
- reflexive `1px` horizontal divider rules between stacked items (`SD3`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Outfit:wght@400;600;700;800&family=Pacifico&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display title & round heading | Archivo Black | 400 (ALL CAPS, optional crisp white/gold outer stroke) |
| Playful ribbon subtitle / accent word | Pacifico | 400 (Sentence case, slight `-3deg` tilt) |
| Body copy, questions & plaque labels | Outfit | 600 / 700 |
| Badges & option tags (`A`, `B`, `C`, `D`) | Archivo Black | 400 |

Suggested sizes:

```text
Cover Title:      88-112px (ALL CAPS, Archivo Black, line-height 0.94)
Ribbon Accent:    44-56px (Pacifico, inside beveled crimson/gold plaque)
Section Heading:  50-62px (ALL CAPS, Archivo Black)
Question / Lead:  30-36px (Outfit 700, line-height 1.3)
Body:             22-24px (Outfit 500/600, line-height 1.45)
Plaque Option:    24-28px (Outfit 700)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Bulb-Studded Marquee Arrow Frames:** Bold scarlet (`#d91628`) arrow bands entering from the far left and top-right margins, dotted with evenly spaced crisp white bulb circles (`10px–14px` diameter, zero fuzzy blur).
- **Beveled Gold Ribbon Plaques:** Angled hexagonal/chamfered bars (`clip-path: polygon(20px 0, calc(100% - 20px) 0, 100% 50%, calc(100% - 20px) 100%, 20px 100%, 0 50%)`) with `#b81222` fill and `#e8b339` gold border/frame.
- **Matte-Black & Gold Geometric Dice:** Crisp flat-shaded inline SVG dice anchored in the bottom-right corner with `#e8b339` pips — kept outside `.main-frame` reading copy.
- **Subtle Curved Stage Grooves:** Low-contrast concentric SVG arcs (`rgba(255,255,255,0.04)`, `1.5px`) behind the dark canvas for depth without clutter.

## Layout Rules

- **Cover (`cover-marquee-stage`):** Centered oversized ALL-CAPS display title (`Archivo Black`, crimson fill + crisp `4px` white outline) stacked above a gold-trimmed beveled crimson ribbon plaque holding the `Pacifico` subtitle.
- **Interior rhythm:** Alternate between centered 3-row stacked beveled rule plaques, 2-option True/False split bars, 2×2 gold-rimmed multiple-choice grids, and bold centered stage-break transitions.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Moderate:** Even when the user provides no images (unless they explicitly opt out), proactively source 2–3 vibrant event, host, or crowd-energy photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Gold-rimmed marquee frames (event photos / host portraits):** Frame photographs in a crisp `3px solid #e8b339` beveled or sharp-cornered rectangle (`border-radius: 4px`, zero soft drop shadow) with an outer `8px` dark `#191920` mat. Use `object-fit: cover` (`object-position: center 20%` for portraits).
- **Color & surface treatment:** Prefer rich, high-contrast full-color evening/stage photography; never wash photos with muddy sepia or neon-purple overlays.
- **Logos & UI screenshots:** Place inside a solid `#191920` (for light logos) or `#ffffff` (for dark logos) gold-bordered plaque with `object-fit: contain` and `16px` padding.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD2` (Dark Console) drift:** Never swap metallic gold/crimson for neon cyan/acid green or introduce monospace code labels.
- **No `C11` (Blur Orbs):** Keep marquee lights crisp vector dots, never giant `filter: blur(80px)` blobs.
- **No `SD3` / `SD4`:** Separate quiz options via distinct beveled plaques and spacing — never `1px` grey divider lines or tracked ALL-CAPS eyebrows.
- **Contrast Floor:** Keep all white/gold text on `#0d0d10`, `#191920`, or `#b81222` well above WCAG AA `4.5:1`.

## Checklist

- [ ] Is the canvas deep obsidian (`#0d0d10`) with crisp scarlet/gold marquee geometry and zero blurry neon glow blobs?
- [ ] Are headlines set in `Archivo Black` paired with `Pacifico` accent ribbons and `Outfit` body copy (`>= 22px`)?
- [ ] Do marquee arrows and corner dice stay clear of `.main-frame` text?
- [ ] Are all plaques sharp beveled gold-trimmed shapes rather than generic rounded SaaS cards?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
