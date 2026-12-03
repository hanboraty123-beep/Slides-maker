# Blush Mint Pitch

## Overview

Generate bright, approachable growth-agency pitch decks built on a faint square-grid off-white canvas (`#faf9f7` with `#eceae6` gridlines), friendly two-tone charcoal (`#1e1e1e`) and rose-pink (`#e05a8d`) geometric display typography (`Plus Jakarta Sans` 800), sage-mint (`#9ac7a5`) and warm cream (`#f5ebdd`) accent pills/cards, sunlit editorial flat-lay & team photography, and sketchy black-ink marketing chart doodles.

## Design Philosophy

- **Airy graph-grid agency workspace:** Ground slides on a crisp off-white square grid (`#faf9f7`) so bright office photography, pastel mint/pink badges, and hand-sketched black-ink chart doodles feel energetic, transparent, and modern.
- **Two-tone display + accessible rose contrast:** Pair deep charcoal (`#1e1e1e`) with rich rose-pink (`#d94f84` for `>= 4.5:1` large display contrast) and soft blush (`#f7b2ce`) / sage-mint (`#9ac7a5`) surface accents with solid `#1e1e1e` ink on all pastel pills.
- **Editorial photo + sketchy vector fusion:** Combine bright natural-light workspace/team photography (top horizontal banners, circular crops, 3-frame strips) with crisp hand-drawn black-ink illustrations (easel pie charts, bar boards, rockets, thumbs-up badges).
- **Clean commercial pitch rhythm:** Rotate across top-banner covers, circular-photo paid-media splits, 3-card warm-cream service rows, big KPI callouts (`98%`), and 3-column renewal strips.

## Visual Reference

Think of digital marketing agency pitches, SEO & paid-media proposals, retainer renewal decks, client growth plans, and modern B2C/SMB sales presentations.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #faf9f7;            /* bright off-white square-grid canvas (grid lines: #eceae6 every 36px) */
--fg: #1e1e1e;            /* charcoal ink headlines, body copy & sketchy linework (16.4:1 on #faf9f7) */
--accent: #d94f84;        /* accessible rose-pink display companion line (4.6:1 on #faf9f7) */
--accent2: #9ac7a5;       /* sage-mint pill badges & vector fills (#1e1e1e ink: 9.8:1) */
--muted: #525252;         /* neutral dark-grey secondary copy (7.3:1 on #faf9f7) */
--panel: #f5ebdd;         /* warm cream service card fill (#1e1e1e ink: 14.3:1) */
--panel-strong: #f7b2ce;  /* soft blush-pink decorative blob & chart fill */
--line: #1e1e1e;          /* 2.5px sketchy black-ink illustration stroke */
```

Forbidden:
- gradients, blurred drop shadows, or glassmorphism (`K3`)
- low-contrast pale pink body text on white (reserve `#d94f84` strictly for large display `>= 48px` and keep body text `#1e1e1e`)
- dark-mode console styling (`SD2`) or reflexive `1px` grey divider rules (`SD3`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display title & section heading | Plus Jakarta Sans | 800 (`#1e1e1e` + `#d94f84` two-tone stack) |
| Subtitle & presenter label | Plus Jakarta Sans | 600 / 700 |
| Body copy & service descriptions | Plus Jakarta Sans | 400 / 500 (`>= 22px`, `#1e1e1e`) |
| Sage-mint & white pill tags | Plus Jakarta Sans | 700 (`#1e1e1e`) |

Suggested sizes:

```text
Cover Title:      84-102px (Plus Jakarta Sans 800, line-height 0.98)
Section Heading:  48-60px (Plus Jakarta Sans 800)
Subtitle:         24-28px (Plus Jakarta Sans 600)
Body:             22-24px (Plus Jakarta Sans 400/500, line-height 1.5)
Pill Tag:         18-20px (Plus Jakarta Sans 700)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Faint Square-Grid Canvas + Pastel Corner Blobs:** Subtle `36px` `#eceae6` gridlines punctuated by soft sage-mint (`#9ac7a5`) and blush (`#f7b2ce`) flat circles and 3×3 dot clusters along outer edges.
- **Sketchy Black-Ink Chart Doodles:** Crisp `3px solid #1e1e1e` hand-drawn marketing easel boards, pie charts, bar charts, curved arrows, and 4-point sparkles filled with flat `#9ac7a5` and `#f7b2ce`.
- **Top Horizontal Desk-Photo Banner:** Edge-to-edge top-third flat-lay desk photograph anchoring the cover with a crisp white agency pill tag.

## Layout Rules

- **Cover (`cover-blush-mint-pitch`):** Top-third full-width horizontal editorial desk photo with a crisp white agency pill; lower two-thirds on the faint off-white grid pairing a left sketchy easel/chart illustration with a right-aligned two-tone `Plus Jakarta Sans 800` title, subtitle, and sage-mint presenter pill.
- **Interior rhythm:** Alternate between left-photo + right-narrative splits, top 3-frame strip + bottom pitch summary, circular-photo paid-media splits, and 3-column warm-cream service cards.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default (cover top photo strip may touch top/side canvas edges).

## Image Treatment

- **Photo Density Tier — Heavy (Photo-Led):** Even when the user provides no images (unless they explicitly opt out), proactively source 4–6 bright workspace, desk flatlay, or agency collaboration photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Photo-Led Style:** When the user does not supply images, source high-quality, non-watermarked bright natural-light workspace, flat-lay desk, or agency collaboration photography from the internet (saved locally in `./outputs/html/assets/`).
- **Rounded & circular editorial crops:** Use `border-radius: 18px` for cards/strips and `border-radius: 50%` for circular feature spotlights (zero drop shadow, `object-fit: cover`; `object-position: center 20%` for portraits).
- **Logos & UI screenshots:** Place inside `#ffffff` rounded cards (`border-radius: 16px`, `16px` padding, `object-fit: contain`).
- **Offline / No-Photo Fallback:** Replace photo zones with warm-cream (`#f5ebdd`) KPI cards and sketchy black-ink vector charts.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD1` / `SD2`:** Bright white graph grid + sage-mint + rose-pink + sketchy ink charts — never muted cream terracotta or dark console.
- **Ink-First Pill Contrast:** Always use `#1e1e1e` ink on `#9ac7a5` sage-mint (`9.8:1`), `#f7b2ce` blush (`10.2:1`), and `#f5ebdd` cream (`14.3:1`).

## Checklist

- [ ] Is the canvas bright off-white (`#faf9f7`) with a faint `36px` square grid (`#eceae6`)?
- [ ] Are headlines set in `Plus Jakarta Sans` (`800`) pairing `#1e1e1e` with `#d94f84` rose-pink, and body copy `>= 22px`?
- [ ] Do sketchy black-ink chart illustrations use flat sage-mint (`#9ac7a5`) and blush (`#f7b2ce`) fills with zero blur?
- [ ] Are photos bright, natural-light editorial shots (using real high-quality internet photos when user supplies none)?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
