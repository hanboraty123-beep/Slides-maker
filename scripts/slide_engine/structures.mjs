export const PRESENTATION_STRUCTURES = [
  {
    id: "problem-solution",
    number: 1,
    name: "Problem -> Solution",
    summary: "problem, causes, solution, benefits, next steps",
    signatureLayout: "problem-solution-bridge",
    bestFor: "Diagnosing a pain point, explaining root causes, and proposing a concrete fix",
    scalableBeats: ["Root Causes", "Solution Architecture", "Benefits"],
    beats: [
      { beat: "Cover", role: "cover", density: "low", layoutId: "style-cover", purpose: "Frame the presentation title and stakes" },
      { beat: "Problem & Causes", role: "thesis", density: "high", layoutId: "problem-solution-bridge", purpose: "State the core problem and trace its root causes" },
      { beat: "Solution Deep Dive", role: "thesis", density: "medium", layoutId: "editorial-thesis", purpose: "Present the proposed solution mechanism clearly" },
      { beat: "Impact & Benefits", role: "metric", density: "low", layoutId: "metric-commentary", purpose: "Highlight measurable and strategic benefits" },
      { beat: "Next Steps", role: "closing", density: "medium", layoutId: "process-ribbon", purpose: "Define concrete rollout actions, owners, and immediate milestones" },
    ],
  },
  {
    id: "comparison",
    number: 2,
    name: "Comparison",
    summary: "options side by side, pros/cons, verdict",
    signatureLayout: "comparison-verdict",
    bestFor: "Evaluating 2-3 competing tools, vendors, strategies, or trade-offs to pick a winner",
    scalableBeats: ["Evaluation Criteria", "Individual Option Deep Dives"],
    beats: [
      { beat: "Cover", role: "cover", density: "low", layoutId: "style-cover", purpose: "Introduce the decision context and contenders" },
      { beat: "Options Side by Side", role: "comparison", density: "high", layoutId: "comparison-bands", purpose: "Lay out the competing options across shared criteria" },
      { beat: "Key Differentiator", role: "thesis", density: "medium", layoutId: "editorial-thesis", purpose: "Isolate the decisive trade-off that separates the winner" },
      { beat: "Pros / Cons & Verdict", role: "comparison", density: "high", layoutId: "comparison-verdict", purpose: "Weigh trade-offs directly and state the recommended verdict" },
      { beat: "Rollout Implications", role: "closing", density: "medium", layoutId: "ledger-columns", purpose: "Summarize decision rationale and rollout actions" },
    ],
  },
  {
    id: "pitch-proposal",
    number: 3,
    name: "Pitch / Proposal",
    summary: "idea, why it matters, plan, ask",
    signatureLayout: "pitch-canvas",
    bestFor: "Persuading investors, leadership, or clients to fund, approve, or back a new initiative",
    scalableBeats: ["Market Urgency", "Solution/Product", "Traction/Metrics", "Execution Plan"],
    beats: [
      { beat: "Cover", role: "cover", density: "low", layoutId: "style-cover", purpose: "Hook the audience with the proposal title and positioning" },
      { beat: "The Pitch Canvas", role: "thesis", density: "high", layoutId: "pitch-canvas", purpose: "Articulate the core idea, urgency, plan overview, and the ask" },
      { beat: "Proof / Why Now", role: "metric", density: "low", layoutId: "metric-commentary", purpose: "Back the proposal with decisive market or traction proof" },
      { beat: "Execution Plan", role: "chronology", density: "medium", layoutId: "process-ribbon", purpose: "Outline phased milestones, scope, and delivery path" },
      { beat: "The Ask & Commitment", role: "closing", density: "medium", layoutId: "manifesto-wall", purpose: "State the exact decision, budget, or support requested" },
    ],
  },
  {
    id: "informative-explainer",
    number: 4,
    name: "Informative / Explainer",
    summary: "topic, key points, examples, summary",
    signatureLayout: "explainer-breakdown",
    bestFor: "Teaching a concept, explaining how something works, or giving a broad topic overview",
    scalableBeats: ["Key Pillars", "Real-World Examples", "How It Works"],
    beats: [
      { beat: "Cover", role: "cover", density: "low", layoutId: "style-cover", purpose: "Introduce the topic and audience promise" },
      { beat: "Topic & Key Points", role: "synthesis", density: "high", layoutId: "explainer-breakdown", purpose: "Break the topic into clear, digestible pillars" },
      { beat: "Core Concept Deep Dive", role: "thesis", density: "medium", layoutId: "editorial-thesis", purpose: "Explain how the central mechanism works" },
      { beat: "Real-World Examples", role: "synthesis", density: "high", layoutId: "card-constellation", purpose: "Ground abstract points in concrete real-world examples" },
      { beat: "Key Takeaways", role: "closing", density: "medium", layoutId: "manifesto-wall", purpose: "Reinforce the core takeaways the audience should remember" },
    ],
  },
  {
    id: "how-to-tutorial",
    number: 5,
    name: "How-to / Tutorial",
    summary: "goal, steps in order, tips",
    signatureLayout: "tutorial-steps",
    bestFor: "Actionable, hands-on instructions where the audience must execute steps themselves",
    scalableBeats: ["Individual Steps / Worked Examples", "Common Pitfalls"],
    beats: [
      { beat: "Cover", role: "cover", density: "low", layoutId: "style-cover", purpose: "State the skill or outcome the tutorial teaches" },
      { beat: "Goal & Prerequisites", role: "thesis", density: "medium", layoutId: "editorial-thesis", purpose: "Define the target end-state and starting requirements" },
      { beat: "Steps in Order", role: "chronology", density: "high", layoutId: "tutorial-steps", purpose: "Walk through each ordered step cleanly with practical tips" },
      { beat: "Worked Example / Tips", role: "closing", density: "medium", layoutId: "ledger-columns", purpose: "Highlight common pitfalls, best practices, and quick recap" },
    ],
  },
  {
    id: "process-timeline",
    number: 6,
    name: "Process / Timeline",
    summary: "stages or history in order",
    signatureLayout: "timeline-stages",
    bestFor: "Chronological history, product roadmaps, phased rollouts, or lifecycle stages",
    scalableBeats: ["Era / Phase Deep Dives", "Key Milestones"],
    beats: [
      { beat: "Cover", role: "cover", density: "low", layoutId: "style-cover", purpose: "Frame the process arc or historical span" },
      { beat: "Stages / History in Order", role: "chronology", density: "medium", layoutId: "timeline-stages", purpose: "Present sequential phases, dates, or milestones in order" },
      { beat: "Key Inflection Point", role: "chronology", density: "low", layoutId: "story-rail", purpose: "Zoom into pivotal transitions or critical handoffs" },
      { beat: "Outlook / Summary", role: "closing", density: "medium", layoutId: "manifesto-wall", purpose: "Summarize where the process leads next" },
    ],
  },
  {
    id: "cause-effect",
    number: 7,
    name: "Cause and Effect",
    summary: "what happened, why, what follows",
    signatureLayout: "cause-effect-flow",
    bestFor: "Post-mortems, market shifts, scientific/policy analysis, or chain-reaction dynamics",
    scalableBeats: ["Root Triggers", "Causal Evidence", "Second-Order Effects"],
    beats: [
      { beat: "Cover", role: "cover", density: "low", layoutId: "style-cover", purpose: "Frame the event or phenomenon under analysis" },
      { beat: "Causal Chain", role: "thesis", density: "medium", layoutId: "cause-effect-flow", purpose: "Connect the trigger, underlying causes, and downstream effects" },
      { beat: "Supporting Evidence", role: "metric", density: "low", layoutId: "evidence-quote", purpose: "Back the causal chain with concrete facts or indicators" },
      { beat: "Implications & Response", role: "closing", density: "medium", layoutId: "ledger-columns", purpose: "Translate downstream effects into clear takeaways or actions" },
    ],
  },
  {
    id: "demo-showcase",
    number: 8,
    name: "Demo / Product showcase",
    summary: "what it is, features, walkthrough",
    signatureLayout: "demo-walkthrough",
    bestFor: "Launching a product, feature release, or live/guided walkthrough of capabilities",
    scalableBeats: ["Feature Spotlights", "User Workflows", "Use Cases"],
    beats: [
      { beat: "Cover", role: "cover", density: "low", layoutId: "style-cover", purpose: "Introduce the product or release with strong visual positioning" },
      { beat: "What It Is & Features", role: "synthesis", density: "high", layoutId: "demo-walkthrough", purpose: "Show the product core alongside standout features and flow" },
      { beat: "Guided Walkthrough", role: "chronology", density: "medium", layoutId: "process-ribbon", purpose: "Step through the user workflow from entry to outcome" },
      { beat: "Proof / Impact", role: "metric", density: "low", layoutId: "metric-commentary", purpose: "Highlight benchmark, speed gain, or customer validation" },
      { beat: "Adoption & Next Steps", role: "closing", density: "medium", layoutId: "manifesto-wall", purpose: "Close with adoption path, availability, or key value pillars" },
    ],
  },
  {
    id: "data-statistics",
    number: 9,
    name: "Data / Statistics",
    summary: "big numbers, charts, takeaways",
    signatureLayout: "data-brief",
    bestFor: "Metrics-led briefings, survey findings, quarterly KPIs, or research numbers",
    scalableBeats: ["Segment Breakdowns", "Trend Charts", "Outliers"],
    beats: [
      { beat: "Cover", role: "cover", density: "low", layoutId: "style-cover", purpose: "Set the scope, timeframe, and analytical lens" },
      { beat: "Big Numbers & Charts", role: "metric", density: "high", layoutId: "data-brief", purpose: "Anchor the slide with headline KPIs, chart visuals, and takeaways" },
      { beat: "Deep-Dive Metric", role: "metric", density: "low", layoutId: "metric-commentary", purpose: "Isolate the single most decisive figure with commentary" },
      { beat: "Decision Implications", role: "closing", density: "medium", layoutId: "ledger-columns", purpose: "Distill the numbers into clear decisions and actions" },
    ],
  },
  {
    id: "case-study",
    number: 10,
    name: "Case study",
    summary: "background, challenge, action, result",
    signatureLayout: "case-study-arc",
    bestFor: "Proving past impact through a real customer, campaign, or historical story",
    scalableBeats: ["Context/Constraints", "Execution Steps", "Before/After Metrics"],
    beats: [
      { beat: "Cover", role: "cover", density: "low", layoutId: "style-cover", purpose: "Introduce the client, subject, and headline outcome" },
      { beat: "Background & Challenge", role: "thesis", density: "medium", layoutId: "editorial-thesis", purpose: "Establish context, constraints, and the core problem faced" },
      { beat: "Action & Result", role: "synthesis", density: "high", layoutId: "case-study-arc", purpose: "Connect background, challenge, intervention, and measurable result" },
      { beat: "Impact Spotlight", role: "metric", density: "low", layoutId: "evidence-quote", purpose: "Spotlight customer voice or before/after delta" },
      { beat: "Repeatable Playbook", role: "closing", density: "medium", layoutId: "manifesto-wall", purpose: "Capture repeatable insights for future initiatives" },
    ],
  },
  {
    id: "project-report",
    number: 11,
    name: "Project report",
    summary: "goal, method, results, conclusion",
    signatureLayout: "project-report-grid",
    bestFor: "Retrospective team/academic updates summarizing what was built, tested, and achieved",
    scalableBeats: ["Workstream Progress", "Findings & Metrics", "Risk Log"],
    beats: [
      { beat: "Cover", role: "cover", density: "low", layoutId: "style-cover", purpose: "Present project title, period, team, and executive status" },
      { beat: "Executive Report Grid", role: "thesis", density: "high", layoutId: "project-report-grid", purpose: "Lay out objectives, methodology, key results, and conclusion" },
      { beat: "Results & Metrics", role: "metric", density: "low", layoutId: "metric-commentary", purpose: "Spotlight quantitative outcomes against target goals" },
      { beat: "Conclusion & Next Phase", role: "closing", density: "medium", layoutId: "ledger-columns", purpose: "Deliver final assessment, lessons learned, and next phase" },
    ],
  },
  {
    id: "executive-briefing",
    number: 12,
    name: "Executive Briefing",
    summary: "answer first, supporting pillars, risks, decision",
    signatureLayout: "executive-pyramid",
    bestFor: "Top-down leadership/board memos using the Pyramid Principle (conclusion up front)",
    scalableBeats: ["Supporting Argument Deep Dives", "Scenario/Risk Analysis"],
    beats: [
      { beat: "Cover", role: "cover", density: "low", layoutId: "style-cover", purpose: "Frame the strategic question, audience, and date" },
      { beat: "Answer First — Pyramid Summary", role: "thesis", density: "high", layoutId: "executive-pyramid", purpose: "State the governing recommendation, 3 supporting pillars, and decision needed" },
      { beat: "Key Proof Point", role: "metric", density: "low", layoutId: "metric-commentary", purpose: "Spotlight the decisive financial or operational proof point" },
      { beat: "Risks & Mitigations", role: "comparison", density: "medium", layoutId: "ledger-columns", purpose: "Pair top execution risks with concrete mitigations" },
      { beat: "Decision & Ownership", role: "closing", density: "medium", layoutId: "process-ribbon", purpose: "Specify exact approval needed, owners, and 30/60/90-day milestones" },
    ],
  },
];

export const STRUCTURE_LAYOUT_IDS = [
  ...PRESENTATION_STRUCTURES.map((s) => s.signatureLayout),
  "section-divider",
];

export function listStructures() {
  return PRESENTATION_STRUCTURES;
}

export function getStructureById(query) {
  if (query == null) return null;
  const normalized = String(query).trim().toLowerCase();
  return (
    PRESENTATION_STRUCTURES.find(
      (item) =>
        item.id === normalized ||
        String(item.number) === normalized ||
        item.name.toLowerCase() === normalized,
    ) ?? null
  );
}

export function getStructureSlideSequence(query, style = null) {
  const structure = getStructureById(query);
  if (!structure) return null;
  return structure.beats.map((beat) => ({
    ...beat,
    layoutId: beat.layoutId === "style-cover" ? (style?.coverPrototype ?? "hero-cover") : beat.layoutId,
  }));
}

export function getScaledStructureSequence(query, targetCount = 5, style = null) {
  const structure = getStructureById(query);
  if (!structure) return null;
  const base = getStructureSlideSequence(query, style);
  const count = Math.max(base.length, Number(targetCount) || base.length);
  if (count <= base.length) return base;

  const cover = base[0];
  const closing = base[base.length - 1];
  const middle = base.slice(1, -1);
  const expandable = structure.scalableBeats || ["Deep Dive"];
  const extraNeeded = count - base.length;
  const dividerBudget = count >= 10 ? Math.min(3, Math.floor((count - 2) / 4)) : 0;
  const expansionCycle = [
    { role: "thesis", density: "medium", layoutId: "editorial-thesis" },
    { role: "metric", density: "low", layoutId: "metric-commentary" },
    { role: "synthesis", density: "high", layoutId: "card-constellation" },
    { role: "chronology", density: "medium", layoutId: "process-ribbon" },
    { role: "comparison", density: "medium", layoutId: "ledger-columns" },
  ];

  const expandedMiddle = [...middle];
  let dividersAdded = 0;
  for (let i = 0; i < extraNeeded; i++) {
    const shouldInsertDivider =
      dividerBudget > dividersAdded && (i === 0 || (i > 0 && i % 3 === 0));
    if (shouldInsertDivider) {
      dividersAdded++;
      expandedMiddle.push({
        beat: `Act ${dividersAdded + 1} — ${expandable[(dividersAdded - 1) % expandable.length]}`,
        role: "divider",
        density: "low",
        layoutId: "section-divider",
        purpose: "Chapter transition breather separating major acts",
      });
    } else {
      const topic = expandable[i % expandable.length];
      const prev = expandedMiddle[expandedMiddle.length - 1];
      const rotated = [
        ...expansionCycle.slice(i % expansionCycle.length),
        ...expansionCycle.slice(0, i % expansionCycle.length),
      ];
      const candidate =
        rotated.find(
          (c) =>
            c.layoutId !== prev?.layoutId &&
            !(prev?.density === "high" && c.density === "high"),
        ) ?? rotated[0];
      expandedMiddle.push({
        beat: `${topic} (Deep Dive ${i + 1})`,
        ...candidate,
        purpose: `Focused expansion of ${topic}`,
      });
    }
  }

  return [cover, ...expandedMiddle, closing];
}
