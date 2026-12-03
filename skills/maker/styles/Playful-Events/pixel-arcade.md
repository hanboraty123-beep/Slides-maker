# Pixel Arcade

## Overview

Generate nostalgic 8-bit / 16-bit side-scrolling game-night and community decks inspired by classic handheld and home console games: a crisp sky-blue canvas (`#a9d4f5`) with stepped pixel clouds, a grass-green (`#4ead38`) and earth-brown (`#6e4223`) ground strip along the bottom edge, a signature top-left pixel heart + HP bar HUD, crisp pixel display headlines (`Silkscreen`), dashed-border white rule cards, and tilted hot-pink Polaroid frames.

## Design Philosophy

- **Crisp stepped pixel geometry:** Every decorative element — clouds, ground strip, heart/HP HUD, tulips, trees, and sparkle stars — uses crisp `image-rendering: pixelated` / `shape-rendering="crispEdges"` stepped rectangles with zero anti-aliased blur or soft gradients.
- **Daytime console sky, never dark hacker terminal:** Unlike dark neon gaming clichés (`SD2`), this world lives in a bright daytime 16-bit side-scroller (`#a9d4f5` sky + `#4ead38` grass + `#111111` pixel ink).
- **Readable retro pairing:** Use authentic bitmap display type (`Silkscreen`) for headlines, badges, and HUD labels, paired with a clean geometric sans (`Space Grotesk`) for body copy (`>= 22px`) so longer rules or prompts remain effortless to read from the back of a room.
- **Interactive game-night pacing:** Use white pill subtitle badges, dashed-border white rule cards, and spacious centered prompt screens framed by the pixel horizon.

## Visual Reference

Think of virtual team game nights, retro gaming socials, indie game jams, icebreaker decks ("Never Have I Ever", trivia, club socials), and nostalgic 8-bit community events.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #a9d4f5;            /* bright 16-bit sky-blue canvas */
--fg: #111111;            /* solid pixel-black display titles & body text (12.9:1 on #a9d4f5) */
--accent: #ec3b4e;        /* pixel cherry-red hearts, tulips & arcade highlights */
--accent2: #4ead38;       /* side-scroller grass green & HP bar fill */
--muted: #26394d;         /* deep slate-navy secondary notes (8.9:1 on #a9d4f5) */
--panel: #ffffff;         /* crisp white pixel rule cards & pill badges */
--panel-strong: #e83e8c;  /* hot-pink accent photo frame & highlight tag */
--line: #111111;          /* 3px solid or dashed pixel-black borders */
```

Supporting pixel landscape palette:
- Earth brown `#6e4223` (bottom ground strip beneath `#4ead38` grass)
- Cloud white `#ffffff` + cloud shadow `#d6ebfb`
- Pixel gold `#f7c931` (stars, coins, trophies)

Forbidden:
- dark neon-cyberpunk console themes or glowing scanline blurs (`SD2`, `C11`)
- smooth vector gradients, glassmorphism, or soft blurred box shadows (`K3`)
- unreadable tiny pixel body copy below `22px` — always use `Space Grotesk` (`>= 22px`) for multi-line body text
- reflexive `1px` grey divider rules (`SD3`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Silkscreen:wght@400;700&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display title & section heading | Silkscreen | 700 (ALL CAPS) |
| Subtitle pill badge & HUD label | Silkscreen | 400 (ALL CAPS) |
| Body copy, game rules & prompts | Space Grotesk | 600 / 700 |
| Card headings & scores | Silkscreen | 700 |

Suggested sizes:

```text
Cover Title:      72-92px (ALL CAPS, Silkscreen 700, line-height 1.05)
Section Heading:  46-56px (ALL CAPS, Silkscreen 700)
Pill Subtitle:    20-24px (ALL CAPS, Silkscreen 400, inside #ffffff pill)
Body / Prompt:    24-28px (Space Grotesk 600, line-height 1.45)
Rule Card Text:   22-24px (Space Grotesk 600)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Top-Left Pixel Heart & HP Bar HUD:** Crisp stepped SVG pixel heart (`#ec3b4e`) overlapping a black-outlined white health bar partially filled with grass green (`#4ead38`), anchored cleanly in the top-left corner (`x = 48px, y = 32px`, above `.main-frame`).
- **Side-Scrolling Pixel Horizon:** Bottom edge strip (`height: 84px`, below `y = 816px`) featuring layered `#4ead38` grass over `#6e4223` earth with crisp stepped pixel trees, red tulips, or arcade sprites tucked along the perimeter.
- **Stepped Pixel Clouds & Sparkles:** Crisp blocky white clouds (`#ffffff` with `#d6ebfb` bottom step) floating in the upper sky corners.
- **Dashed-Border Rule Cards:** White (`#ffffff`) crisp-cornered cards (`border-radius: 0`, `3px dashed #111111`, optional `6px 6px 0 rgba(17,17,17,0.18)` stepped hard shadow) for rules, steps, or prompt lists.

## Layout Rules

- **Cover (`cover-pixel-arcade`):** Centered 2-line ALL-CAPS `Silkscreen` title + crisp white pill subtitle badge over the open sky canvas, framed by stepped pixel clouds above and the grass/earth horizon below.
- **Interior rhythm:** Alternate between 3-column dashed-border rule cards, centered single-prompt game screens over a pixel foreground strip, and split host/team profile slides with a tilted hot-pink framed photo.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Even when the user provides no images (unless they explicitly opt out), proactively source 1–2 retro gaming, esports, or community-night photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Tilted hot-pink sticker frames (host portraits / event snapshots):** Frame photos inside a crisp `border-radius: 16px` container with a thick `6px solid #e83e8c` hot-pink stroke, subtle `transform: rotate(-2.5deg)`, and hard stepped shadow `6px 6px 0 #111111` (zero blur). Use `object-fit: cover` (`object-position: center 20%` for portraits).
- **Pixel-bordered media cards (screenshots / gameplay):** Use `border-radius: 0`, `4px solid #111111`, `6px 6px 0 #111111`, and `#ffffff` `8px` mat (`object-fit: contain` for UI/logos).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD2` (Dark Console):** Never switch the daytime sky-blue side-scroller into a dark neon hacker dashboard.
- **No `SD3` / `SD4`:** Separate rules with distinct dashed-border white cards or open sky spacing — never thin grey horizontal lines or tracked mono eyebrows.
- **Zero Blurry Shadows:** Every shadow must be hard-edged (`0px` blur) to match the 8-bit pixel aesthetic.
- **Readable Body Floor:** Reserve `Silkscreen` for display headings and short tags; keep body paragraphs in `Space Grotesk` (`>= 22px`) for clear projection.

## Checklist

- [ ] Is the canvas bright 16-bit sky blue (`#a9d4f5`) with crisp stepped pixel clouds and a bottom grass/earth horizon?
- [ ] Does the top-left pixel heart + HP bar stay outside `.main-frame` without colliding with live text?
- [ ] Are headlines in `Silkscreen` (`700`) and body text in `Space Grotesk` (`>= 22px`) with `#111111` ink?
- [ ] Are all borders and shadows crisp hard-edged (`0px` blur) with zero soft gradients?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
