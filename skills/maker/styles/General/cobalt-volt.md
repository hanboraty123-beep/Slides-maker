# Cobalt Volt

## Overview

Generate sharp, high-energy digital agency and marketing strategy decks rooted in modern European campaign books: a saturated royal cobalt blue canvas (`#134ab5`), crisp white display typography with tight negative tracking, electric volt chartreuse (`#d9e826`) vector accents (stacked 3D-echoed ellipses, scribble title underlines, 2×4 pixel checkerboards, circular arrow badges), and high-contrast cool-white pill chips (`#f4f6fa` with deep navy `#0f2a68` ink).

## Design Philosophy

- **Bold cobalt ground, crisp white & volt hierarchy:** Let royal cobalt (`#134ab5`) carry the entire deck's atmosphere so cool-white pill surfaces (`#f4f6fa`) and electric volt (`#d9e826`) vector marks pop immediately from the back of the room.
- **Graphic vector punctuation (no generic AI glow slop):** Use crisp geometric/hand-drawn vector accents — stacked volt ellipses, a single energetic scribble underline under section titles, small 2×4 pixel checkerboards, and circular volt arrow badges — instead of blurred bokeh glow orbs (`C11`) or full-slide gradients.
- **Clean agency pill & stepped-frame system:** Pair crisp white pill tags (`border-radius: 999px`) and `1px` white-outlined translucent callout frames (`rgba(255,255,255,0.42)`) with asymmetric 2-column layouts and stepped rounded visual frames (`border-radius: 28px`).
- **Tight-tracked modern Title Case:** Set bold Title Case headlines in `DM Sans` (`700`–`800`, `-0.04em` tracking) paired with clean `Albert Sans` body copy (`400`–`600`).

## Visual Reference

Think of contemporary digital marketing strategy decks, growth agency pitches, SaaS go-to-market plans, and modern brand positioning presentations in royal cobalt and electric chartreuse.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #134ab5;            /* saturated royal cobalt canvas */
--fg: #ffffff;            /* crisp white headlines & body text (7.9:1 on #134ab5) */
--accent: #d9e826;        /* electric volt chartreuse — ellipses, scribble underlines, checkerboards, arrow badges (6.2:1 on #134ab5) */
--accent2: #f4f6fa;       /* cool-white pill surface (paired with #0f2a68 text: 12.1:1 contrast) */
--muted: #c9d9fa;         /* soft ice-blue metadata & secondary captions (5.4:1 on #134ab5) */
--panel: rgba(255, 255, 255, 0.08); /* translucent cobalt outline panel with 1px rgba(255,255,255,0.42) border */
--panel-strong: #f4f6fa;  /* crisp white pill / badge card */
--ink-on-light: #0f2a68;  /* deep navy ink inside white pills and volt badges */
--line: rgba(255, 255, 255, 0.38);
```

Contrast & surface-ownership rules:
- **High-contrast ink on volt/white:** Whenever text sits inside a `#f4f6fa` white pill or `#d9e826` volt badge, always use deep navy `#0f2a68` (`>= 10:1` contrast) — never white text on yellow.

Forbidden:
- blurred ambient glow orbs (`filter: blur(...)` / `C11`) or `bg-clip-text` gradient headlines
- purple/indigo SaaS gradients (`from-indigo-500 to-purple-600`)
- reflexive `1px` horizontal divider lines stamped under every bullet item (`SD3`)
- monospace terminal labels (`SD4`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;500;600;700&family=DM+Sans:wght@500;700;800&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Cover & section headlines | DM Sans | 700 / 800 (Title Case, `-0.04em` tracking) |
| Subheadings & pill labels | DM Sans | 700 |
| Body copy & descriptions | Albert Sans | 400 / 500 |
| Big KPI metrics | DM Sans | 800 |

Suggested sizes:

```text
Cover Title:      92-112px (Title Case, DM Sans 700, line-height 0.96, letter-spacing -0.04em)
Section Heading:  52-64px (Title Case, DM Sans 700, line-height 1.04)
Subheading:       24-28px (DM Sans 700)
Body:             22-24px (Albert Sans 400/500, line-height 1.5)
Pill Label:       20-24px (DM Sans 700, #0f2a68 on #f4f6fa)
Support Copy:     18-20px
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Stacked Volt Ellipses:** 4 vertically stacked flat `#d9e826` ovals with a faint blue-tinted offset echo behind them (top-right cover signature).
- **Hand-Drawn Volt Scribble Underline:** Crisp inline SVG `#d9e826` zig-zag/brush stroke (`stroke-width: 4px`) tucked directly beneath key headlines.
- **2×4 Pixel Checkerboard:** Tiny alternating `#d9e826` square micro-accent (`8px` squares) anchoring whitespace opposite primary text.
- **Cool-White Pill Rows with Volt Arrow Badges:** `#f4f6fa` rounded pills (`border-radius: 999px`) led by a circular `#d9e826` badge containing a `#0f2a68` arrow (`→`).
- **Translucent Outlined Callout Box:** `1px solid rgba(255,255,255,0.45)`, `border-radius: 22px`, zero drop shadow, clean breathing room.

## Layout Rules

- **Cover (`cover-cobalt-volt`):** Large left-aligned Title Case display headline with volt scribble underline, stacked volt ellipses top-right, and an outlined pill subtitle/tagline bottom-right.
- **Interior rhythm:** Asymmetric 2-column splits pairing outlined callout boxes + stacked white pill rows against large stepped visual frames, charts, or bold KPI callouts.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Moderate:** Even when the user provides no images (unless they explicitly opt out), proactively source 2–4 crisp, non-watermarked digital-product, agency, or campaign photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Frame:** Large rounded visual frames (`border-radius: 28px`, `overflow: hidden`, `object-fit: cover`, zero blur shadow) optionally edged with a crisp `1px solid rgba(255, 255, 255, 0.42)` border or anchored by a single overlapping `#d9e826` volt arrow/tag badge.
- **Color & clarity:** Keep vibrant full-color campaign, product, or team photography; use `object-fit: contain` on a clean `#f4f6fa` panel for UI screenshots or logos. Never place blurred glow halos behind image frames.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `C11` (Blurred Glow Orbs):** Keep all volt chartreuse accents crisp vector geometry (ellipses, scribble paths, checkerboards) — never blurred bokeh blobs.
- **No `K3` (Glassmorphism):** Outlined translucent panels must never use `backdrop-filter: blur(...)` or heavy drop shadows.
- **No `SD3` / `SD4`:** Separate content with pill containers, whitespace, and scribble anchors — never reflexive hairline dividers or ALL-CAPS monospace eyebrows.

## Checklist

- [ ] Is the canvas saturated royal cobalt `#134ab5`?
- [ ] Are headlines set in tight-tracked Title Case `DM Sans` paired with `Albert Sans` body copy (`>= 22px`)?
- [ ] Do white pills (`#f4f6fa`) and volt badges (`#d9e826`) use deep navy `#0f2a68` text for high contrast?
- [ ] Are signature volt vector motifs (stacked ellipses, scribble underline, pixel checkerboard) crisp and unblurred?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
