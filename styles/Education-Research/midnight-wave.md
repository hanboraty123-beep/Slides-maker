# Midnight Wave

## Overview

Generate sleek, modern dark-mode conference and research decks built on a deep slate-navy canvas (`#1d2130`), crisp off-white geometric uppercase typography (`Space Grotesk`), clean two-column agendas and rounded photo splits, and one signature sweeping sculptural tube-wave ribbon transitioning from mint emerald (`#3df5a7`) to warm coral-orange (`#f5785a`).

## Design Philosophy

- **Dark conference stage with one bold sculptural ribbon:** Spend boldness in one unmistakable place — a thick, smooth mint-emerald-to-coral (`#3df5a7` → `#f5785a`) curved tube ribbon anchored in the bottom-right or perimeter — while keeping the rest of the `#1d2130` slide calm, airy, and legible.
- **Crisp modern conference typography:** Pair bold geometric uppercase `Space Grotesk` (`700`) headlines in off-white (`#f5f7fa`) with clean `Plus Jakarta Sans` (`>= 22px`) body copy and coral (`#f5785a`) or mint (`#3df5a7`) small pill callouts.
- **Zero dark-console clichés:** Never add monospace terminal eyebrows, hacker grids, or blurry background bokeh orbs (`SD2`, `C11`). The wave ribbon is a crisp, bounded geometric stroke, never a fuzzy glow blob.
- **Clean editorial variety:** Alternate between 2-column indexed agendas, rounded-photo + text splits, centered problem statements flanked by curved ribbon loops, and 2×2 checkered photo-and-text grids.

## Visual Reference

Think of international academic conferences, AI/data-science research talks, symposium keynotes, graduate research showcases, and modern university innovation briefings.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #1d2130;            /* deep slate-navy conference canvas */
--fg: #f5f7fa;            /* crisp off-white headlines & body text (14.9:1 on #1d2130) */
--accent: #3df5a7;        /* mint emerald ribbon start & pill highlight (#1d2130 ink: 12.1:1) */
--accent2: #f5785a;       /* warm coral-orange ribbon end & CTA pill (#1d2130 ink: 6.4:1) */
--muted: #c2c8d6;         /* cool light-grey secondary copy (10.1:1 on #1d2130) */
--panel: #252b3d;         /* subtle elevated slate card fill */
--panel-strong: #3df5a7;  /* mint pill header fill (#1d2130 ink: 12.1:1) */
--line: rgba(245,247,250,0.22); /* subtle card outline when needed */
```

Forbidden:
- blurred neon glow blobs or `filter: blur(...)` bokeh (`C11`) — the mint-to-coral wave must have razor-sharp vector edges
- `bg-clip-text` gradient headline text (always keep headlines solid `#f5f7fa` off-white!)
- monospace terminal eyebrows (`SD2`, `SD4`) or glassmorphism (`K3`)
- reflexive `1px` grey divider lines between every stacked bullet (`SD3`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display title & section heading | Space Grotesk | 700 (ALL CAPS on cover, Title Case on interior, `#f5f7fa`) |
| Presenter / subtitle | Plus Jakarta Sans | 500 / 600 (`#c2c8d6`) |
| Body copy & bullet lists | Plus Jakarta Sans | 400 / 500 (`#f5f7fa`) |
| Pill badges (`Overview`, `Results`) | Plus Jakarta Sans | 700 (`#1d2130` on `#3df5a7` or `#f5785a`) |

Suggested sizes:

```text
Cover Title:      104-124px (ALL CAPS, Space Grotesk 700, line-height 0.94, letter-spacing -0.02em)
Section Heading:  52-64px (Space Grotesk 700)
Subtitle:         26-32px (Plus Jakarta Sans 500)
Body:             22-24px (Plus Jakarta Sans 400/500, line-height 1.52)
Pill Tag:         18-20px (Plus Jakarta Sans 700)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Mint-to-Coral Sculptural Tube Wave:** Thick (`36px–46px` stroke-width, `stroke-linecap: round`) inline SVG undulating wave ribbon with a crisp linear gradient (`#3df5a7` → `#f5785a`) anchored in the bottom-right corner on covers or framing problem statements as curved corner loops.
- **Mint & Coral Pill Accents:** Compact `border-radius: 999px` badges in `#3df5a7` or `#f5785a` with dark `#1d2130` ink for high-contrast section headers or action takeaways.
- **2-Column Indexed Agenda:** Clean two-column list using thin mint (`#3df5a7`) or coral (`#f5785a`) short underline rules beneath topic titles with generous vertical spacing.

## Layout Rules

- **Cover (`cover-midnight-wave`):** Left-aligned subtle conference lead, monumental 2-line ALL-CAPS `Space Grotesk` title, and clean bottom-left presenter attribution; sweeping mint-to-coral tube wave rising cleanly in the bottom-right corner.
- **Interior rhythm:** Alternate between 2-column agendas, left-photo + right-copy splits, centered statement slides flanked by corner ribbon loops, and 2×2 checkered photo-and-text grids.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Moderate:** Even when the user provides no images (unless they explicitly opt out), proactively source 2–3 modern conference, AI/data-lab, or hardware photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Clean borderless rounded frames:** Frame photography in `border-radius: 16px` containers with zero border and zero soft glow shadow so images sit cleanly against `#1d2130`. Use `object-fit: cover` (`object-position: center 20%` for portraits).
- **Charts, diagrams & UI screenshots:** Prefer dark-background charts or place light charts inside a `#f5f7fa` rounded container (`border-radius: 16px`, `16px` padding, `object-fit: contain`).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `bg-clip-text` Gradient Headlines:** Headlines are strictly solid `#f5f7fa` off-white — gradient lives ONLY inside the bounded tube wave motif.
- **No `C11` Blur Orbs / `SD2` Console:** Zero blurred glows, zero monospace eyebrows, zero purple-indigo gradients.
- **Dark-Ink Pill Contrast:** Always put `#1d2130` dark slate text on `#3df5a7` mint (`12.1:1`) and `#f5785a` coral (`6.4:1`) pills — never white text on mint!

## Checklist

- [ ] Is the canvas deep slate navy (`#1d2130`) with solid off-white (`#f5f7fa`) `Space Grotesk` headlines?
- [ ] Is the mint-to-coral (`#3df5a7` → `#f5785a`) wave a crisp, sharp-edged vector stroke with zero blur?
- [ ] Do mint/coral pills use `#1d2130` dark text for high contrast?
- [ ] Is body copy `>= 22px` in `Plus Jakarta Sans` with zero monospace terminal chrome?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
