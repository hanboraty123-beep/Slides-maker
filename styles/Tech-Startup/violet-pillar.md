# Violet Pillar

> **Theme:** `Tech-Startup` · **Reference Template:** https://www.canva.com/templates/EAHEYAHuTQ0/

## Visual Identity & Material World

- **Best for:** Seed & Series A startup pitch decks, market-sizing (TAM/SAM/SOM) presentations, and venture updates.
- **Material lineage:** Matte charcoal architectural monograph punctuated by 5 rhythmic vertical rounded-top violet pillars and subtle dot-matrix margins.
- **Signature motifs:** 5 signature vertical rounded-top violet architectural arch pillars on cover; subtle right-margin halftone dot-matrix strip; crisp pill-outlined agenda rows; circular photo mask; overlapping TAM/SAM/SOM concentric bubble charts.

## Color System (WCAG AA Verified)

- **Canvas:** #13131A (Matte Obsidian Charcoal)
- **Surfaces:** #1D1D29 (Dark Slate pill-outlined containers with `1.5px solid #4A4A5A` borders), #7C4DFF -> #2C1E5C vertical architectural pillars
- **Ink / Typography:** #FFFFFF / #E5E5EC (Crisp Off-White — >= 15.8:1), #C4B5FD (Soft Lavender numeric labels — 10.6:1)
- **Accents:** #7C4DFF (Electric Violet), #5B38C8 (Deep Indigo), #C4B5FD (Soft Lavender)
- **Contrast Floor:** `#E5E5EC` on `#13131A` (`15.8:1`), `#C4B5FD` on `#13131A` (`10.6:1`), `#FFFFFF` on `#5B38C8` (`7.9:1`).

## Typography

- **Display / Slide Headlines:** 'Plus Jakarta Sans' (800, chunky bold geometric sans) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500, clean lightweight sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, high-quality, non-watermarked architectural, urban, or founder/team photos locally in `./outputs/html/assets/` even when the user provides none. Frame photography inside crisp circular (`border-radius: 50%`) or arch-top (`border-radius: 999px 999px 16px 16px`) containers with a `2px solid #7C4DFF` rim (`object-fit: cover`; optional `grayscale(100%) contrast(1.12)` for architectural shots).
- **Logos, Charts & UI Screenshots:** Place product UI mockups and brand logos inside crisp `#1D1D29` or `#FFFFFF` rounded containers (`border-radius: 16px`, `16px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **No Generic `C11` Glow Orbs:** Keep the 5 vertical violet arch pillars crisp and architectural with clean edges — never diffuse neon clouds.
- **No Persistent Template Header Chrome (`SD4`):** Omit fake top capsule bars (`Ingoude Company`) unless the user explicitly provides branding (`chrome=none` default).
- **No `K3` Glassmorphism:** Keep `#1D1D29` pill containers solid and matte.

## Checklist

- [ ] Are all palette tokens faithful to **Violet Pillar** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
