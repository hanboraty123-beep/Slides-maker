# Ukiyo Vermilion

> **Theme:** `Culture-Religion` · **Reference Template:** https://www.canva.com/templates/EAGfRuh3WYY/

## Visual Identity & Material World

- **Best for:** Japanese company profiles, traditional-craft brand decks, cultural-heritage briefings, and architectural design talks.
- **Material lineage:** Refined warm rice-paper woodblock editorial framed by *seigaiha* patterned corner clouds, vermilion rising sun discs, indigo slate silhouettes, and 3-arch *ukiyo-e* triptych frames.
- **Signature motifs:** Warm `#FAF7EE` rice-paper canvas, corner *seigaiha* (concentric wave) clouds in `#305273` indigo, `#D13B3E` vermilion rising sun disc, pagoda/torii silhouettes, red stamp seal (`hanko`), and 3-arch vertical *ukiyo-e* frames.

## Color System (WCAG AA Verified)

- **Canvas:** #FAF7EE (Warm Rice-Paper Ivory)
- **Surfaces:** #FAF7EE (Unboxed Open Rice Paper) and #E8ECEE (Soft Slate-Tinted Arched Panels)
- **Ink / Typography:** #2D2D2D (Charcoal Ink Body — 12.7:1 on ivory), #C02E31 (Vermilion Red Headings — 5.1:1), #305273 (Indigo Slate — 7.6:1)
- **Accents:** #D13B3E (Vermilion Torii Red), #305273 (Indigo Slate Blue)
- **Contrast Floor:** `#2D2D2D` on `#FAF7EE` (`12.7:1`), `#C02E31` on `#FAF7EE` (`5.1:1`), `#305273` on `#FAF7EE` (`7.6:1`).

## Typography

- **Display / Slide Headlines:** 'Montserrat' (800, heavy bold ALL-CAPS geometric sans display) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'Lora' (400/500, classic regular editorial serif body, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, high-quality, non-watermarked Japanese pagoda, Kyoto street, or serene temple-garden photos locally in `./outputs/html/assets/` even when the user provides none. Mask photos inside tall 3-arch *ukiyo-e* window frames (`border-radius: 999px 999px 0 0`, `border: 2px solid #305273`, `object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Keep corporate timelines and milestones clean on open `#FAF7EE` rice paper with `#D13B3E` vermilion node dots and `#305273` indigo connectors (`object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Include authentic *seigaiha* patterned corner clouds, vermilion rising sun, red *hanko* square stamp seal, and arched woodblock framing — never generic red-and-blue corporate blocks.
- **Unboxed Paper Discipline:** Avoid enclosing every paragraph in grey boxes; let the `#FAF7EE` rice-paper canvas breathe.
- **Contrast Floor:** Use `#C02E31` deep vermilion (`5.1:1`) for red headings on ivory.

## Checklist

- [ ] Are all palette tokens faithful to **Ukiyo Vermilion** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
