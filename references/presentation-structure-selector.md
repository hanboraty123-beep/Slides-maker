# Presentation Structure Selector

Use this file **after** [`theme-selector.md`](./theme-selector.md) and [`style-selector.md`](./style-selector.md) as Step 3 of the slide creation flow:

`Theme -> Style -> Presentation Structure`

## When to Apply Presentation Structure

- **Without page-by-page Markdown (or without a specified structure):** Present **all 11 structures** below via the interactive multiple-choice question tool and wait for their choice, always highlighting **1–2 best fits** for their topic with `(Recommended)` placed first while keeping all 11 selectable. Build the slide sequence and layouts directly from the chosen structure's beat sequence below.
- **With user-provided page-by-page Markdown (`Page 1`, `Page 2`, ...):** Follow the user's Markdown page structure instead of reorganizing their pages. Still use the dedicated structure layouts in [`layout-prototypes.md`](./layout-prototypes.md) whenever a slide's content matches one of those structures.

## Available Presentation Structures

| # | Structure | Flow / Beats | Dedicated Layout Prototype |
|---|---|---|---|
| 1 | **Problem -> Solution** (`problem-solution`) | problem, causes, solution, benefits, next steps | `problem-solution-bridge` |
| 2 | **Comparison** (`comparison`) | options side by side, pros/cons, verdict | `comparison-verdict` |
| 3 | **Pitch / Proposal** (`pitch-proposal`) | idea, why it matters, plan, ask | `pitch-canvas` |
| 4 | **Informative / Explainer** (`informative-explainer`) | topic, key points, examples, summary | `explainer-breakdown` |
| 5 | **How-to / Tutorial** (`how-to-tutorial`) | goal, steps in order, tips | `tutorial-steps` |
| 6 | **Process / Timeline** (`process-timeline`) | stages or history in order | `timeline-stages` |
| 7 | **Cause and Effect** (`cause-effect`) | what happened, why, what follows | `cause-effect-flow` |
| 8 | **Demo / Product showcase** (`demo-showcase`) | what it is, features, walkthrough | `demo-walkthrough` |
| 9 | **Data / Statistics** (`data-statistics`) | big numbers, charts, takeaways | `data-brief` |
| 10 | **Case study** (`case-study`) | background, challenge, action, result | `case-study-arc` |
| 11 | **Project report** (`project-report`) | goal, method, results, conclusion | `project-report-grid` |

## Default Slide-by-Slide Beat Sequences

When generating a deck without user-provided `Page 1 / Page 2` Markdown, follow the chosen structure's beat sequence (expand multi-part beats into additional slides if the user's topic needs more depth, while never repeating the same layout prototype on consecutive slides):

1. **Problem -> Solution**
   - Slide 1 (`Cover`): Style-specific cover prototype — title & context.
   - Slide 2 (`Problem & Causes`): `problem-solution-bridge` — core problem, root causes, and bridge to the solution.
   - Slide 3 (`Solution`): `editorial-thesis` — clear articulation of the proposed solution.
   - Slide 4 (`Benefits`): `card-constellation` — measurable and strategic benefits.
   - Slide 5 (`Next Steps`): `manifesto-wall` — concrete actions, owners, and immediate milestones.
2. **Comparison**
   - Slide 1 (`Cover`): Style-specific cover prototype — decision context & options.
   - Slide 2 (`Options Side by Side`): `comparison-bands` — competing options across shared criteria.
   - Slide 3 (`Pros / Cons & Verdict`): `comparison-verdict` — direct pros/cons columns + bottom Verdict bar.
   - Slide 4 (`Closing Recommendation`): `ledger-columns` — decision rationale & rollout implications.
3. **Pitch / Proposal**
   - Slide 1 (`Cover`): Style-specific cover prototype — proposal title & positioning.
   - Slide 2 (`Idea & Why It Matters`): `pitch-canvas` — core idea, urgency, plan overview, and the ask.
   - Slide 3 (`Execution Plan`): `process-ribbon` — phased milestones, scope, and delivery path.
   - Slide 4 (`The Ask`): `manifesto-wall` — exact decision, budget, or support requested.
4. **Informative / Explainer**
   - Slide 1 (`Cover`): Style-specific cover prototype — topic & audience promise.
   - Slide 2 (`Topic & Key Points`): `explainer-breakdown` — core pillars, concrete examples, and summary bar.
   - Slide 3 (`Examples`): `card-constellation` — deep-dive real-world examples.
   - Slide 4 (`Summary`): `manifesto-wall` — key takeaways to remember.
5. **How-to / Tutorial**
   - Slide 1 (`Cover`): Style-specific cover prototype — skill or outcome taught.
   - Slide 2 (`Goal & Prerequisites`): `editorial-thesis` — target end-state & requirements.
   - Slide 3 (`Steps in Order`): `tutorial-steps` — goal strip + ordered step cards + tips bar.
   - Slide 4 (`Tips & Recap`): `ledger-columns` — common pitfalls, best practices, and recap.
6. **Process / Timeline**
   - Slide 1 (`Cover`): Style-specific cover prototype — process arc or historical span.
   - Slide 2 (`Stages / History in Order`): `timeline-stages` — sequential phases or dates in order.
   - Slide 3 (`Key Inflection / Detail`): `offset-timeline` — pivotal transitions or critical handoffs.
   - Slide 4 (`Outlook / Summary`): `manifesto-wall` — where the process leads next.
7. **Cause and Effect**
   - Slide 1 (`Cover`): Style-specific cover prototype — event or phenomenon under analysis.
   - Slide 2 (`What Happened -> Why -> What Follows`): `cause-effect-flow` — 3-stage causal chain.
   - Slide 3 (`Supporting Evidence`): `evidence-quote` — concrete facts or indicators backing the chain.
   - Slide 4 (`Implications / Response`): `ledger-columns` — downstream takeaways or actions.
8. **Demo / Product showcase**
   - Slide 1 (`Cover`): Style-specific cover prototype — product or release positioning.
   - Slide 2 (`What It Is & Features`): `demo-walkthrough` — product hero block + features + walkthrough steps.
   - Slide 3 (`Guided Walkthrough`): `process-ribbon` — step-by-step user flow from entry to outcome.
   - Slide 4 (`Call to Action / Summary`): `manifesto-wall` — adoption path, availability, or value pillars.
9. **Data / Statistics**
   - Slide 1 (`Cover`): Style-specific cover prototype — scope, timeframe, and analytical lens.
   - Slide 2 (`Big Numbers & Charts`): `data-brief` — headline KPIs + horizontal bar chart + takeaways.
   - Slide 3 (`Deep-Dive Metric`): `metric-commentary` — single decisive figure with commentary.
   - Slide 4 (`Key Takeaways`): `ledger-columns` — decisions and strategic implications.
10. **Case study**
    - Slide 1 (`Cover`): Style-specific cover prototype — client/subject and headline outcome.
    - Slide 2 (`Background & Challenge`): `editorial-thesis` — context, constraints, and core problem.
    - Slide 3 (`Action & Result`): `case-study-arc` — 4-beat arc from background & challenge to action & hero result.
    - Slide 4 (`Lessons & Takeaways`): `manifesto-wall` — repeatable insights for future work.
11. **Project report**
    - Slide 1 (`Cover`): Style-specific cover prototype — project title, period, team, and status.
    - Slide 2 (`Goal, Method, Results, Conclusion`): `project-report-grid` — structured 2×2 executive summary.
    - Slide 3 (`Results & Metrics`): `metric-commentary` — quantitative outcomes against target goals.
    - Slide 4 (`Conclusion & Next Phase`): `ledger-columns` — final assessment, lessons, and next phase.

## Cross-Agent Interactive Quiz Shape (Mandatory)

When asking the user to pick a presentation structure (Step 3 of 3):

- Use the host agent's **interactive multiple-choice question tool** (`ask_question` in Antigravity, `AskUserQuestion` in Claude Code, or a clean numbered list `1.`–`11.` in Codex / ChatGPT / plain-text chat).
- **Always highlight 1–2 recommended structures** for the user's topic by prefixing them with `(Recommended)` and placing them **first** in the options list.
- **Respect the host picker tool's per-page option limit** so every option stays numbered and nothing is clipped:
  - **Antigravity (`ask_question`, max 9):** Page 1 shows 8 structures (with 1–2 `(Recommended)` first) + option `9: More structures (show remaining 3) →`; Page 2 shows the remaining 3 + `← Back to Page 1`.
  - **Claude Code (`AskUserQuestion`, max 4):** Show 3 structures + option `4: More structures →` per page (with `← Back` on subsequent pages).
  - **Codex / ChatGPT / plain-text fallback:** Show all 11 structures as a clean numbered list (`1.`–`11.`) with the 1–2 `(Recommended)` picks first so the user can reply with a single number or name.
- Use this concise option format:
  - `(Recommended) Structure Name — short flow/beats (e.g., what it is, features, walkthrough)`
  - `Structure Name — short flow/beats (e.g., problem, causes, solution, benefits, next steps)`
