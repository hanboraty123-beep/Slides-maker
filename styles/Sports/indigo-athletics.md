# Indigo Athletics

> **Theme:** `Sports` · **Reference Template:** https://www.canva.com/templates/EAG3y4U0AKM/

## Visual Identity & Material World

- **Best for:** Multi-sport programs, athletic department pitches, fitness brand presentations, and sports education decks.
- **Material lineage:** Crisp white athletic poster with soft periwinkle corner sweeps, bold royal-indigo & crimson callout blocks, and geometric asterisk markers.
- **Signature motifs:** Asymmetric left-text / right-visual split; smooth periwinkle corner sweeps; bold red asterisk (`*`) markers and 4-circle (`oooo`) hollow progress accents; flat rounded `#3D4AB0` and `#C63D3E` content blocks.

## Color System (WCAG AA Verified)

- **Canvas:** #FFFFFF (Crisp White) with #D6D8F8 / #ECEDFC (Soft Lavender-Periwinkle organic corner sweeps)
- **Surfaces:** #3D4AB0 (Royal Indigo-Purple rounded callout slabs), #C63D3E (Crimson Red highlight cards), #F2F3FD (Pale Periwinkle panels)
- **Ink / Typography:** #1E2460 (Deep Indigo Ink on white/lavender — 13.4:1), #FFFFFF (on `#3D4AB0` and `#C63D3E` — >= 5.1:1)
- **Accents:** #3D4AB0 (Royal Indigo), #C93B3B (Crimson Red), #E56B24 (Burnt Orange), #7EC9BE (Teal-Mint)
- **Contrast Floor:** `#1E2460` on `#FFFFFF` (`13.4:1`), `#FFFFFF` on `#3D4AB0` (`7.3:1`), `#FFFFFF` on `#C63D3E` (`5.1:1`).

## Typography

- **Display / Slide Headlines:** 'Plus Jakarta Sans' (800, bold geometric display sans) paired with 'Barlow Condensed' (700 italic for subtitles) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (500/700, crisp clean sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, high-quality, non-watermarked dynamic multi-sport, athlete training, or stadium photos locally in `./outputs/html/assets/` even when the user provides none. Frame photos in `border-radius: 24px` containers with a `3px solid #111111` bold outline and zero drop shadow (`object-fit: cover`; `object-position: center 20%` for portraits).
- **Logos, Charts & UI Screenshots:** Place league logos, training schedules, and performance charts inside `#FFFFFF` containers bordered with `2.5px solid #3D4AB0` (`16px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **No Generic AI Purple Gradients:** Keep `#3D4AB0` royal indigo, `#C63D3E` crimson, and `#D6D8F8` periwinkle 100% flat opaque fills with zero blur.
- **No `K2` Identical 3-Card Clones:** Alternate between white asymmetric splits, solid indigo/crimson callout slabs, and clean 2-column layouts.
- **No `SD3` Hairline Dividers:** Use solid colored blocks and `oooo` dot motifs instead of faint grey lines.

## Checklist

- [ ] Are all palette tokens faithful to **Indigo Athletics** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
