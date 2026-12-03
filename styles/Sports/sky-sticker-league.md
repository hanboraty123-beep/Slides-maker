# Sky Sticker League

> **Theme:** `Sports` · **Reference Template:** https://www.canva.com/templates/EAGxIVSr3SI/

## Visual Identity & Material World

- **Best for:** Youth sports seminars, parenting & coaching workshops, junior league welcome decks, and school PE presentations.
- **Material lineage:** Playful pastel sky-blue poster board decorated with white-bordered die-cut sticker typography and scalloped cloud cards.
- **Signature motifs:** Centered sticker-outlined display title over a crisp `#FFFFFF` pill subtitle banner; die-cut white-rimmed sports badges around outer margins; 3-column scalloped white cloud cards topped with `#3B5FBC` numbered circles.

## Color System (WCAG AA Verified)

- **Canvas:** #C6D8EF (Pastel Sky / Periwinkle Blue)
- **Surfaces:** #FFFFFF (Crisp White pill banners & scalloped cloud cards), #3B5FBC (Cobalt numbered badge circles)
- **Ink / Typography:** #1E2738 (Deep Navy-Charcoal body ink — 10.6:1 on sky, 15.1:1 on white), #D94826 (Coral-Red display with thick `#FFFFFF` sticker outline)
- **Accents:** #EB5E3D (Coral Orange-Red), #3B5FBC (Cobalt Blue), #A6D94B (Lime Green), #F6B94E (Golden Yellow)
- **Contrast Floor:** `#1E2738` on `#C6D8EF` (`10.6:1`), `#1E2738` on `#FFFFFF` (`15.1:1`), `#FFFFFF` on `#3B5FBC` (`6.0:1`).

## Typography

- **Display / Slide Headlines:** 'Fredoka' (700, chunky ALL-CAPS rounded sticker display with crisp white stroke) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (500/700, friendly legible sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, high-quality, non-watermarked youth sports, outdoor field, or coaching photos locally in `./outputs/html/assets/` even when the user provides none. Style photos as crisp die-cut stickers (`border-radius: 24px`, `8px solid #FFFFFF` sticker border, subtle `4px 4px 0 #3B5FBC` flat offset shadow, `object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Place school/club logos, schedules, and charts inside crisp `#FFFFFF` rounded cloud cards (`20px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Contrast Guardrail:** Use `#1E2738` deep navy-charcoal for all body text on `#C6D8EF` sky blue and `#FFFFFF` cards; reserve coral `#D94826` for large chunky display titles (`>= 44px`) backed by crisp white sticker outlines.
- **No Gradients or Diffuse Shadows:** Every sticker border and badge is flat and crisp.
- **No Cramped Clutter:** Keep die-cut perimeter icons strictly outside `.main-frame`.

## Checklist

- [ ] Are all palette tokens faithful to **Sky Sticker League** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
