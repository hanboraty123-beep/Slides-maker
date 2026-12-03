# Noir Ribbon

## Overview

Generate sleek, dark-mode minimalist pitch decks rooted in monochrome gallery books and contemporary creative studio credentials: a deep matte charcoal (`#191919`) canvas, crisp white and silver geometric typography, sharp-cornered (`0px` radius) monochrome visual frames, a 5×2 offset dot-matrix ornament, and a single recurring **grainy stippled organic ribbon** (magenta → dusk violet → warm gold → coral peach) providing chromatic movement.

## Design Philosophy

- **Monochrome-first dark gallery canvas:** Keep ~85% of every slide pure matte charcoal (`#191919`), crisp white (`#ffffff`), and high-contrast monochrome imagery/diagrams so the single textured ribbon carries all chromatic energy.
- **One signature textured accent:** Confine the grainy multi-stop gradient strictly to the curving organic ribbon anchored at canvas edges/corners — never use full-slide gradient backgrounds, blurred glow blobs (`C11`), or gradient text (`bg-clip-text`).
- **Editorial restraint & alternating balance:** Alternate visual-left and visual-right 2-column splits across consecutive slides, letting sharp-cornered monochrome frames overlap the curving ribbon edge for depth without drop shadows.
- **Airy sans-serif hierarchy:** Pair bold Title Case `Sora` on the cover with clean, airy regular/medium weight uppercase `Sora` section headings and understated `Manrope` body copy.

## Visual Reference

Think of boutique design studio credential decks, architectural pitch books, dark-mode gallery monographs, and minimalist monochrome brand proposals with a single tactile risograph-grain chromatic ribbon.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #191919;            /* deep matte charcoal canvas */
--fg: #ffffff;            /* crisp white headlines (17.7:1 on #191919) */
--body: #d6d6d6;          /* soft light silver body copy (12.6:1 on #191919) */
--accent: #e2bf54;        /* warm mustard gold — triangle markers & key highlights (10.4:1 on #191919) */
--accent2: #c93b76;       /* ribbon magenta-rose stop (used inside ribbon only) */
--muted: #9e9e9e;         /* muted silver metadata (6.7:1 on #191919) */
--panel: #222222;         /* elevated matte charcoal surface (zero shadow, 0px radius) */
--line: rgba(255, 255, 255, 0.16);
```

Ribbon gradient stops (strictly confined to the stippled inline SVG ribbon path):
- `#c93b76` (magenta) → `#5e548e` (dusk violet) → `#4e6299` (slate indigo) → `#e6c453` (warm gold) → `#e08976` (coral peach), overlaid with subtle SVG `feTurbulence` speckle grain clipped strictly to the ribbon.

Contrast & surface-ownership rules:

- **Keep live text clear of the ribbon:** Anchor the grainy ribbon to corners/edges or behind sharp-cornered opaque monochrome frames so body text always sits cleanly over solid `#191919` charcoal (`>= 12.6:1` contrast).

Forbidden:

- blurred background glow orbs (`blur-3xl` / `C11`) or `bg-clip-text` gradient headlines
- dark terminal + acid green console styling (`SD2`)
- reflexive `1px` horizontal divider lines stamped under every stacked agenda or list row (`SD3`)
- rounded SaaS cards (`rounded-2xl`), glassmorphism (`K3`), or drop shadows

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700&family=Noto+Sans+SC:wght@400;700;900&family=Sora:wght@400;500;600;700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| English cover title | Sora | 700 (Title Case) |
| English section heading | Sora | 400 / 500 (ALL CAPS) |
| English subheadings & metrics | Sora | 500 / 600 |
| English body copy | Manrope | 400 / 500 |
| Chinese title | Noto Sans SC | 700 / 900 |
| Chinese body | Noto Sans SC | 400 / 500 |

Suggested sizes:

```text
Cover Title (EN):     88-104px (Title Case, weight 700)
Section Heading (EN): 52-64px (ALL CAPS, weight 400-500, line-height 1.08)
Display Title (CN):   48-64px
Subheading:           24-28px
Hero Year / Metric:   64-88px
Body (EN):            22-24px (line-height 1.54)
Body (CN):            24-26px
Support Copy:         18-20px
Label / Caption (EN): 16-18px
Page Number:          14px
```

### Chinese And English Pairing

- Use `Noto Sans SC` (`700`) for Chinese titles and `Noto Sans SC` (`400`) for Chinese body copy, paired with `Sora` for English display anchors, years, and metrics.
- Keep generous breathing room (`35%–45%` open matte charcoal canvas) so dark-mode typography stays effortless to scan.

## Signature Visual Motifs (Inline SVG)

- **Grainy Organic Ribbon:** Sweeping S-curve or corner-hugging ribbon path with the magenta → violet → gold → coral gradient + clipped `feTurbulence` stipple texture.
- **5×2 Offset Dot Matrix:** Two staggered rows of 5 crisp white `4px` circles anchored in an opposite corner from the ribbon (`• • • • •` / ` • • • • •`).
- **Warm Gold Triangle Marker (`▶`):** Crisp `#e2bf54` small right-pointing triangle for agenda items, separated by generous whitespace (zero hairline dividers!).
- **Sharp Monochrome Visual Frames (`0px` radius):** High-contrast black-and-white architectural or geometric vector compositions overlapping the ribbon edge for layered depth.

## Layout Rules

- Alternate visual-left and visual-right 2-column asymmetric splits across consecutive slides, broken up by a 3-column showcase/team slide or typographic goal callout.
- **Separate agenda items, case studies, and vision/mission blocks with generous whitespace and typographic contrast — NOT reflexive hairline divider lines (`SD3`).**
- Keep all primary text inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Moderate:** Even when the user provides no images (unless they explicitly opt out), proactively source 2–4 high-contrast monochrome/moody architectural, studio, or portrait photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Frame:** Sharp-cornered `0px`-radius frames (`overflow: hidden`, `object-fit: cover`, zero border, zero drop shadow) that can cleanly overlap the edge of the grainy chromatic ribbon for layered depth.
- **Monochrome gallery rule:** Apply high-contrast black-and-white treatment (`filter: grayscale(100%) contrast(1.12)`) to editorial, architectural, and portrait photography so the single stippled ribbon carries all chromatic energy. Preserve true color only for user-provided brand logos or UI screenshots where color carries essential meaning.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD2` (Dark Console):** No acid green/cyan terminal chrome, no monospace labels (`SD4`), no grid overlays.
- **No `SD3` (Reflexive Hairline Dividers):** Never stamp thin grey `1px` rules under every agenda item or stacked point — let open dark negative space and gold `▶` markers separate items cleanly.
- **No `C11` (Blurred Glow Orbs):** Keep the ribbon sharp-edged with crisp risograph-style grain — never blur it into an ambient SaaS glow blob.
- **No `K2` / `K3` / `K4`:** No bordered card kits, no `backdrop-filter` glassmorphism, no colored left-border stripes.

## Prohibited Elements

- blurred ambient glow blobs (`filter: blur(...)`) or gradient text
- monospace eyebrows or terminal aesthetics
- rounded card boxes or drop shadows
- reflexive horizontal divider lines between stacked items

## Checklist

- [ ] Is the canvas matte charcoal `#191919`?
- [ ] Is the grainy gradient confined strictly to the sweeping organic ribbon (zero ambient blur blobs)?
- [ ] Are headlines set in `Sora` and body copy in `Manrope` (`>= 22px`, `#d6d6d6` on `#191919`)?
- [ ] Does the 5×2 staggered white dot matrix anchor an opposite corner cleanly?
- [ ] Are reflexive horizontal divider lines (`SD3`) absent under stacked agenda/content items?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
