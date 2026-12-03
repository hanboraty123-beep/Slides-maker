# Blueprint Math

## Overview

Generate approachable, energetic STEM and classroom decks inspired by gridded math workbooks and dark-cobalt drafting boards: a deep cobalt-navy square-grid canvas (`#1b437d` with subtle `#275394` gridlines), chunky bouncy sunny-yellow display headlines (`#fad243`), crisp white slightly tilted subtitle strips, and flat vector classroom motifs (lightbulb, hourglass, paper airplane, red apple, sky-blue zigzags, and 4-point sparkles).

## Design Philosophy

- **Gridded cobalt workbook canvas:** Ground every slide in a deep, matte cobalt-navy (`#1b437d`) with a crisp `32px` square math grid (`#275394`) so white body copy and sunny-yellow titles pop effortlessly in classrooms and lecture halls.
- **Bouncy poster display + clean body clarity:** Pair playful hand-cut display lettering (`DynaPuff`) in sunny yellow (`#fad243`) with crisp geometric sans body copy (`Nunito`) in pure white (`#ffffff`) so formulas, rules, and examples stay legible from the back row.
- **Angled paper-strip subtitles:** Place cover subtitles or key topic tags inside a crisp `#ffffff` strip (`#162c4e` ink) tilted gently (`-1.5deg` to `1.5deg`) for tactile classroom energy without messy clutter.
- **Perimeter STEM storytelling:** Anchor flat vector STEM props (paper plane, hourglass, lightbulb, protractor, apple, zigzags) around the outer edges or opposite column so text always owns a clean reading zone.

## Visual Reference

Think of K-12 and university STEM lectures, math club showcases, logic & problem-solving workshops, science-fair explainers, and friendly educational decks.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #1b437d;            /* deep cobalt-navy math grid canvas (grid lines: #275394 every 32px) */
--fg: #ffffff;            /* crisp chalk-white body text (10.1:1 on #1b437d) */
--accent: #fad243;        /* sunny yellow display titles & sparkles (7.8:1 on #1b437d) */
--accent2: #74c7ee;       /* sky-cyan zigzag & geometry accents */
--muted: #dceefb;         /* soft ice-blue secondary notes (8.6:1 on #1b437d) */
--panel: #143463;         /* deeper cobalt callout container */
--panel-strong: #ffffff;  /* crisp white angled subtitle strip (#162c4e ink: 14.2:1) */
--line: #275394;          /* subtle cobalt gridline stroke */
```

Supporting flat vector accents:
- Warm amber-orange `#f29f29`
- Coral-apple red `#e54b2b`

Forbidden:
- gradients, neon-glow blur orbs, or glassmorphism (`C11`, `K3`)
- dark hacker-terminal green/black aesthetics (`SD2`)
- reflexive `1px` white horizontal divider lines between stacked items (`SD3`)
- generic SaaS grey rounded card grids (`K2`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=DynaPuff:wght@600;700&family=Nunito:wght@500;600;700;800&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display title & section heading | DynaPuff | 700 (Title Case, `#fad243` yellow) |
| Angled subtitle strip | Nunito | 700 (`#162c4e` on `#ffffff` strip) |
| Body copy & examples | Nunito | 600 / 700 (`#ffffff` on `#1b437d`) |
| Formula / step callout | DynaPuff | 600 |

Suggested sizes:

```text
Cover Title:      96-118px (DynaPuff 700, line-height 0.96)
Section Heading:  52-64px (DynaPuff 700)
Subtitle Strip:   28-34px (Nunito 700)
Body:             22-26px (Nunito 600, line-height 1.5)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Cobalt Math-Grid Canvas:** Crisp `32px × 32px` `#275394` square grid over flat `#1b437d` cobalt.
- **Angled White Paper Strip:** Clean `#ffffff` rectangle (`padding: 12px 32px`, `transform: rotate(1deg)`) holding dark-navy `#162c4e` subtitles or topic labels.
- **Flat Vector STEM Accents:** Clean borderless inline SVG paper airplane (`#dceefb`), hourglass (`#f29f29` / `#fad243`), lightbulb (`#fad243`), red apple (`#e54b2b`), sky-blue zigzags (`#74c7ee`), and 4-point yellow sparkles anchored in outer corners.

## Layout Rules

- **Cover (`cover-blueprint-math`):** Centered 2-line sunny-yellow `DynaPuff` title stacked above a gently tilted crisp white subtitle strip, framed in all four corners by flat STEM vectors.
- **Interior rhythm:** Alternate between left-heading + right-paragraph splits, centered concept spotlights over a bottom vector horizon, and 2-column example/formula panels.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Even when the user provides no images (unless they explicitly opt out), proactively source 1–2 curated STEM, geometry, or classroom reference photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Paper-matted classroom frames (photos / diagrams):** Frame photographs inside a crisp `#ffffff` `10px` mat (`border-radius: 12px`, subtle `transform: rotate(-1deg)`, zero blurred drop shadow) so photos feel pinned to the cobalt blueprint board. Use `object-fit: cover` (`object-position: center 20%` for portraits).
- **Logos & UI screenshots:** Place inside a `#ffffff` rounded container (`border-radius: 14px`, `16px` padding, `object-fit: contain`) for high contrast against `#1b437d`.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD2` / `C11`:** Keep the cobalt board flat, bright, and classroom-friendly — never dark console neon or blurred glow blobs.
- **No `SD3` / `SD4`:** Separate paragraphs and examples with open cobalt grid whitespace or solid `#143463` blocks — never hairline divider lines or tracked ALL-CAPS mono eyebrows.
- **Contrast Floor:** Keep `#ffffff` (`10.1:1`) and `#fad243` (`7.8:1`) on `#1b437d` well above WCAG AA `4.5:1`.

## Checklist

- [ ] Is the canvas matte cobalt (`#1b437d`) with a subtle `32px` square math grid (`#275394`)?
- [ ] Are headlines set in sunny yellow (`#fad243`) `DynaPuff` (`700`) paired with crisp white `Nunito` body copy (`>= 22px`)?
- [ ] Do perimeter STEM vectors stay clear of `.main-frame` text?
- [ ] Are subtitles framed in crisp white strips (`#162c4e` ink) with zero soft shadows?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
