# Why Designs Look Like AI

> Distilled from [`funboy322/avoid-ai-design`](https://github.com/funboy322/avoid-ai-design) (v0.5.0).

---

## 1. The Core Cause: Statistical Regression to the Median

AI models do not "choose" purple gradients, Inter, or three identical cards. Trained on a decade of Tailwind tutorials, shadcn starters, and GitHub templates, models regress to the **visual average** of that corpus.

- **A tell is not "this color or font is ugly."** It is evidence of a **default nobody chose**.
- **The fix is never just swapping tokens** (indigo → teal, Inter → Space Grotesk). The fix is replacing defaults with **subject-driven decisions**.

---

## 2. The Three Orders of AI Default

Designers and model vendors (Anthropic & OpenAI) now recognize that AI sameness happens in waves — every "escape" from an old cliché becomes the next cliché:

### First Order: The Classic "AI Slop" Median (P0 — anyone recognizes it)
- Purple/indigo-to-blue diagonal gradients (`from-indigo-500 to-purple-600`)
- `bg-clip-text` gradient headline text
- Inter or system sans-serif everywhere with no display pairing
- Centered hero (pill badge + centered H1 + centered subhead + 2 centered buttons) over 3 identical icon-topped feature cards
- Untouched shadcn/ui or Tailwind starter defaults (`zinc`/`slate`, default `--radius`, Lucide icons in rounded tinted squares)

### Second Order: The "Tasteful AI" Escape (P1 — designers & devs spot it instantly)
Once people prompted AI to *"avoid purple gradients and look editorial/designed"*, models converged on a **second set of recognizable clusters**:
1. **The "Claude Look" (`SD1`):** Warm cream/parchment background (`#F4F1EA`) + terracotta/rust/vermilion accent (`#D97757`) + high-contrast serif display.
2. **Dark Console (`SD2`):** Near-black ground (`#0B0B0B`–`#111`) + a single acid-green or vermilion accent + monospace labels.
3. **Broadsheet Cosplay & Reflexive Hairline Dividers (`SD3`):** Thin `1px`/`2px` horizontal divider lines (`border-top`, `border-bottom`, `<hr>`) stamped mechanically between every stacked highlight, agenda item, list entry, or grid cell to separate information — plus `0px` dense newspaper columns on products that aren't publications. Prefer generous whitespace, alignment, and typographic hierarchy to separate items; reserve rules strictly for real data tables, chart baselines, or a single intentional structural separator.
4. **The SaaS Card Kit (`K2`):** Identical rounded cards (`rounded-2xl shadow-lg`) or identical `1px` grey boxes wrapping every single piece of content.
5. **Template Chrome (`SD4`):** Tracked-out ALL-CAPS eyebrows above every heading, `A · B · C` middle-dot metadata, `WORD — fragment` labels, monospace used for decorative micro-labels, unnecessary header/footer chrome text (such as internal style names, layout IDs, or filler running heads when no source or citation is needed), and `→` arrows stapled onto every button/link.
6. **Instant-Emphasis Tricks (`SD5`, `SD6`):** Coloring or italicizing *one word* in a headline for faux hierarchy (`"Build *faster*"`), and putting decorative `01 / 02 / 03` numerals on lists that aren't actually sequences.
7. **Vendor-Named Escapes (`SD9`, `C10`, `C11`):** Dark blue/slate (`#0f172a`), brown/espresso + orange, plain beige/sand, **one-note palettes** (everything tinted from one single hue family so it looks "safe"), and blurred background orbs/bokeh blobs (`blur-3xl`).

### Third Order (Emerging): The "Handmade Anti-AI" Reflex
- Paper grain, hand-drawn type, and scrapbook textures applied blindly *"to look human"* even when the subject has nothing to do with print or craft.

---

## 3. Stacking vs. Single Hits

A single pattern on an otherwise intentional design is rarely a problem. **AI-ness is a stack:**
- In a 2026 audit of 120 AI-built pages, **57 had 6 or more distinct tells** and only 20 had 2 or fewer.
- Example: One accented headline word on a bespoke page is a minor stylistic choice. **Cream/terracotta (`SD1`) + ALL-CAPS mono eyebrows (`SD4`) + one accented headline word (`SD5`) + decorative `01/02/03` (`SD6`)** together immediately screams *"generated template."*

---

## 4. Two Distinct Failure Modes: Slop vs. Drift

1. **Slop (Convergence):** Every *different* project looks the same because it falls back to the training median.
2. **Design-System Drift (`X1`, Divergence):** Inside a *single* multi-page product or deck, Page 2 drifts away from Page 1 (different fonts, renamed tokens, shifting spacing/nav/colors) because the model regenerates from scratch instead of obeying a locked contract (`DESIGN.md`).

> **Rule of thumb:** Vary **across** projects; stay strictly consistent **within** one project.

---

## 5. How to Escape Both Orders (The 5 Grounding Questions)

Never pick a style from a menu before understanding the subject. Answer these first:
1. **What is it, and for whom?** (Concrete subject, audience, primary job.)
2. **What is its world made of?** (Real materials, textures, tools, places, era.)
3. **What does its world already print?** (Signage, packaging, manuals, receipts, maps, labels — type and color should come from here.)
4. **What is the most characteristic thing in that world?** (Open with it directly, not a generic hero.)
5. **What would a competitor's template do?** (Whatever that is, it's the default — do something else on purpose.)

### The 4 Success Tests
Passing an automated anti-slop scanner is **necessary but not sufficient**. A real design must be:
1. **Justified** — every move traces back to the subject.
2. **Coherent** — type, palette, layout, and one signature detail reinforce each other (spend boldness in *one* place).
3. **Not a second-order default** — ask *"Would I have arrived here for any similar topic?"* If yes, revise.
4. **Consistent** — shares one locked token contract across every page/slide.
5. **Domain-Alive (No Bare Geometric Placeholders)** — never strip recognizable domain visuals (e.g., coins, piggy banks, safes, stock charts for Finance; basketball seams, hoops, soccer pentagons, pitch markings, shuttlecocks, chess pieces for Sports) down to empty colored circles or generic KPI boxes, and never reuse the same stock photo across multiple thumbnails or slides.
