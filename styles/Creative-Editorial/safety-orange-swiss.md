# Safety Orange Swiss

## Overview

Generate high-energy Swiss-editorial portfolio and creative agency decks on cool alabaster (`#f3f2f0`) anchored by deep ink black (`#111315`), electric safety orange (`#ff4400`), monumental condensed two-tone uppercase display (`Oswald` / `Anton`), dramatic portrait/product photography paired with a bold vertical safety-orange backdrop slab, and disciplined numbered Swiss grids.

## Design Philosophy

- **Swiss typographic precision + electric orange punch:** Pair razor-sharp cool alabaster (`#f3f2f0`) grids and deep charcoal-black (`#111315`) ink with unapologetic safety orange (`#ff4400`) on key headline lines, vertical hero backdrop blocks, and sparse accent rules.
- **Bold editorial photography contrast:** Juxtapose high-contrast grayscale architectural/portrait photography on cover & bio spreads with vibrant full-color commercial case-study shots in sharp `0px`-radius mosaic grids.
- **Structured portfolio architecture:** Build clear rhythm across 4-column numbered process grids (`01`–`04`), 3-column experience cards, asymmetric case-study mosaics, and 4×2 expertise matrices.
- **Zero ornament fluff:** Keep edges sharp (`border-radius: 0`), shadows nonexistent, and whitespace crisp.

## Visual Reference

Think of creative director portfolios, brand & digital agency credentials, industrial/product design case studies, and contemporary Swiss-editorial studio decks.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #f3f2f0;            /* cool alabaster Swiss grid canvas */
--fg: #111315;            /* deep ink-black headlines & primary copy (16.8:1 on #f3f2f0) */
--accent: #ff4400;        /* electric safety orange vertical slabs & headline emphasis */
--accent2: #6e7175;       /* concrete grey architectural & secondary tone (4.5:1 on #f3f2f0) */
--muted: #4b4e52;         /* dark charcoal-grey captions (7.6:1 on #f3f2f0) */
--panel: #ffffff;         /* crisp white case-study / testimonial card fill */
--panel-strong: #111315;  /* ink-black footer bar / high-contrast callout (#f3f2f0 ink: 16.8:1) */
--line: #d4d5d7;          /* sparse structural grid rule (only for real tables/headers) */
```

Forbidden:
- gradients, blurred drop shadows, or glassmorphism (`K3`)
- small body text in `#ff4400` on light grey (reserve `#ff4400` strictly for large display text `>= 48px`, solid backdrop slabs, and graphic accents; keep body text `#111315`)
- rounded SaaS cards (`K2`) or reflexive horizontal divider lines between every stacked bullet (`SD3`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Anton&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display title & section heading | Anton | 400 (ALL CAPS, `#111315` + `#ff4400` stacked lines) |
| Discipline strip / subhead | DM Sans | 700 (UPPERCASE, crisp spacing) |
| Body copy & case-study notes | DM Sans | 400 / 500 (`>= 22px`, `#111315`) |
| Process numbers (`01`–`04`) | Anton | 400 (`#111315`) |

Suggested sizes:

```text
Cover Title:      136-162px (ALL CAPS, Anton, line-height 0.9)
Section Heading:  56-68px (ALL CAPS, Anton)
Subtitle:         24-28px (DM Sans 700)
Body:             22-24px (DM Sans 400/500, line-height 1.5)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Vertical Safety-Orange Hero Slab:** Full-height `#ff4400` vertical color block anchored behind the right-edge hero portrait/visual.
- **Two-Tone Condensed Display Stack:** Line 1 in `#111315` ink black stacked directly over Line 2 in `#ff4400` safety orange (e.g., `MICHAEL` / `ADEBAYO`, `ABOUT` / `ME`).
- **Dark Icon Footer Strip:** Sleek full-width `#111315` bar anchoring 4-column process slides (`01`–`04`).

## Layout Rules

- **Cover (`cover-safety-orange-swiss`):** Asymmetric 52/48 split — left column holds clean discipline bar, monumental 2-line black/orange `Anton` title, and crisp positioning statement; right side features a bold editorial portrait/architectural photo backed by a full-bleed `#ff4400` vertical slab.
- **Interior rhythm:** Alternate between 2-column About splits, 4-column numbered process grids with top photo thumbnails, 3-column experience cards, and asymmetric multi-tile case-study mosaics.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Heavy (Photo-Led):** Even when the user provides no images (unless they explicitly opt out), proactively source 4–6 editorial portrait, architectural, or commercial product photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Photo-Led Style:** When the user does not supply images, source high-quality, non-watermarked editorial portraits, architectural shots, or commercial product photography from the internet (saved locally in `./outputs/html/assets/`).
- **Sharp 0px-radius Swiss crops:** Use `border-radius: 0`, zero border, zero drop shadow, `object-fit: cover` (`object-position: center 20%` for portraits).
- **Color & surface treatment:** Use crisp high-contrast monochrome (`filter: grayscale(100%) contrast(1.1)`) for hero/architectural backdrops backed by `#ff4400`, and vivid true-color photography for commercial case-study grids.
- **Logos & UI screenshots:** Place inside `#ffffff` sharp-cornered tiles (`object-fit: contain`, `16px` padding).
- **Offline / No-Photo Fallback:** Replace photo panels with monolithic `#ff4400` / `#111315` typographic stat slabs.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD1` / `SD2`:** Cool alabaster (`#f3f2f0`) + ink black + electric safety orange — never warm cream serif or dark console.
- **No `SD5` Faux Word Emphasis:** Use intentional full-line color alternation (`LINE 1` black / `LINE 2` orange) rather than tinting one random mid-sentence word.
- **Contrast Floor:** Keep all body copy `#111315` on `#f3f2f0` (`16.8:1`) or `#f3f2f0` on `#111315`.

## Checklist

- [ ] Is the canvas cool alabaster (`#f3f2f0`) with ink black (`#111315`) and electric safety orange (`#ff4400`)?
- [ ] Are headlines set in ALL-CAPS `Anton` paired with `DM Sans` body copy (`>= 22px`)?
- [ ] Are all photo frames sharp `0px`-radius crops with zero soft shadows (using real high-quality internet photos when user supplies none)?
- [ ] Does the cover feature the signature vertical `#ff4400` backdrop slab?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
