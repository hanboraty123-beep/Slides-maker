# Emerald Fine Dining

> **Theme:** `Foods` · **Reference Template:** https://www.canva.com/templates/EAHb4ubiq5Y/

## Visual Identity & Material World

- **Best for:** Fine-dining restaurant pitches, Michelin/tasting-menu concepts, luxury hospitality proposals, and wine-and-culinary investor decks.
- **Material lineage:** Deep forest-emerald luxury dining folio with antique-gold hairline rules, lotus crest watermarks, editorial serif numerals, and moody low-key plated photography.
- **Signature motifs:** Deep `#0E261F` emerald ground, oversized tone-on-tone lotus/crest corner watermarks, small `#C6A363` gold crest emblem, extended corner-cross gold photo borders, and crisp white vertical bar charts.

## Color System (WCAG AA Verified)

- **Canvas:** #0E261F (Deep Forest Emerald)
- **Surfaces:** #163229 (Subtle Tonal Emerald Panels & Watermarks)
- **Ink / Typography:** #EFE7D6 (Warm Ivory Cream — 12.8:1 on emerald), #FFFFFF (Data Bars & Numerals — 15.6:1)
- **Accents:** #C6A363 (Antique Gold — hairline rules, crests & indices), #EFE7D6 (Ivory)
- **Contrast Floor:** `#EFE7D6` on `#0E261F` (`12.8:1`), `#C6A363` on `#0E261F` (`6.7:1`), `#FFFFFF` on `#163229` (`13.6:1`).

## Typography

- **Display / Slide Headlines:** 'Cormorant Garamond' (600/700, high-contrast luxury editorial serif ALL-CAPS with generous tracking) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500, refined light sans for body & uppercase captions, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Heavy (Photo-Led):** Proactively auto-source real, non-watermarked moody fine-dining photography (plated gourmet dishes, chef plating, candlelit dining tables, sommelier pours) locally into `./outputs/html/assets/` across ~70–85% of slides. Frame photos full-bleed on cover, in 4-column editorial strips, or inside crisp `1px solid #C6A363` extended-corner-cross gold borders (`object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Render hospitality KPIs, guest-satisfaction rings, and minimalist white bar charts directly on `#0E261F` emerald with `#C6A363` antique-gold axis ticks (`object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Maintain authentic luxury-hospitality cues — antique-gold crest, extended-corner hairline frames, moody plated photography, and generous breathing room.
- **No Generic Drop Shadows or Rounded SaaS Cards:** Keep all frames razor-sharp (`border-radius: 0`), flat, and editorial.
- **Restrained Gold:** Use `#C6A363` strictly for crests, rules, and indices — never flood large backgrounds in metallic gradients.

## Checklist

- [ ] Are all palette tokens faithful to **Emerald Fine Dining** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Heavy (Photo-Led)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
