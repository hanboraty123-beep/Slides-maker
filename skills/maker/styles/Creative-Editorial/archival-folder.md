# Archival Folder

## Overview

Generate tactile, retro-editorial scrapbook decks modeled after physical office dossiers and magazine planning boards: a calm muted sage-grey desk surface (`#d4ddd6`), layered crimson (`#a83834`), warm manila (`#e8cca8`), and blush-pink (`#e8a8b3`) tabbed file folders, paperclipped white Polaroid prints, mid-century sage paper-cut starbursts, and ruled graph-paper strips bearing handwritten cursive titles (`Caveat`) paired with crisp editorial slab-serif (`Rokkitt`).

## Design Philosophy

- **Physical stationery desk metaphor:** Every slide rests inside a layered stack of tabbed manila (`#e8cca8`) and crimson (`#a83834`) file folders over a quiet sage-grey (`#d4ddd6`) surface so editorial plans feel tangible, curated, and human.
- **Paperclipped Polaroids + graph-paper strips:** Mount photography strictly inside crisp white Polaroid borders (`#f5f2eb`) pinned with metallic paperclips, and label sections on ruled graph-paper strips or cream insert sheets.
- **Editorial serif + handwritten charm:** Pair uppercase editorial slab-serif (`Rokkitt` 700) for mastheads and folder tabs with expressive handwritten `Caveat` for cover/section subtitles and clean `DM Sans` (`>= 22px`) for readable body copy on cream sheets.
- **Warm scrapbook rhythm:** Alternate between red-folder covers, cream-sheet + stacked-Polaroid editorial splits, 6-photo open-folder moodboards, and lined-notepad checklists.

## Visual Reference

Think of magazine editorial calendars, publishing pitch decks, brand storytelling archives, content-planning boards, and tactile creative studio dossiers.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #d4ddd6;            /* muted sage-grey studio desk backdrop */
--fg: #1e1e1e;            /* deep charcoal ink on cream/manila paper (15.2:1 on #f5f2eb) */
--accent: #a83834;        /* retro crimson file-folder red (#f5f2eb text: 5.9:1) */
--accent2: #e8cca8;       /* warm kraft/manila folder beige (#1e1e1e ink: 11.4:1) */
--muted: #4a4a46;         /* dark neutral ink for captions (7.9:1 on #f5f2eb) */
--panel: #f5f2eb;         /* off-white archival paper sheet & Polaroid mat */
--panel-strong: #a83834;  /* crimson folder foreground */
--line: #c4cec7;          /* subtle graph-paper rule on subtitle strips */
```

Supporting stationery accents:
- Dusty blush-pink folder peek `#e8a8b3`
- Sage paper-cut starburst `#c4cec7`

Forbidden:
- gradients, glassmorphism, or dark neon aesthetics (`SD2`, `K3`)
- full-bleed edge-to-edge photos without Polaroid matting (every photo in this world is a matted physical print!)
- generic SaaS grey rounded cards (`K2`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=DM+Sans:wght@400;500;600&family=Rokkitt:wght@600;700;800&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display masthead & folder headers | Rokkitt | 700 / 800 (ALL CAPS, `#1e1e1e`) |
| Handwritten graph-strip subtitle | Caveat | 700 (Title Case, `#1e1e1e`) |
| Body copy & checklist text | DM Sans | 400 / 500 (`>= 22px`, `#1e1e1e`) |
| Tab labels & dates | Rokkitt | 700 (UPPERCASE) |

Suggested sizes:

```text
Cover Masthead:   52-64px (ALL CAPS, Rokkitt 800, inside Polaroid bottom caption)
Graph Strip Sub:  48-58px (Caveat 700, on ruled graph-paper strip)
Section Heading:  48-58px (Rokkitt 700)
Body:             22-24px (DM Sans 400/500, line-height 1.5)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Layered Tabbed File Folders:** Stacked manila (`#e8cca8`), blush (`#e8a8b3`), and crimson (`#a83834`) rounded-corner folders with top/side index tabs resting on `#d4ddd6` sage grey.
- **Paperclipped Polaroid Prints:** Crisp `#f5f2eb` Polaroid frame (`padding: 20px 20px 64px`) clipped at top-center by a clean silver wire paperclip.
- **Ruled Graph-Paper Subtitle Strip & Sage Starbursts:** Horizontal `#f5f2eb` strip ruled with fine `14px` `#c4cec7` graph lines, accented by flat `#c4cec7` mid-century 8-point and 16-ray paper-cut starbursts.

## Layout Rules

- **Cover (`cover-archival-folder`):** Muted sage-grey desk holding a layered stack of manila/blush folders fronted by a large crimson (`#a83834`) tabbed folder; centered paperclipped Polaroid hero photo with masthead caption, flanked by sage starbursts, above a ruled graph-paper strip carrying the handwritten subtitle.
- **Interior rhythm:** Alternate between open-folder cream narrative sheets + stacked Polaroids, 2×3 tilted Polaroid moodboards, and left-photo + right lined-notepad numbered checklists.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Heavy (Photo-Led):** Even when the user provides no images (unless they explicitly opt out), proactively source 4–6 warm retro desk, publishing, or editorial lifestyle photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Photo-Led Style:** When the user does not supply images, source high-quality, non-watermarked warm retro/editorial desk, lifestyle, or subject-matched photography from the internet (saved locally in `./outputs/html/assets/`).
- **Matted Polaroid prints:** Always frame photographs inside `#f5f2eb` Polaroid mats (`padding: 16px 16px 52px`, `border-radius: 0`, subtle `0 6px 16px rgba(30,30,30,0.16)` paper shadow, optional `-2deg` to `2deg` tilt) pinned with a silver paperclip. Use `object-fit: cover` (`object-position: center 20%` for portraits).
- **Logos & UI screenshots:** Mount inside a `#f5f2eb` index card (`16px` padding, `object-fit: contain`) clipped onto the folder.
- **Offline / No-Photo Fallback:** Replace Polaroid slots with pinned `#f5f2eb` index cards featuring bold `Rokkitt` editorial quotes or checklists.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD1` / `SD2`:** Distinct sage-grey desk + crimson & manila stationery folders + Polaroid prints — never generic cream-terracotta SaaS or dark console.
- **Legibility on Paper:** Keep all body copy `#1e1e1e` on `#f5f2eb` cream sheets or `#e8cca8` manila (`>= 11.4:1`), never tiny low-contrast text on red folders.
- **Zero Fake Chrome:** Keep folder tabs purposeful (real section titles only).

## Checklist

- [ ] Is the backdrop muted sage-grey (`#d4ddd6`) layered with crimson (`#a83834`) and manila (`#e8cca8`) tabbed folders?
- [ ] Are photos matted as paperclipped `#f5f2eb` Polaroids (using real high-quality internet photos when user supplies none)?
- [ ] Are titles set in `Rokkitt` + `Caveat` on ruled graph-paper strips, with body copy in `DM Sans` (`>= 22px`)?
- [ ] Do paper-cut starbursts stay clear of live text?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
