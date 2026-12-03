# Layout Prototypes

## Content Role Classification

Classify each slide before writing HTML. Pick a layout prototype based on the slide's content role, not on habit.

| Role | Description | Typical Content | Density Tier |
|------|-------------|-----------------|--------------|
| cover | Opening or title slide | Main title, subtitle, summary, metadata | Low (Breather) |
| divider | Chapter break (8+ slide decks) | Chapter number, bold section title, 1-line transition | Low (Breather) |
| chronology | Timeline or sequence | Dated events, milestones | Medium |
| comparison | Side-by-side structure | Two or more columns, pros and cons, grouped contrasts | High |
| metric | Key-number emphasis | Big number plus supporting context | Low (Breather) |
| thesis | Core argument slide | Thesis statement plus commentary | Medium |
| synthesis | Multiple ideas combined | Cards, tags, mixed blocks | High |
| closing | Conclusion or takeaway | Pillars, final reflections | Medium |

Instruction: identify the content role for every slide first, then select a layout from the recommendation matrix.

## Layout Prototype Library

### 1. `hero-cover`

```css
.layout-root.hero-cover {
  display: grid;
  grid-template-columns: 1.08fr .92fr;
  gap: 28px;
  align-content: stretch;
}
```

Left column: eyebrow, headline, subtitle, body copy.
Right column: stacked info panels.
Use for: `cover` slides — **fallback only**. Prefer a style-specific cover prototype (see table below).

---

## Style-Specific Cover Prototypes

Each style maps to its own cover prototype with a distinct DOM skeleton. The script pipeline reads `style.coverPrototype` directly; the AI agent should select the matching prototype from this table.
The executable mapping lives in the shared slide engine manifest, while this document is the human-readable reference.

| Style | Cover Prototype | Grid / Structure |
|-------|----------------|-----------------|
| Risograph Print (`poster`) | `cover-riso-poster` | 2-col (0.65fr / 0.35fr): headline left / year + note stack right |
| Bauhaus Geometry (`geometry`) | `cover-bauhaus-frame` | 2×2 grid: meta+year / geo-block / headline / notes |
| Neo Brutalism (`brutal`) | `cover-brutal-stack` | Vertical stack: headline (104px) / 3 sticker cards / subhead |
| Memphis Pop (`playful`) | `cover-memphis-splash` | 2-col grid top / full-width badge row bottom |
| Diagonal Cobalt (`diagonal`) | `cover-diagonal-blocks` | 2-col asymmetric title + cobalt-ruled side notes / bottom metadata bar with 45° diagonal wedges |
| Seminar Geometric (`seminar`) | `cover-seminar-burst` | 2-col asymmetric grotesque title + borderless plum panels with stacked oval/flower vector burst |
| Noir Ribbon (`noir`) | `cover-noir-ribbon` | Dark matte monochrome asymmetric cover + 5×2 dot matrix & sweeping grainy chromatic ribbon |
| Grid Doodle (`scrapbook`) | `cover-doodle-notebook` | Graph-paper notebook cover framed by offset-stroked color blobs + ink-bordered pill/sticky notes |
| Cobalt Volt (`campaign`) | `cover-cobalt-volt` | Royal cobalt asymmetric cover + stacked volt ellipses, scribble underline & cool-white pill notes |
| Marine Marigold (`editorial-block`) | `cover-marine-marigold` | Deep marine navy cover + monolithic marigold headline & sharp 0px marigold vertical split |
| Marquee Game Night (`playful`) | `cover-marquee-stage` | Deep obsidian stage cover + crimson stroked title, gold-trimmed beveled ribbon plaque & marquee bulb arrows |
| Carnival Storybook (`playful`) | `cover-carnival-storybook` | Open warm-cream cover + centered bouncy DynaPuff title above flat borderless fairground horizon illustrations |
| Pixel Arcade (`playful`) | `cover-pixel-arcade` | Daytime 16-bit sky cover + top-left heart HP HUD, centered Silkscreen title, white pill badge & pixel grass/earth strip |
| Comic Trivia (`brutal`) | `cover-comic-trivia` | Flat periwinkle cover + giant white comic speech bubble, coral shadowed title & wavy yellow CTA sticker pill |
| Retro Check (`poster`) | `cover-retro-check` | Butter-cream wavy checkerboard cover + stacked coral/teal outlined slab titles, marigold ribbon & die-cut 90s stickers |
| Squiggle Pop (`campaign`) | `cover-squiggle-pop` | Royal cobalt cover + black-shadowed tubular corner squiggles, pink asterisk & right-aligned scalloped yellow title slab |
| Mint Bunting (`scrapbook`) | `cover-mint-bunting` | Pastel mint wavy checkerboard cover + top oval badge, white ink-outlined banner + hanging scroll & yellow pennant bunting |
| Blueprint Math (`playful`) | `cover-blueprint-math` | Gridded cobalt-navy cover + centered sunny-yellow DynaPuff title, angled white subtitle strip & corner STEM vectors |
| Blackboard Chalk (`scrapbook`) | `cover-blackboard-chalk` | Matte slate chalkboard cover + centered Permanent Marker title, chalk brush underline & corner 3D geometry/equations |
| Science Cloud (`seminar`) | `cover-science-cloud` | Deep slate-navy cover + bold white Montserrat title, golden presenter pill & bottom undulating ice-blue lab cloud horizon |
| Lab Binder (`scrapbook`) | `cover-lab-binder` | Off-white cover + tilted central steel-blue perforated binder sheet framed by four mint-halo outlined lab icons |
| Halftone Thesis (`editorial`) | `cover-halftone-thesis` | Cool off-white cover + monumental 2-line navy Anton title bridged by tilted steel-blue ribbon & flanking halftone dots |
| Chevron Research (`diagonal`) | `cover-chevron-research` | Pure white cover + centered light/extra-bold Poppins title inside symmetrical royal-blue wedge & orange diamond corners |
| Crimson Scholar (`minimal`) | `cover-crimson-scholar` | Pure white asymmetric split + crimson pill & heavy/light title left, stepped L-shaped rounded photo silhouette right |
| Faceted Defense (`diagonal`) | `cover-faceted-defense` | Faceted white/ice-grey cover + left layered Prussian-navy diagonal slabs, right Oswald title & golden-yellow presenter pill |
| Midnight Wave (`noir`) | `cover-midnight-wave` | Deep slate-navy left-aligned conference cover + sculptural mint-to-coral tube wave rising across bottom-right |
| Cobalt Report (`campaign`) | `cover-cobalt-report` | Vibrant cobalt cover + bottom-left white pill & Archivo Black title balanced by ink-outlined yellow/tangerine illustrations |
| Chalkboard Line (`noir`) | `cover-chalkboard-line` | Matte charcoal 50/50 split + left multicolor monoline research collage, right blush-pink Montserrat title & yellow subtitle |
| Sketchpad Research (`scrapbook`) | `cover-sketchpad-research` | Mint-tinted graph-paper cover + centered Alfa Slab One title & credits framed by continuous-line doodles & dashed arrows |
| Terracotta Atelier (`editorial`) | `cover-terracotta-atelier` | Warm cream cover + centered wide terracotta Montserrat title over forest-green architectural linework & stepped block cutout |
| Safety Orange Swiss (`editorial-block`) | `cover-safety-orange-swiss` | Alabaster Swiss split + left two-tone black/orange Anton title & right editorial portrait backed by full-height safety-orange slab |
| Lime Zine (`brutal`) | `cover-lime-zine` | 50/50 white/jet-black split + left Space Grotesk title with tilted pastel-lime stickers & right duotone editorial vector collage |
| Liquid Chrome (`noir`) | `cover-liquid-chrome` | Void-black left-aligned monumental Space Grotesk cover + sculptural metallic chrome photography filling right half |
| Torn Cerulean (`scrapbook`) | `cover-torn-cerulean` | Ripped powder-blue paper sheet over white + left navy Fredoka title, right circular torn-matted photo & bottom torn blue peaks |
| Burgundy Brief (`editorial`) | `cover-burgundy-brief` | 38/62 oatmeal/burgundy split + left clipped Polaroid workshop stack & right Pacifico + Cormorant Garamond title with gold starbursts |
| Putty Pixel (`minimal`) | `cover-putty-pixel` | Full-bleed B&W editorial portrait cover + giant centered acid-lime script & crisp 4-corner micro credits |
| Archival Folder (`scrapbook`) | `cover-archival-folder` | Sage-grey desk + layered manila/crimson tabbed folders, paperclipped Polaroid hero photo, sage starbursts & graph-paper subtitle strip |
| Signal Agency (`campaign`) | `cover-signal-agency` | Concrete off-white split + left monumental black Anton title & script subhead, right red-shadowed studio photo & signal-red splatters |
| Velvet Folio (`editorial`) | `cover-velvet-folio` | Deep crimson velvet cover + edge-to-edge light Cormorant Garamond serif title, bottom-left 3-up square contact strip & italic caption |
| Obsidian Amber (`noir`) | `cover-obsidian-amber` | Deep obsidian cover + centered white/tangerine Montserrat title, white CTA pill, bottom white arc B&W architecture & halftone dots |
| Blush Mint Pitch (`campaign`) | `cover-blush-mint-pitch` | Top flat-lay desk photo strip + lower faint-grid split pairing sketchy easel/chart doodles left with two-tone pink/charcoal title right |
| Bento Social (`playful`) | `cover-bento-social` | 1.5px black 3-zone Bento cover: cream title cell left, butter-yellow pop-social graphic right, blush-pink footer with hot-magenta badge |
| Plum Chartreuse (`campaign`) | `cover-plum-chartreuse` | Faint-grid white cover with lavender corner arcs + left plum typographic stack & right flat lavender/chartreuse analytics graphic |
| Ink Knockout (`editorial`) | `cover-ink-knockout` | Warm off-white monochrome cover + centered solid-black knockout DynaPuff title slabs, inverted presenter pill & right-edge ink line art |

**Cover whitespace rule**: the last direct live child of `.layout-root` must have its `bottom` >= 60% of `.main-frame` height. Covers that leave the lower 40% completely empty are considered a layout failure.

---

### 2. `editorial-thesis`

```css
.layout-root.editorial-thesis {
  display: grid;
  grid-template-columns: 1.08fr .92fr;
  gap: 28px;
}
```

Left column: eyebrow, headline, lead copy, thesis statement.
Right column: accent figure plus commentary panels.
Bottom area: footer copy.
Use for: `thesis` slides with a strong central claim and support.

### 3. `metric-commentary`

```css
.layout-root.metric-commentary {
  display: grid;
  grid-template-columns: 1.08fr .92fr;
  gap: 28px;
  align-items: stretch;
}
```

One side: eyebrow, headline, lead copy, bullet list.
Other side: metric card with a large number, label, and note.
Use for: `metric` slides where one number must dominate.

### 4. `comparison-bands`

```css
.layout-root.comparison-bands {
  display: grid;
  gap: 20px;
  align-content: start;
}
.band-stack {
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;
}
```

Top: header section with eyebrow, headline, lead copy.
Middle: vertically stacked band cards with heading plus bullet list.
Bottom: footer.
Use for: `comparison` slides with two or more labeled groups.

### 5. `card-constellation`

```css
.layout-root.card-constellation {
  display: grid;
  gap: 20px;
  align-content: start;
}
.mosaic-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-auto-rows: minmax(82px, auto);
  gap: 14px;
}
/* Card span variation: span-1=5col, span-2=3col, span-3=4col, span-4=6col */
```

Top: header section.
Middle: mosaic grid of cards with tag, title, and text. Let cards vary in column span.
Bottom: footer.
Use for: `synthesis` slides with 3 to 4 independent ideas.

### 6. `offset-timeline`

Full-width header on top.
Below: four equal-width milestone cards.
Offsets: `offset-2` and `offset-4` shift down `96px`; `offset-3` shifts down `44px`.
Bottom: footer.
Use for: `chronology` slides with 3 to 4 dated events.

### 7. `story-rail`

Two columns at roughly `40:60`.
Left rail: a large figure, label, and note as the visual anchor.
Right column: headline, lead copy, and a `2 x 2` card grid.
Bottom: footer.
Use for: `chronology` or `metric` slides with one dominant number plus several explanations.

### 8. `process-ribbon`

Full-width header on top.
Below: three equal-width step cards.
Each step card includes a tag, title, text, and an accent rule near the top.
Bottom: footer.
Use for: `comparison` slides with 3 to 4 ordered steps.

### 9. `evidence-quote`

Two columns at roughly `55:45`.
Left column: eyebrow, headline, oversized quote or figure, lead copy.
Right column: stacked evidence panels.
Use for: `metric` or `thesis` slides where one quote or figure leads and evidence supports it.

### 10. `chronology-matrix`

Full-width header on top.
Below: four equal-width cells in a dense chronology grid.
Each cell contains date, title, and text.
Bottom: footer.
Use for: `chronology` slides with 4 or more dated entries.

### 11. `manifesto-wall`

Full-width header on top.
Below: three equal-width pillar cards.
Each pillar contains a title and text.
Bottom: footer.
Use for: `closing` slides with 3 major takeaways.

### 12. `ledger-columns`

Full-width header on top.
Below: three equal-width ledger cards.
Each card contains a label and descriptive text.
Bottom: footer.
Use for: `thesis` or `comparison` slides with structured labeled statements.

### 13. `section-divider`

```css
.layout-root.section-divider {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 36px;
  align-items: center;
}
```

Left rail: oversized chapter numeral (`120px` accent display, e.g., `01`, `02`) + optional short act label.
Right column: bold section display title (`64px–76px`), 1-sentence narrative transition (`24px`), and optional 2–3 compact upcoming-beat tags.
Use for: `divider` breather slides between Acts on **8–15+ slide decks** (Low density).

---

## Presentation Structure Dedicated Prototypes (12 Structures)

When generating slides from one of the 12 presentation structures in [`presentation-structure-selector.md`](./presentation-structure-selector.md), build the dedicated layout prototype using the exact spatial composition below (styled with the chosen style's palette, typography, and surface treatment, and kept strictly inside `.main-frame`):

### S1. `problem-solution-bridge` (Problem -> Solution)
- **Grid:** `grid-template-rows: auto 1fr auto; gap: 18px`
- **Middle (`.ps-grid`):** `grid-template-columns: 1fr 1fr; gap: 20px` — Left column stacks **Problem** + **Root Causes**; Right column stacks **Solution** + **Benefits**.
- **Bottom (`.ps-next`):** Full-width horizontal **Next Steps** strip (`display: flex; justify-content: space-between; gap: 20px`).

### S2. `comparison-verdict` (Comparison)
- **Grid:** `grid-template-rows: auto 1fr auto; gap: 18px`
- **Middle (`.cv-options`):** 2–3 equal side-by-side Option columns (`grid-template-columns: repeat(N, minmax(0, 1fr)); gap: 18px`), each showing Option name, **Pros** list, and **Cons** list.
- **Bottom (`.cv-verdict`):** Full-width **Verdict** callout bar (`display: flex; align-items: center; gap: 20px`).

### S3. `pitch-canvas` (Pitch / Proposal)
- **Grid:** `grid-template-rows: auto 1fr auto; gap: 18px`
- **Middle (`.pitch-grid`):** `grid-template-columns: 1.05fr 0.95fr; gap: 20px` — Left column stacks **The Idea** + **Why It Matters**; Right column holds numbered **Execution Plan** steps.
- **Bottom (`.pitch-ask`):** Full-width bold **The Ask** bar (`display: flex; align-items: center; gap: 20px`).

### S4. `explainer-breakdown` (Informative / Explainer)
- **Grid:** `grid-template-rows: auto 1fr auto; gap: 18px`
- **Middle (`.exp-grid`):** `grid-template-columns: 1fr 1.15fr; gap: 20px` — Left column lists **Key Points**; Right column is a 2-column **Examples** grid (`grid-template-columns: 1fr 1fr; gap: 16px`).
- **Bottom (`.exp-summary`):** Full-width **Summary** takeaway bar.

### S5. `tutorial-steps` (How-to / Tutorial)
- **Grid:** `grid-template-rows: auto auto 1fr auto; gap: 18px`
- **Row 2 (`.tut-goal`):** Full-width **Goal** strip.
- **Row 3 (`.tut-steps-grid`):** 2–4 ordered **Step** cards (`grid-template-columns: repeat(N, minmax(0, 1fr)); gap: 16px`).
- **Row 4 (`.tut-tips`):** Full-width **Tips** callout bar with flex-wrapped tip items.

### S6. `timeline-stages` (Process / Timeline)
- **Grid:** `grid-template-rows: auto 1fr auto; gap: 18px`
- **Middle (`.ts-track`):** Full-width horizontal progression of 2–5 ordered **Stages** (`grid-template-columns: repeat(N, minmax(0, 1fr)); gap: 16px`), each with a prominent stage/date marker (`26px` accent), title, and concise description.

### S7. `cause-effect-flow` (Cause and Effect)
- **Grid:** `grid-template-rows: auto 1fr auto; gap: 18px`
- **Middle (`.ce-grid`):** 3 equal directional columns (`grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px`): **What Happened** -> **Why** -> **What Follows**.

### S8. `demo-walkthrough` (Demo / Product showcase)
- **Grid:** `grid-template-rows: auto 1fr; gap: 18px`
- **Body (`.demo-grid`):** `grid-template-columns: 0.95fr 1.05fr; gap: 20px` — Left column is the **What It Is** hero/product frame (with optional callout highlight); Right column stacks **Key Features** above a numbered **Walkthrough** sequence.

### S9. `data-brief` (Data / Statistics)
- **Grid:** `grid-template-rows: auto auto 1fr; gap: 18px`
- **Row 2 (`.db-kpis`):** 1–3 **Big Number** KPI cards (`64px` accent numerals + labels).
- **Row 3 (`.db-lower`):** `grid-template-columns: 1.15fr 0.85fr; gap: 20px` — Left holds a clean inline horizontal bar chart (or SVG chart); Right holds concise **Takeaways**.

### S10. `case-study-arc` (Case study)
- **Grid:** `grid-template-rows: auto 1fr auto; gap: 18px`
- **Middle (`.cs-grid`):** 2×2 narrative grid (`grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px`): **Background**, **Challenge**, **Action**, and **Result** (with a `56px` hero outcome figure).

### S11. `project-report-grid` (Project report)
- **Grid:** `grid-template-rows: auto 1fr; gap: 18px`
- **Body (`.pr-grid`):** 2×2 executive report grid (`grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px`): **Goal**, **Method**, **Results**, and **Conclusion**.

### S12. `executive-pyramid` (Executive Briefing)
- **Grid:** `grid-template-rows: auto auto 1fr auto; gap: 18px`
- **Row 2 (`.ep-answer`):** Full-width **Governing Recommendation / Answer First** hero banner (`28px` bold conclusion).
- **Row 3 (`.ep-pillars`):** 3 equal **Supporting Argument** columns (`grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px`), each with headline claim + proof metric/evidence.
- **Row 4 (`.ep-decision`):** Full-width **Key Risk & Decision Needed** strip (`display: grid; grid-template-columns: 1fr 1fr; gap: 20px`).

## Style To Layout Recommendation Matrix

| Style | Family | Cover | Chronology | Comparison | Metric | Thesis | Synthesis | Closing |
|-------|--------|-------|------------|------------|--------|--------|-----------|---------|
| Risograph Print | poster | cover-riso-poster | offset-timeline | comparison-bands | evidence-quote | editorial-thesis | card-constellation | manifesto-wall |
| Bauhaus Geometry | geometry | cover-bauhaus-frame | offset-timeline | comparison-bands | metric-commentary | ledger-columns | card-constellation | ledger-columns |
| Neo Brutalism | brutal | cover-brutal-stack | story-rail | comparison-bands | metric-commentary | editorial-thesis | card-constellation | manifesto-wall |
| Memphis Pop | playful | cover-memphis-splash | offset-timeline | comparison-bands | metric-commentary | editorial-thesis | card-constellation | manifesto-wall |
| Diagonal Cobalt | diagonal | cover-diagonal-blocks | chronology-matrix | ledger-columns | metric-commentary | editorial-thesis | comparison-bands | ledger-columns |
| Seminar Geometric | seminar | cover-seminar-burst | process-ribbon | comparison-bands | metric-commentary | editorial-thesis | card-constellation | manifesto-wall |
| Noir Ribbon | noir | cover-noir-ribbon | chronology-matrix | ledger-columns | metric-commentary | editorial-thesis | comparison-bands | manifesto-wall |
| Grid Doodle | scrapbook | cover-doodle-notebook | offset-timeline | comparison-bands | metric-commentary | editorial-thesis | card-constellation | manifesto-wall |
| Cobalt Volt | campaign | cover-cobalt-volt | process-ribbon | comparison-bands | metric-commentary | editorial-thesis | card-constellation | manifesto-wall |
| Marine Marigold | editorial-block | cover-marine-marigold | chronology-matrix | ledger-columns | metric-commentary | editorial-thesis | comparison-bands | ledger-columns |

## Diversity & Density Rhythm Rules

- Do not use the same layout prototype on consecutive slides.
- **Density rhythm:** Never stack 2 High-density layouts (e.g., `card-constellation`, `comparison-verdict`, `data-brief`, `project-report-grid`) back-to-back without a Low (`section-divider`, `metric-commentary`, `evidence-quote`) or Medium (`editorial-thesis`, `process-ribbon`, `ledger-columns`) breather slide in between.
- If the recommended layout was used on the previous slide, switch to another candidate that still fits the current role.
- A 10-slide deck should use at least 5 distinct layout prototypes (plus 1–2 `section-divider` breathers).
- When content is ambiguous between two roles, prefer the layout family that has not been used recently.

## Usage Steps

1. Identify the content role for each slide.
2. Look up the recommended prototype using the chosen style and role.
3. If that prototype matches the previous slide, choose another valid prototype for the same role.
4. Generate HTML according to the prototype's spatial arrangement.
5. Track used prototypes across the whole deck to preserve variety.
