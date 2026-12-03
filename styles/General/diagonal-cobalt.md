# Diagonal Cobalt

## Overview

Generate sharp, executive, data-driven presentation slides inspired by modern institutional financial reports and architectural signage: flat matte tri-tone planes (**deep obsidian charcoal**, **crisp pure white**, and **saturated institutional cobalt blue**) anchored by razor-sharp **45-degree diagonal corner blocks** and asymmetric split panels.

## Design Philosophy

- **Tri-tone surface rhythm:** Alternate deliberately across slides between deep obsidian (`#1c1d20`), crisp white (`#ffffff`), solid cobalt (`#1a5fd0`), and 1/3–2/3 vertical split canvases to create executive pacing without visual clutter.
- **45-degree architectural geometry:** Use sharp `45°` diagonal wedges, dual-stripe corner accents, and angled full-bleed dividers anchored cleanly to slide corners or panel edges.
- **Strictly flat matte planes:** Zero gradients, zero drop shadows, zero blur, zero glassmorphism, and zero paper grain. Depth comes solely from contrast between solid matte surfaces.
- **Tabular financial clarity:** Let KPI numbers, structured tables, and clean inline SVG charts carry authority using crisp grotesque sans-serifs and `tabular-nums` alignment.

## Visual Reference

Think of institutional quarterly financial reports, architectural corporate wayfinding, engineering-finance board briefings, and flat Swiss-inspired corporate annual disclosures.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
/* Light Surface (default canvas) */
--bg: #ffffff;            /* crisp pure white (or #f6f7f9 matte architectural stock) */
--fg: #1c1d20;            /* deep obsidian charcoal (17.0:1 on #ffffff) */
--accent: #1a5fd0;        /* institutional cobalt blue (5.85:1 on #ffffff; 5.85:1 with #ffffff text) */
--accent2: #1f7a86;       /* slate teal — secondary data series & positive deltas (5.0:1 on #ffffff) */
--muted: #4b525c;         /* cool slate grey (7.8:1 on #ffffff) */
--line: rgba(28, 29, 32, 0.18);

/* Dark Obsidian Surface (cover, chart panels, executive callouts) */
--surface-dark: #1c1d20;
--fg-dark: #ffffff;       /* 17.0:1 on #1c1d20 */
--accent-dark: #4d94ff;   /* luminous cobalt for KPI numbers & headings on dark (6.4:1 on #1c1d20) */
--accent2-dark: #5ec4d1;  /* bright teal for chart series & deltas on dark (8.9:1 on #1c1d20) */
--muted-dark: #b8c0cc;    /* cool light grey body copy on dark (9.8:1 on #1c1d20) */
--line-dark: rgba(255, 255, 255, 0.16);

/* Cobalt Panel Surface (1/3 sidebars & full-bleed highlight slides) */
--surface-cobalt: #1a5fd0;
--fg-cobalt: #ffffff;     /* 5.85:1 on #1a5fd0 */
--muted-cobalt: #dce9ff;  /* 4.7:1 on #1a5fd0 */
```

Contrast & surface-ownership rules:

- **Every text block must match its own opaque surface.** On `#ffffff` or `#f6f7f9`, use `#1c1d20` body ink and `#1a5fd0` cobalt KPIs. On `#1c1d20` obsidian, use `#ffffff` headlines, `#b8c0cc` body copy, and `#4d94ff` cobalt KPIs. On `#1a5fd0` cobalt, use `#ffffff` headlines and `#dce9ff` body copy.
- **Keep diagonal blocks out of reading zones.** Corner wedges (`clip-path: polygon(...)`) stay anchored to canvas corners or dedicated split halves so text never crosses a diagonal color boundary.

Forbidden:

- gradients, drop shadows, glow effects, or `backdrop-filter` blur
- warm cream + terracotta (`SD1`) or dark console + acid neon (`SD2`)
- paper grain or organic scrapbook textures (Third-Order Anti-AI reflex)
- rounded corners on structural panels (`border-radius: 0` except compact pill progress indicators inside KPI strips)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;700;900&family=Plus+Jakarta+Sans:wght@500;700;800&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| English display title & KPI figures | Plus Jakarta Sans | 700 / 800 |
| English body, tables & structured labels | IBM Plex Sans | 400 / 500 / 600 / 700 |
| Chinese title | Noto Sans SC | 900 |
| Chinese body | Noto Sans SC | 400 / 700 |

Suggested sizes:

```text
Display Title (EN):   52-76px
Display Title (CN):   44-60px
Section Heading:      28-36px
KPI Hero Figure:      56-96px (tabular-nums)
Body (EN):            22-24px
Body (CN):            24-26px
Table Header (EN):    20-22px
Table Cell (EN):      18-20px
Support Copy:         18-20px
Label / Caption (EN): 16-18px
Page Number:          14px
```

### Chinese And English Pairing

- Use `Noto Sans SC` (`900`) for Chinese headlines and `Noto Sans SC` (`400` / `700`) for Chinese body copy, paired with `Plus Jakarta Sans` for Latin figures and KPIs.
- Keep `font-variant-numeric: tabular-nums` on all financial figures, metrics, and table columns.
- Use uppercase `IBM Plex Sans` (`600` / `700`, `letter-spacing: 0.08em`) strictly for real structured metadata (e.g., category headers, contact fields, table headers) — never as decorative eyebrows above every heading (`SD4`).

## Background Treatment

- Uses crisp pure white `#ffffff` (or matte architectural off-white `#f6f7f9`) on light slides with **no paper grain**, alternating with dark obsidian (`#1c1d20`) and cobalt (`#1a5fd0`) contrast slides/panels in multi-slide decks.

## Geometric Composition Rules

### Signature 45-Degree Diagonal Blocks

```css
/* Top-right corner cobalt triangle */
.diag-tr { clip-path: polygon(0 0, 100% 0, 100% 100%); }

/* Bottom-left corner cobalt wedge */
.diag-bl { clip-path: polygon(0 0, 100% 100%, 0 100%); }

/* Dual diagonal corner stripes (cover / agenda accent) */
.diag-stripe { clip-path: polygon(0 0, 38% 0, 100% 100%, 62% 100%); }
```

- Anchor diagonal corner blocks cleanly to slide corners (`top: 0; right: 0` or `bottom: 0; left: 0`).
- On asymmetric split slides, divide the canvas cleanly into a `1/3` (`~520px`) cobalt sidebar and `2/3` (`~1080px`) obsidian or white analytical canvas.

## Layout Rules

- Alternate slide polarity across a deck: e.g., Obsidian Cover -> White Agenda -> Cobalt Highlights -> Split Chart -> White KPI Ledger -> Obsidian Metrics -> White Table -> White Closing.
- **Separate information with whitespace and typographic contrast — NOT reflexive divider lines (`SD3`).** Never stamp horizontal `border-top` / `border-bottom` lines above every stacked highlight, agenda entry, or grid block, and avoid heavy bordered card grids (`K2`). Reserve hairline rules strictly for real data table rows, chart baselines, or a single intentional KPI column separator.
- Keep headlines left-aligned (with optional right-aligned contrast on a dark updates slide) and reserve generous breathing room around charts and KPI columns.

## Component Patterns

- **KPI Column:** Bold cobalt figure (`56-68px`, `Plus Jakarta Sans 800`), uppercase category label (`16px`), teal delta note (`+25% YoY`), `1px` hairline rule, concise body paragraph (`22px`).
- **Financial Table:** Solid cobalt header row (`#1a5fd0` with `#ffffff` bold text), clean white rows with subtle `#e2e6ec` horizontal borders, bold total row with light tint `#f0f4fa`.
- **Horizontal Timeline:** 4–5 clean columns separated by a single `1px` top hairline, cobalt sequence numbers (`01`–`05` ONLY for genuinely ordered chronological milestones), bold milestone title, concise description.
- **Data Charts (Inline SVG):** Flat stacked area, vertical/horizontal bars, and multi-line charts using `#1a5fd0` / `#4d94ff` (primary), `#1f7a86` / `#5ec4d1` (secondary), and `#cbd5e1` (tertiary) with clean gridlines and `16px+` axis labels.

## Image Treatment

- **Photo Density Tier — Moderate:** Even when the user provides no images (unless they explicitly opt out), proactively source 2–4 crisp, non-watermarked architectural, corporate, or executive portrait photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Frame:** Strictly flat matte `0px`-radius rectangular crop (`object-fit: cover`), zero borders, zero drop shadows, zero gradients, and zero paper grain.
- **Placement:** Works best as a razor-sharp 40%–50% split column or clean rectangular inset on `#ffffff` or `#1c1d20` surfaces, keeping diagonal cobalt wedges clear of the photo subject. Use `object-fit: contain` on a clean white/obsidian panel for product UI screenshots, charts, or logos.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD1` / `SD2`:** No warm cream + terracotta; no dark terminal + acid green. Use institutional cobalt `#1a5fd0` + obsidian `#1c1d20` + crisp white `#ffffff`.
- **No `SD3` (Reflexive Dividers):** Do not put thin horizontal lines between every stacked list item, agenda row, or highlight block — use generous vertical spacing and typographic contrast instead.
- **No `SD4` / `SD5`:** No tracked monospace eyebrows above every block; no single colored word inside headlines for artificial emphasis.
- **No `SD6`:** Use `01`–`05` numbers strictly on ordered chronological timelines, never on unordered feature points.
- **No `K2` / `K3` / `K4`:** No identical rounded shadow cards, no glassmorphism, no colored left-border accent stripes.
- **No Third-Order Paper Reflex:** Do not add fake paper grain or hand-drawn textures to this flat institutional style.

## Prohibited Elements

- gradients, drop shadows, blur, or glowing orbs
- paper grain or organic handcraft textures
- rounded card boxes (`rounded-2xl`)
- `Inter` font or monospace micro-labels
- emoji or decorative clip-art icons

## Checklist

- [ ] Are only obsidian `#1c1d20`, white `#ffffff` (`#f6f7f9`), cobalt `#1a5fd0`/`#4d94ff`, and teal `#1f7a86`/`#5ec4d1` used?
- [ ] Are all structural panels flat, matte, and sharp-cornered (`0px` radius, zero shadow/gradient)?
- [ ] Do 45-degree diagonal blocks stay cleanly anchored without colliding with text?
- [ ] Do slides alternate purposefully between obsidian, white, cobalt, and split surfaces?
- [ ] Are all text contrasts >= WCAG AA (`4.5:1`) on their specific surface?
- [ ] Are all primary content blocks inside `.main-frame` (`y = 108px` to `804px`)?
