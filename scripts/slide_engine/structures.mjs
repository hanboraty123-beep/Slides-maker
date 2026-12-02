export const PRESENTATION_STRUCTURES = [
  {
    id: "problem-solution",
    number: 1,
    name: "Problem -> Solution",
    summary: "problem, causes, solution, benefits, next steps",
    signatureLayout: "problem-solution-bridge",
    beats: [
      { beat: "Cover", role: "cover", layoutId: "style-cover", purpose: "Frame the presentation title and core context" },
      { beat: "Problem & Causes", role: "thesis", layoutId: "problem-solution-bridge", purpose: "State the core problem and trace its root causes" },
      { beat: "Solution", role: "thesis", layoutId: "editorial-thesis", purpose: "Present the proposed solution clearly" },
      { beat: "Benefits", role: "synthesis", layoutId: "card-constellation", purpose: "Highlight measurable and strategic benefits" },
      { beat: "Next Steps", role: "closing", layoutId: "manifesto-wall", purpose: "Define concrete actions, owners, and immediate milestones" },
    ],
  },
  {
    id: "comparison",
    number: 2,
    name: "Comparison",
    summary: "options side by side, pros/cons, verdict",
    signatureLayout: "comparison-verdict",
    beats: [
      { beat: "Cover", role: "cover", layoutId: "style-cover", purpose: "Introduce the decision context and options being evaluated" },
      { beat: "Options Side by Side", role: "comparison", layoutId: "comparison-bands", purpose: "Lay out the competing options across shared criteria" },
      { beat: "Pros / Cons & Verdict", role: "comparison", layoutId: "comparison-verdict", purpose: "Weigh trade-offs directly and state the recommended verdict" },
      { beat: "Closing Recommendation", role: "closing", layoutId: "ledger-columns", purpose: "Summarize decision rationale and rollout implications" },
    ],
  },
  {
    id: "pitch-proposal",
    number: 3,
    name: "Pitch / Proposal",
    summary: "idea, why it matters, plan, ask",
    signatureLayout: "pitch-canvas",
    beats: [
      { beat: "Cover", role: "cover", layoutId: "style-cover", purpose: "Hook the audience with the proposal title and positioning" },
      { beat: "The Idea & Why It Matters", role: "thesis", layoutId: "pitch-canvas", purpose: "Articulate the core idea, urgency, and market/organizational relevance" },
      { beat: "Execution Plan", role: "chronology", layoutId: "process-ribbon", purpose: "Outline phased milestones, scope, and delivery path" },
      { beat: "The Ask", role: "closing", layoutId: "manifesto-wall", purpose: "State the exact decision, budget, or support requested" },
    ],
  },
  {
    id: "informative-explainer",
    number: 4,
    name: "Informative / Explainer",
    summary: "topic, key points, examples, summary",
    signatureLayout: "explainer-breakdown",
    beats: [
      { beat: "Cover", role: "cover", layoutId: "style-cover", purpose: "Introduce the topic and what the audience will understand" },
      { beat: "Topic & Key Points", role: "synthesis", layoutId: "explainer-breakdown", purpose: "Break the topic into clear, digestible pillars" },
      { beat: "Examples", role: "comparison", layoutId: "card-constellation", purpose: "Ground abstract points in concrete real-world examples" },
      { beat: "Summary", role: "closing", layoutId: "manifesto-wall", purpose: "Reinforce the core takeaways the audience should remember" },
    ],
  },
  {
    id: "how-to-tutorial",
    number: 5,
    name: "How-to / Tutorial",
    summary: "goal, steps in order, tips",
    signatureLayout: "tutorial-steps",
    beats: [
      { beat: "Cover", role: "cover", layoutId: "style-cover", purpose: "State the skill or outcome the tutorial teaches" },
      { beat: "Goal & Prerequisites", role: "thesis", layoutId: "editorial-thesis", purpose: "Define the target end-state and starting requirements" },
      { beat: "Steps in Order", role: "chronology", layoutId: "tutorial-steps", purpose: "Walk through each ordered step cleanly with practical tips" },
      { beat: "Tips & Recap", role: "closing", layoutId: "ledger-columns", purpose: "Highlight common pitfalls, best practices, and quick recap" },
    ],
  },
  {
    id: "process-timeline",
    number: 6,
    name: "Process / Timeline",
    summary: "stages or history in order",
    signatureLayout: "timeline-stages",
    beats: [
      { beat: "Cover", role: "cover", layoutId: "style-cover", purpose: "Frame the process arc or historical span" },
      { beat: "Stages / History in Order", role: "chronology", layoutId: "timeline-stages", purpose: "Present sequential phases, dates, or milestones in order" },
      { beat: "Key Inflection / Detail", role: "chronology", layoutId: "offset-timeline", purpose: "Zoom into pivotal transitions or critical handoffs" },
      { beat: "Outlook / Summary", role: "closing", layoutId: "manifesto-wall", purpose: "Summarize where the process leads next" },
    ],
  },
  {
    id: "cause-effect",
    number: 7,
    name: "Cause and Effect",
    summary: "what happened, why, what follows",
    signatureLayout: "cause-effect-flow",
    beats: [
      { beat: "Cover", role: "cover", layoutId: "style-cover", purpose: "Frame the event or phenomenon under analysis" },
      { beat: "What Happened -> Why -> What Follows", role: "thesis", layoutId: "cause-effect-flow", purpose: "Connect the trigger, underlying causes, and downstream effects" },
      { beat: "Supporting Evidence", role: "metric", layoutId: "evidence-quote", purpose: "Back the causal chain with concrete facts or indicators" },
      { beat: "Implications / Response", role: "closing", layoutId: "ledger-columns", purpose: "Translate downstream effects into clear takeaways or actions" },
    ],
  },
  {
    id: "demo-showcase",
    number: 8,
    name: "Demo / Product showcase",
    summary: "what it is, features, walkthrough",
    signatureLayout: "demo-walkthrough",
    beats: [
      { beat: "Cover", role: "cover", layoutId: "style-cover", purpose: "Introduce the product or release with strong visual positioning" },
      { beat: "What It Is & Features", role: "synthesis", layoutId: "demo-walkthrough", purpose: "Show the product core alongside standout features and flow" },
      { beat: "Guided Walkthrough", role: "chronology", layoutId: "process-ribbon", purpose: "Step through the user workflow from entry to outcome" },
      { beat: "Call to Action / Summary", role: "closing", layoutId: "manifesto-wall", purpose: "Close with adoption path, availability, or key value pillars" },
    ],
  },
  {
    id: "data-statistics",
    number: 9,
    name: "Data / Statistics",
    summary: "big numbers, charts, takeaways",
    signatureLayout: "data-brief",
    beats: [
      { beat: "Cover", role: "cover", layoutId: "style-cover", purpose: "Set the scope, timeframe, and analytical lens" },
      { beat: "Big Numbers & Charts", role: "metric", layoutId: "data-brief", purpose: "Anchor the slide with headline KPIs, chart visuals, and takeaways" },
      { beat: "Deep-Dive Metric", role: "metric", layoutId: "metric-commentary", purpose: "Isolate the single most decisive figure with commentary" },
      { beat: "Key Takeaways", role: "closing", layoutId: "ledger-columns", purpose: "Distill the numbers into clear decisions and implications" },
    ],
  },
  {
    id: "case-study",
    number: 10,
    name: "Case study",
    summary: "background, challenge, action, result",
    signatureLayout: "case-study-arc",
    beats: [
      { beat: "Cover", role: "cover", layoutId: "style-cover", purpose: "Introduce the client, subject, and headline outcome" },
      { beat: "Background & Challenge", role: "thesis", layoutId: "editorial-thesis", purpose: "Establish context, constraints, and the core problem faced" },
      { beat: "Action & Result", role: "synthesis", layoutId: "case-study-arc", purpose: "Connect background, challenge, intervention, and measurable result" },
      { beat: "Lessons & Takeaways", role: "closing", layoutId: "manifesto-wall", purpose: "Capture repeatable insights for future initiatives" },
    ],
  },
  {
    id: "project-report",
    number: 11,
    name: "Project report",
    summary: "goal, method, results, conclusion",
    signatureLayout: "project-report-grid",
    beats: [
      { beat: "Cover", role: "cover", layoutId: "style-cover", purpose: "Present project title, period, team, and executive status" },
      { beat: "Goal & Method", role: "thesis", layoutId: "project-report-grid", purpose: "Lay out objectives, methodology, key results, and conclusion" },
      { beat: "Results & Metrics", role: "metric", layoutId: "metric-commentary", purpose: "Spotlight quantitative outcomes against target goals" },
      { beat: "Conclusion & Next Phase", role: "closing", layoutId: "ledger-columns", purpose: "Deliver final assessment, lessons learned, and recommendations" },
    ],
  },
];

export const STRUCTURE_LAYOUT_IDS = PRESENTATION_STRUCTURES.map((s) => s.signatureLayout);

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
