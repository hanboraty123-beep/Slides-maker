# Safe Zone

## Safe Zone Geometry

Slide canvas: `1600 x 900 px`

```text
┌──────────────────────────────────────┐ y=0
│  Top Reserved Zone (0 – 96px)        │
│  Empty by default                    │
├──────────────────────────────────────┤ y=108 (content starts)
│                                      │
│          Main Content Area           │
│          (108px – 804px)             │
│          Height: 696px               │
│                                      │
├──────────────────────────────────────┤ y=804 (content ends)
│  Bottom Reserved Zone (804 – 900px)  │
│  Empty unless sources/notes needed   │
└──────────────────────────────────────┘ y=900
```

Left and right edges are controlled by `--edge`, usually between `92px` and `108px` depending on style.

## Chrome Display Strategy

- By default (`chrome=none`), **omit `.chrome-top` and `.chrome-bottom` on all slides** so the top and bottom safe zones stay clean.
- Only add small text in the bottom safe zone (`.chrome-bottom`, `bottom: 24px`) when the user provides real **sources, citations, footnotes, or copyright/brand footers**, or explicitly asks for slide numbers.
- Only add small text in the top safe zone (`.chrome-top`, `top: 28px`) when the user explicitly provides deck/section header metadata or requests header chrome.
- **Never print internal style names** (e.g. `Style D / Bauhaus Geometry`) or **internal layout IDs** (e.g. `cover-bauhaus-frame`) in chrome zones on real decks.
- Every slide keeps the same safe-zone boundaries regardless of whether chrome text is shown: `.main-frame` always stays at `top: 108px` to `bottom: 96px` (`y=108` to `y=804`).

## Chrome Modes

- `none`: omit chrome labels on all slides. **This is the default.** (Still allow user-provided source/footnote lines in `.chrome-bottom` on slides that need them.)
- `bookend`: show optional user/deck chrome on cover and closing slides only.
- `all`: show optional user/deck chrome on every slide.

Regardless of mode, the safe-zone geometry does not change.

## CSS Reference

```css
/* Optional chrome labels — omit by default; only include for user-provided sources/footnotes or explicit chrome requests */
.chrome-top {
  position: absolute;
  left: var(--edge, 96px);
  right: var(--edge, 96px);
  top: 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
  color: var(--muted, #999);
  z-index: 2;
}
.chrome-bottom {
  position: absolute;
  left: var(--edge, 96px);
  right: var(--edge, 96px);
  bottom: 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
  color: var(--muted, #999);
  z-index: 2;
}

/* Main content frame — ALWAYS present on every slide */
.main-frame {
  position: absolute;
  left: var(--edge, 96px);
  right: var(--edge, 96px);
  top: 108px;
  bottom: 96px;
  z-index: 3;
}
```

## Self-Check Rules

- All primary content must live inside `.main-frame`.
- Outside `.main-frame`, only decorative elements and allowed chrome labels may appear.
- If content overflows `.main-frame`, do not enlarge the frame.
  - Reduce content.
  - Split the slide.
  - Rebuild hierarchy.
- Decorative elements may extend into reserved zones, but they must not carry readable body text.
