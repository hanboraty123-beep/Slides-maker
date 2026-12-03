# Bento Social

## Overview

Generate playful, pop-editorial social media and digital campaign decks structured by crisp `1.5px solid #111111` Bento panel grids dividing warm cream (`#fcf9f4`), butter yellow (`#f8e9ae`), soft blush pink (`#f7c6c7`), and pastel sage (`#cbe0a8`) quadrants, accented by vivid hot-magenta (`#ff2e93`) social badges, black dot-matrix clusters, overlapping hollow circle rings, bold rounded geometric display (`Plus Jakarta Sans` / `Fredoka`), and rounded creator/lifestyle photography.

## Design Philosophy

- **Crisp 1.5px Bento quadrant architecture:** Divide every slide cleanly into 2 or 3 flat pastel zones (warm cream, butter yellow, blush pink, or pastel sage) separated by razor-sharp `1.5px solid #111111` structural grid lines — never floating grey SaaS boxes (`K2`).
- **Pop-editorial social accents:** Punctuate the calm pastel quadrants with one high-energy vivid hot-magenta (`#ff2e93`) signal color (circular thumbs-up badges, smartphone frames, CTA icons), bright smiley yellow (`#ffe135`), neat `2×6` black dot clusters, and overlapping hollow rings (`OOOOOO`).
- **Creator photography + comic-line energy:** Pair vibrant, contemporary lifestyle/mobile-workspace photography inside `border-radius: 16px` frames with crisp black-and-white pop-line vector accents (megaphones, speech bubbles, smartphones).
- **Ink-black clarity across every pastel:** Keep all headlines and body copy solid `#111111` ink on cream, butter yellow, blush pink, and pastel sage (`>= 11:1` contrast everywhere).

## Visual Reference

Think of social-media marketing strategies, influencer & creator campaign pitches, viral content playbooks, paid-social proposals, and brand engagement decks.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 0px outer grid (live text inside each Bento cell respects >= 64px inner margin and safe-zone breathing room)
```

## Color System

```css
--bg: #fcf9f4;            /* warm cream primary Bento cell fill */
--fg: #111111;            /* crisp ink-black headlines, body copy & grid borders (18.1:1 on #fcf9f4) */
--accent: #ff2e93;        /* vivid hot-magenta social badges & highlight frames */
--accent2: #f8e9ae;       /* pastel butter-yellow feature quadrant (#111111 ink: 15.6:1) */
--muted: #3d3d3d;         /* dark charcoal secondary copy (10.3:1 on #fcf9f4) */
--panel: #f7c6c7;         /* soft blush-pink footer bar & card quadrant (#111111 ink: 12.6:1) */
--panel-strong: #cbe0a8;  /* pastel sage-lime quadrant & highlight band (#111111 ink: 13.7:1) */
--line: #111111;          /* crisp 1.5px structural Bento panel divider */
```

Forbidden:
- gradients, blurred drop shadows, or glassmorphism (`K3`)
- dark-mode console themes (`SD2`)
- white text on pastel cream, yellow, pink, or sage (always use `#111111` ink on pastel fills!)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Fredoka:wght@600;700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display title & section heading | Fredoka | 700 (`#111111`, Title Case) |
| Subhead / deck eyebrow | DM Sans | 700 (`#111111`) |
| Body copy & campaign bullets | DM Sans | 400 / 500 (`>= 22px`, `#111111`) |
| Badges & labels | DM Sans | 700 |

Suggested sizes:

```text
Cover Title:      92-110px (Fredoka 700, line-height 0.98)
Section Heading:  50-62px (Fredoka 700)
Subtitle:         28-34px (DM Sans 700)
Body:             22-24px (DM Sans 400/500, line-height 1.5)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **3-Zone Black-Bordered Bento Grid:** Sharp `1.5px solid #111111` lines dividing top-left cream, top-right butter-yellow (or sage), and bottom blush-pink footer band.
- **Dot-Matrix Clusters & Overlapping Hollow Rings:** Neat `2×6` and `1×5` solid `#111111` dot grids paired with 6 overlapping `1.5px` hollow circles (`OOOOOO`).
- **Hot-Magenta Circular Badges & Social Pop Art:** Crisp `#ff2e93` circular thumbs-up/heart badges overlapping grid intersections, plus black-outlined smartphone/megaphone pop-line vectors.

## Layout Rules

- **Cover (`cover-bento-social`):** 3-zone Bento grid — top-left warm cream cell (bold `Fredoka` title, subhead, dot clusters & overlapping rings), top-right butter-yellow cell (vivid magenta-framed smartphone/social graphic or creator photo + pop badges), and full-width bottom blush-pink footer bar centered with a `#ff2e93` circular thumbs-up badge.
- **Interior rhythm:** Alternate between left-cream / right-photo splits with lime bottom bands, top-wide-photo / bottom-2-column splits, 3-column pastel-tinted core-elements grids, and lime-green analytics splits.
- Keep all live text well-padded inside its Bento quadrants with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Heavy (Photo-Led):** Even when the user provides no images (unless they explicitly opt out), proactively source 4–6 contemporary creator, smartphone, or social-lifestyle photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Photo-Led Style:** When the user does not supply images, source high-quality, non-watermarked contemporary creator, social-media workspace, smartphone, or lifestyle photography from the internet (saved locally in `./outputs/html/assets/`).
- **Rounded matted Bento frames:** Frame photography in `border-radius: 18px` containers (optional `2px solid #111111` outline, zero soft shadow) sitting cleanly inside butter-yellow, blush-pink, or sage-lime Bento cells (`object-fit: cover`; `object-position: center 20%` for portraits).
- **Logos & UI screenshots:** Place inside `#fcf9f4` or `#ffffff` rounded cards (`16px` padding, `object-fit: contain`).
- **Offline / No-Photo Fallback:** Fill the right/top Bento quadrant with bold black-outlined smartphone, megaphone, and chart pop-art vectors on `#f8e9ae` butter yellow.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD1` / `SD2`:** Crisp 1.5px black-lined pastel Bento grid + hot-magenta pop badges — never generic cream terracotta or dark console.
- **Structural Lines Only (`SD3`):** Use `1.5px solid #111111` strictly to divide major Bento quadrants, never between individual bullet points.
- **Contrast Floor:** `#111111` on `#fcf9f4` (`18.1:1`), `#f8e9ae` (`15.6:1`), `#f7c6c7` (`12.6:1`), and `#cbe0a8` (`13.7:1`).

## Checklist

- [ ] Are major slide zones divided by crisp `1.5px solid #111111` Bento borders across cream, butter-yellow, blush-pink, and sage?
- [ ] Are headlines set in `Fredoka` (`700`) paired with `DM Sans` body copy (`>= 22px`) in `#111111` ink?
- [ ] Are hot-magenta (`#ff2e93`) badges, dot clusters, and hollow rings kept crisp with zero blur?
- [ ] Are photos bright contemporary lifestyle/social shots inside `border-radius: 18px` Bento frames (using real high-quality internet photos when user supplies none)?
- [ ] Is all live text comfortably inset from borders and slide edges?
