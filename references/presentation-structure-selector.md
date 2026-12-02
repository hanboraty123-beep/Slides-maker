# Presentation Structure Selector

Use this file **after** [`theme-selector.md`](./theme-selector.md) and [`style-selector.md`](./style-selector.md) as Step 3 of the slide creation flow:

`Theme -> Style -> Presentation Structure`

## When to Apply Presentation Structure

- **Without page-by-page Markdown (or without a specified structure):** Present **all 12 structures** below via the interactive multiple-choice question tool and wait for their choice, always highlighting **1–2 best fits** for their topic with `(Recommended)` placed first while keeping all 12 selectable. Build the slide sequence and layouts directly from the chosen structure's beat sequence and scaling rules below.
- **With user-provided page-by-page Markdown (`Page 1`, `Page 2`, ...):** Follow the user's Markdown page structure instead of reorganizing their pages. Still use the dedicated structure layouts in [`layout-prototypes.md`](./layout-prototypes.md) whenever a slide's content matches one of those structures.

## Available Presentation Structures (12)

| # | Structure | Flow / Beats | Dedicated Layout Prototype | Best For / Recommend When |
|---|---|---|---|---|
| 1 | **Problem -> Solution** (`problem-solution`) | problem, causes, solution, benefits, next steps | `problem-solution-bridge` | Diagnosing a pain point, explaining root causes, and proposing a concrete fix |
| 2 | **Comparison** (`comparison`) | options side by side, pros/cons, verdict | `comparison-verdict` | Evaluating 2–3 competing tools, vendors, strategies, or trade-offs to pick a winner |
| 3 | **Pitch / Proposal** (`pitch-proposal`) | idea, why it matters, plan, ask | `pitch-canvas` | Persuading investors, leadership, or clients to fund, approve, or back a new initiative |
| 4 | **Informative / Explainer** (`informative-explainer`) | topic, key points, examples, summary | `explainer-breakdown` | Teaching a concept, explaining how something works, or giving a broad topic overview |
| 5 | **How-to / Tutorial** (`how-to-tutorial`) | goal, steps in order, tips | `tutorial-steps` | Actionable, hands-on instructions where the audience must execute steps themselves |
| 6 | **Process / Timeline** (`process-timeline`) | stages or history in order | `timeline-stages` | Chronological history, product roadmaps, phased rollouts, or lifecycle stages |
| 7 | **Cause and Effect** (`cause-effect`) | what happened, why, what follows | `cause-effect-flow` | Post-mortems, market shifts, scientific/policy analysis, or chain-reaction dynamics |
| 8 | **Demo / Product showcase** (`demo-showcase`) | what it is, features, walkthrough | `demo-walkthrough` | Launching a product, feature release, or live/guided walkthrough of capabilities |
| 9 | **Data / Statistics** (`data-statistics`) | big numbers, charts, takeaways | `data-brief` | Metrics-led briefings, survey findings, quarterly KPIs, or research numbers |
| 10 | **Case study** (`case-study`) | background, challenge, action, result | `case-study-arc` | Proving past impact through a real customer, campaign, or historical story |
| 11 | **Project report** (`project-report`) | goal, method, results, conclusion | `project-report-grid` | Retrospective team/academic updates summarizing what was built, tested, and achieved |
| 12 | **Executive Briefing** (`executive-briefing`) | answer first, supporting pillars, risks, decision | `executive-pyramid` | Top-down leadership/board memos using the Pyramid Principle (conclusion up front) |

## Disambiguation Rules (Before Recommending)

Use these boundaries so Step 3 recommendations are crisp and non-overlapping:
- **Diagnose & fix an existing pain** → `Problem -> Solution`; **Sell a new opportunity + budget/ask** → `Pitch / Proposal`; **Answer-first board decision** → `Executive Briefing`.
- **Hands-on steps the viewer will perform** → `How-to / Tutorial`; **Historical arc, roadmap, or system stages** → `Process / Timeline`.
- **External proof / customer story** → `Case study`; **Internal retrospective status & methodology** → `Project report`; **Numbers/charts lead the narrative** → `Data / Statistics`.
- **Broad "explain X" prompt with no specific goal** → `Informative / Explainer` (pair with `Process / Timeline` or `Comparison` as 2nd recommendation when the topic naturally splits by era or type).

## Multi-Size Scaling & Pacing Rules (4 to 15+ Slides)

Every structure scales cleanly across three deck sizes without cramming text below typography minimums:

| Tier | Slide Count | How to Scale | Chapter Dividers (`section-divider`) |
|---|---|---|---|
| **Short** | **4–5 slides** | Follow the default beat sequence 1:1 (default when no count is given on a narrow topic). | None |
| **Standard** | **7–9 slides** | Expand the structure's **Scalable Beats** into 2–3 focused slides each (1 idea, pillar, or metric per slide). | Optional (at most 1 mid-deck breather) |
| **Deep-Dive** | **10–15+ slides** | Use the **3-Act Blueprint** below; expand every multi-part beat into dedicated single-focus slides. | **Required** (1 per 4–5 content slides; max 3 total) |

### 3-Act Blueprint (for 10–15+ Slide Decks)
- **Act 1 — Setup / Framing (~20–25% of slides):** Cover + Context/Overview/Stakes *(or Answer First for Executive Briefing)*.
- **Act 2 — Core Evidence / Deep Dives (~55–60% of slides):** 2–3 focused chapters separated by `section-divider` breathers, expanding the structure's Scalable Beats (1 pillar, option, step, metric, or example per slide).
- **Act 3 — Synthesis & Action (~15–20% of slides):** Verdict, Implications, Rollout Plan, or Decision Needed.

### Storyline & Visual Rhythm Rules (Mandatory)
- **Horizontal Storyline Test (Action Titles):** Beat names below (`Problem & Causes`, `Execution Plan`, `Benefits`) are structural roles, **not** literal slide titles. Write every content slide's `<h1>` headline as a concrete claim or takeaway (e.g., *"Manual Handoffs Cost 14 Hours Per Week"*, not *"Key Problems"*) so reading slide titles 1→N tells the entire story.
- **No Dead-End Closings:** Never end on a blank `"Thank You / Q&A"` slide unless explicitly requested — always close with a concrete takeaway, decision, or next-step commitment.
- **Density Alternation:** Every layout has a visual density tier — **Low / Breather** (`cover`, `section-divider`, `evidence-quote`, `metric-commentary`, `story-rail`), **Medium / Structured** (`editorial-thesis`, `process-ribbon`, `timeline-stages`, `offset-timeline`, `cause-effect-flow`, `manifesto-wall`, `ledger-columns`), or **High / Analytical** (`problem-solution-bridge`, `comparison-verdict`, `pitch-canvas`, `explainer-breakdown`, `tutorial-steps`, `demo-walkthrough`, `data-brief`, `case-study-arc`, `project-report-grid`, `executive-pyramid`, `card-constellation`, `comparison-bands`, `chronology-matrix`). **Never place 2 High-density slides back-to-back**, and **never repeat the same layout prototype on consecutive slides**.

## Default Slide-by-Slide Beat Sequences & Scalable Beats

1. **Problem -> Solution** *(Scalable beats: Root Causes, Solution Architecture, Benefits)*
   - Slide 1 (`Cover`): Style-specific cover — title & stakes.
   - Slide 2 (`Problem & Causes`): `problem-solution-bridge` *(High)* — core problem, root causes, and bridge to solution.
   - Slide 3 (`Solution Deep Dive`): `editorial-thesis` *(Medium)* — clear articulation of the proposed mechanism.
   - Slide 4 (`Impact & Benefits`): `metric-commentary` *(Low)* or `card-constellation` *(High)* — measurable value created.
   - Slide 5 (`Next Steps`): `process-ribbon` *(Medium)* — concrete rollout actions, owners, and immediate milestones.
2. **Comparison** *(Scalable beats: Evaluation Criteria, Individual Option Deep Dives)*
   - Slide 1 (`Cover`): Style-specific cover — decision context & contenders.
   - Slide 2 (`Options Side by Side`): `comparison-bands` *(High)* — competing options across shared criteria.
   - Slide 3 (`Key Differentiator`): `editorial-thesis` *(Medium)* — the decisive trade-off that separates the winner.
   - Slide 4 (`Pros / Cons & Verdict`): `comparison-verdict` *(High)* — direct pros/cons columns + bottom Verdict bar.
   - Slide 5 (`Rollout Implications`): `ledger-columns` *(Medium)* — decision rationale and next actions.
3. **Pitch / Proposal** *(Scalable beats: Market Urgency, Solution/Product, Traction/Metrics, Execution Plan)*
   - Slide 1 (`Cover`): Style-specific cover — proposal title & positioning.
   - Slide 2 (`The Pitch Canvas`): `pitch-canvas` *(High)* — core idea, urgency, plan overview, and the ask.
   - Slide 3 (`Proof / Why Now`): `metric-commentary` *(Low)* or `evidence-quote` *(Low)* — decisive market or traction proof.
   - Slide 4 (`Execution Plan`): `process-ribbon` *(Medium)* — phased milestones, scope, and delivery path.
   - Slide 5 (`The Ask & Commitment`): `manifesto-wall` *(Medium)* — exact decision, budget, or support requested.
4. **Informative / Explainer** *(Scalable beats: Key Pillars, Real-World Examples, How It Works)*
   - Slide 1 (`Cover`): Style-specific cover — topic & audience promise.
   - Slide 2 (`Topic & Key Points`): `explainer-breakdown` *(High)* — core pillars, concrete examples, and summary bar.
   - Slide 3 (`Core Concept Deep Dive`): `editorial-thesis` *(Medium)* — how the central mechanism works.
   - Slide 4 (`Real-World Examples`): `card-constellation` *(High)* — concrete cases grounding the topic.
   - Slide 5 (`Key Takeaways`): `manifesto-wall` *(Medium)* — memorable closing synthesis.
5. **How-to / Tutorial** *(Scalable beats: Individual Steps / Worked Examples, Common Pitfalls)*
   - Slide 1 (`Cover`): Style-specific cover — skill or outcome taught.
   - Slide 2 (`Goal & Prerequisites`): `editorial-thesis` *(Medium)* — target end-state and starting requirements.
   - Slide 3 (`Steps in Order`): `tutorial-steps` *(High)* — goal strip + ordered step cards + tips bar.
   - Slide 4 (`Worked Example / Tips`): `ledger-columns` *(Medium)* — common pitfalls, best practices, and recap.
6. **Process / Timeline** *(Scalable beats: Era / Phase Deep Dives, Key Milestones)*
   - Slide 1 (`Cover`): Style-specific cover — process arc or historical span.
   - Slide 2 (`Stages / History in Order`): `timeline-stages` *(Medium)* — sequential phases or dates in order.
   - Slide 3 (`Key Inflection Point`): `offset-timeline` *(Medium)* or `story-rail` *(Low)* — pivotal transitions or critical handoffs.
   - Slide 4 (`Outlook / Summary`): `manifesto-wall` *(Medium)* — where the process leads next.
7. **Cause and Effect** *(Scalable beats: Root Triggers, Causal Evidence, Second-Order Effects)*
   - Slide 1 (`Cover`): Style-specific cover — event or phenomenon under analysis.
   - Slide 2 (`Causal Chain`): `cause-effect-flow` *(Medium)* — What Happened -> Why -> What Follows.
   - Slide 3 (`Supporting Evidence`): `evidence-quote` *(Low)* — concrete facts or indicators backing the chain.
   - Slide 4 (`Implications & Response`): `ledger-columns` *(Medium)* — downstream takeaways or actions.
8. **Demo / Product showcase** *(Scalable beats: Feature Spotlights, User Workflows, Use Cases)*
   - Slide 1 (`Cover`): Style-specific cover — product or release positioning.
   - Slide 2 (`What It Is & Features`): `demo-walkthrough` *(High)* — product hero block + features + walkthrough steps.
   - Slide 3 (`Guided Walkthrough`): `process-ribbon` *(Medium)* — step-by-step user flow from entry to outcome.
   - Slide 4 (`Proof / Impact`): `metric-commentary` *(Low)* — benchmark, speed gain, or customer validation.
   - Slide 5 (`Adoption & Next Steps`): `manifesto-wall` *(Medium)* — availability, rollout path, or value pillars.
9. **Data / Statistics** *(Scalable beats: Segment Breakdowns, Trend Charts, Outliers)*
   - Slide 1 (`Cover`): Style-specific cover — scope, timeframe, and analytical lens.
   - Slide 2 (`Big Numbers & Charts`): `data-brief` *(High)* — headline KPIs + horizontal bar chart + takeaways.
   - Slide 3 (`Deep-Dive Metric`): `metric-commentary` *(Low)* — single decisive figure with commentary.
   - Slide 4 (`Decision Implications`): `ledger-columns` *(Medium)* — translate numbers into concrete actions.
10. **Case study** *(Scalable beats: Context/Constraints, Execution Steps, Before/After Metrics)*
    - Slide 1 (`Cover`): Style-specific cover — client/subject and headline outcome.
    - Slide 2 (`Background & Challenge`): `editorial-thesis` *(Medium)* — context, constraints, and core problem.
    - Slide 3 (`Action & Result`): `case-study-arc` *(High)* — 4-beat arc from challenge to action & hero result.
    - Slide 4 (`Impact Spotlight`): `evidence-quote` *(Low)* or `metric-commentary` *(Low)* — customer voice or before/after delta.
    - Slide 5 (`Repeatable Playbook`): `manifesto-wall` *(Medium)* — lessons and reusable takeaways.
11. **Project report** *(Scalable beats: Workstream Progress, Findings & Metrics, Risk Log)*
    - Slide 1 (`Cover`): Style-specific cover — project title, period, team, and status.
    - Slide 2 (`Executive Report Grid`): `project-report-grid` *(High)* — structured 2×2 Goal, Method, Results, Conclusion.
    - Slide 3 (`Results & Metrics`): `metric-commentary` *(Low)* — quantitative outcomes against target goals.
    - Slide 4 (`Conclusion & Next Phase`): `ledger-columns` *(Medium)* — final assessment, lessons learned, and next phase.
12. **Executive Briefing** *(Scalable beats: Supporting Argument Deep Dives, Scenario/Risk Analysis)*
    - Slide 1 (`Cover`): Style-specific cover — strategic question, audience, and date.
    - Slide 2 (`Answer First — Pyramid Summary`): `executive-pyramid` *(High)* — governing recommendation on top + 3 supporting pillars + risk/decision strip.
    - Slide 3 (`Key Proof Point`): `metric-commentary` *(Low)* — the single financial or operational number proving the recommendation.
    - Slide 4 (`Risks & Mitigations`): `comparison-bands` *(Medium)* or `ledger-columns` *(Medium)* — top risks paired with concrete mitigations.
    - Slide 5 (`Decision & Ownership`): `process-ribbon` *(Medium)* — exact approval needed, owners, and 30/60/90-day milestones.

## Cross-Agent Interactive Quiz Shape (Mandatory)

When asking the user to pick a presentation structure (Step 3 of 3):

- Use the host agent's **interactive multiple-choice question tool** (`ask_question` in Antigravity, `AskUserQuestion` in Claude Code, or a clean numbered list `1.`–`12.` in Codex / ChatGPT / plain-text chat).
- **Always highlight 1–2 recommended structures** for the user's topic by prefixing them with `(Recommended)` and placing them **first** in the options list.
- **Respect the host picker tool's per-page option limit** so every option stays numbered and nothing is clipped:
  - **Antigravity (`ask_question`, max 9):** Page 1 shows 8 structures (with 1–2 `(Recommended)` first) + option `9: More structures (show remaining 4) →`; Page 2 shows the remaining 4 + `← Back to Page 1`.
  - **Claude Code (`AskUserQuestion`, max 4):** Show 3 structures + option `4: More structures →` per page (with `← Back` on subsequent pages).
  - **Codex / ChatGPT / plain-text fallback:** Show all 12 structures as a clean numbered list (`1.`–`12.`) with the 1–2 `(Recommended)` picks first so the user can reply with a single number or name.
- Use this concise option format:
  - `(Recommended) Structure Name — short flow/beats (e.g., answer first, supporting pillars, risks, decision)`
  - `Structure Name — short flow/beats (e.g., problem, causes, solution, benefits, next steps)`
