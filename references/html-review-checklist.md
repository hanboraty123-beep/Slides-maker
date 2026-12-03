# HTML Review Checklist

Use this file after generating HTML and before delivering any slide.

## Mandatory Second Pass

Review every slide as if it will be projected in a room.
If rendering tools are available, inspect the rendered result rather than trusting source code alone.

## Checklist

- No headline, label, body text, number, or caption overlaps another element.
- No text is clipped by the slide edge, masked by decoration, or trapped inside a panel that is too small.
- Text sizes still work for presentation, especially on body copy and labels.
  - Body text is at least `22px`.
  - Labels, captions, and footnotes are at least `16px`.
  - Support copy (kickers, taglines) is at least `18px`.
  - Table header cells are at least `20px`.
  - Table body cells are at least `18px`.
  - Page numbers in chrome zones may be as small as `14px`; no other content in the main area goes below `16px`.
- Line breaks feel intentional; no awkward orphaned words or cramped lines.
- Decorative shapes support the composition instead of fighting with the content.
- Tables or dense comparisons have been redesigned for slide readability when possible.
- Cards and panels have enough padding.
- Alignment and spacing feel deliberate, not accidental.
- The slide still matches the selected style after readability fixes.
- All primary content (headlines, body, cards, panels, metrics) is inside `.main-frame` (`top: 108px` to `bottom: 804px`).
- Top reserved zone (`0-96px`) is empty by default; only include header text when the user explicitly provides deck/brand header metadata or requests chrome. Never print internal style names.
- Bottom reserved zone (`804-900px`) is empty by default; only include small footer text when the user provides sources, citations, footnotes, or requests page numbers. Never print internal layout IDs.
- Content does not overflow `.main-frame`. If it does, split the slide or rebuild the hierarchy instead of expanding the frame.
- The slide still clearly belongs to the chosen style family after revisions.
- Decorative dividers, rules, and accent lines do not visually collide with nearby text.
- On geometry-sensitive slides, box sizes, connector positions, and relative layout proportions still match the intended structure.
- If the slide is exported, the HTML view, rendered PNG, and final PPT page still present the same geometry without visible stretching.
- If the slide includes images (user-provided or internet-sourced):
  - Every `<img>` resolves locally from `./assets/` (no broken hotlinks, no watermarks, `naturalWidth > 0`).
  - Photos use `object-fit: cover` without stretching or slicing off faces; logos/UI screenshots use `object-fit: contain`.
  - Framing, corners, borders, shadows, and color treatment strictly obey the chosen style's `## Image Treatment` section in `styles/<Theme>/<style-name>.md`.
  - Live text stays legible (`>= 4.5:1` contrast) on solid style-native surfaces rather than colliding with busy photo regions.
- Text remains the first readable layer; diagrams, boxes, ornaments, and background graphics must not collapse into the copy.

## Failure Handling

If any item fails:

1. Revise the HTML.
2. Re-check the slide.
3. Only deliver once the revised version passes.

Repo pipeline note:

- The shared engine validates HTML before PNG and PPT export.
- Post-render audit is a second gate, not the first time failures should be discovered.
