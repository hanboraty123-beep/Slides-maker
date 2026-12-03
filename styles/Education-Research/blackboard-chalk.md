# Blackboard Chalk

## Overview

Generate authentic monochrome classroom and seminar decks inspired by vintage slate chalkboards: a matte charcoal blackboard canvas (`#222426`) with subtle chalk-dust depth, chalk-white (`#f5f5f3`) hand-lettered brush display headings (`Permanent Marker`), hand-drawn chalk underlines, clean readable sans-serif body copy (`Plus Jakarta Sans`), and crisp white chalk geometry/equation line art.

## Design Philosophy

- **Monochrome slate chalkboard authenticity:** Restrict the entire palette to matte chalkboard charcoal (`#222426`–`#2b2e31`), chalk white (`#f5f5f3`), and dusty slate grey (`#b5b9be`) — zero artificial neon colors or fake glossy gradients.
- **Chalk display + legible modern body:** Use expressive chalk-brush lettering (`Permanent Marker` for cover, `Caveat` for informal section headers and equations) while keeping all multi-line body copy in crisp, high-contrast `Plus Jakarta Sans` (`>= 22px`) so slides stay effortless to read on projectors.
- **Hand-drawn geometry & diagramming:** Frame slides with clean white chalk line-art 3D solids (sphere, triangular prism, cylinder), coordinate axes, circled callouts, and curved chalk arrows connecting team boxes or concepts.
- **Restrained chalk-box containers:** When grouping items (such as team members or key points), use hand-drawn white chalk outlines (`2.5px solid #f5f5f3`, transparent fill) rather than solid opaque SaaS cards.

## Visual Reference

Think of mathematics & physics lectures, student group projects, university problem-solving seminars, classroom workshops, and chalk-talk research explainers.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #222426;            /* matte slate chalkboard canvas */
--fg: #f5f5f3;            /* crisp chalk-white headings, body & line art (14.4:1 on #222426) */
--accent: #f5f5f3;        /* pure chalk stroke emphasis & brush underlines */
--accent2: #d4d7dc;       /* soft chalk-dust secondary highlight (10.6:1 on #222426) */
--muted: #b0b4ba;         /* dusty slate captions & annotations (7.4:1 on #222426) */
--panel: #2b2e31;         /* subtle raised chalkboard slate box fill */
--panel-strong: #f5f5f3;  /* inverted chalk badge fill (#222426 ink: 14.4:1) */
--line: #f5f5f3;          /* 2.5px hand-drawn chalk outline */
```

Forbidden:
- bright neon cyan/green/magenta accents (`SD2`) — keep strictly monochrome chalk-on-slate
- blurred glow orbs or glassmorphism (`C11`, `K3`)
- unreadable cursive scripts for long body paragraphs (reserve `Caveat`/`Permanent Marker` for headings and short formulas only)
- heavy artificial noise filters that wash out text contrast

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Permanent+Marker&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Cover display title | Permanent Marker | 400 (ALL CAPS) |
| Interior section heading & equations | Caveat | 700 (Title Case, `>= 54px`) |
| Body copy & bullet lists | Plus Jakarta Sans | 500 / 600 (`>= 22px`) |
| Box labels & captions | Plus Jakarta Sans | 600 |

Suggested sizes:

```text
Cover Title:      92-114px (ALL CAPS, Permanent Marker, line-height 1.02)
Section Heading:  58-70px (Caveat 700)
Subtitle:         28-34px (Plus Jakarta Sans 600)
Body:             22-25px (Plus Jakarta Sans 500, line-height 1.52)
Equation Callout: 34-44px (Caveat 700)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Chalk Brush Underline:** Bold, slightly tapered horizontal white chalk stroke beneath the cover title or key thesis.
- **Wireframe Chalk Geometry & Formulas:** Crisp white `2.5px` stroke-only inline SVG 3D solids (dashed hidden back edges on prisms and spheres), coordinate graphs, and corner formulas (`a + 0 = a`, `V = 4/3 πr³`) tucked in outer margins.
- **Branching Chalk Boxes & Curved Arrows:** Transparent `#f5f5f3`-outlined rounded boxes linked by curved chalk arrows for team roles, frameworks, and derivations.

## Layout Rules

- **Cover (`cover-blackboard-chalk`):** Centered 2-line `Permanent Marker` uppercase title + bold chalk brush underline + clean subtitle, flanked in all four corners by wireframe chalk 3D geometry and formulas.
- **Interior rhythm:** Alternate between branching chalk-box diagrams, 2-column split derivations (formula/chart right + explanation left), 3-column theory spreads, and circled-heading analysis slides.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Even when the user provides no images (unless they explicitly opt out), proactively source 1–2 curated lab, chalkboard, or real-world phenomenon photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **High-contrast monochrome or chalk-framed photos:** Frame photographs with a crisp `3px solid #f5f5f3` border (`border-radius: 6px`, zero soft shadow) and optional `filter: grayscale(100%) contrast(1.08)` for editorial cohesion (keep true color for scientific charts, biological specimens, or diagrams where color carries meaning). Use `object-fit: cover` (`object-position: center 20%` for portraits).
- **Logos & UI screenshots:** Place inside a `#f5f5f3` matted frame (`14px` padding, `object-fit: contain`) so dark marks remain legible on the charcoal slate.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD2` (Dark Console):** Zero acid-green accents, zero monospace eyebrows, zero terminal chrome — purely classroom chalkboard craft.
- **No `SD3` (Reflexive Hairline Dividers):** Separate columns with open chalkboard space or hand-drawn chalk boxes, never thin grey SaaS dividers.
- **High-Contrast Floor:** Keep chalk-white `#f5f5f3` on `#222426` (`14.4:1`) crisp and clean.

## Checklist

- [ ] Is the canvas matte slate charcoal (`#222426`) with strictly monochrome chalk-white (`#f5f5f3`) typography and line art?
- [ ] Are cover titles in `Permanent Marker`, interior headings/formulas in `Caveat`, and all body copy in `Plus Jakarta Sans` (`>= 22px`)?
- [ ] Do wireframe 3D chalk sketches stay in the perimeter corners without colliding with live text?
- [ ] Are containers transparent chalk-outlined boxes rather than opaque SaaS cards?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
