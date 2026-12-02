import { getStructureById, getStructureSlideSequence } from "./structures.mjs";

const familyLayoutMap = {
  editorial: {
    cover: "hero-cover",
    chronology: "offset-timeline",
    comparison: "comparison-bands",
    metric: "metric-commentary",
    thesis: "editorial-thesis",
    synthesis: "card-constellation",
    closing: "manifesto-wall",
  },
  minimal: {
    cover: "hero-cover",
    chronology: "story-rail",
    comparison: "ledger-columns",
    metric: "editorial-thesis",
    thesis: "editorial-thesis",
    synthesis: "story-rail",
    closing: "ledger-columns",
  },
  poster: {
    cover: "hero-cover",
    chronology: "offset-timeline",
    comparison: "comparison-bands",
    metric: "evidence-quote",
    thesis: "editorial-thesis",
    synthesis: "card-constellation",
    closing: "manifesto-wall",
  },
  geometry: {
    cover: "hero-cover",
    chronology: "offset-timeline",
    comparison: "comparison-bands",
    metric: "metric-commentary",
    thesis: "ledger-columns",
    synthesis: "card-constellation",
    closing: "ledger-columns",
  },
  organic: {
    cover: "hero-cover",
    chronology: "story-rail",
    comparison: "comparison-bands",
    metric: "metric-commentary",
    thesis: "editorial-thesis",
    synthesis: "card-constellation",
    closing: "manifesto-wall",
  },
  luxury: {
    cover: "hero-cover",
    chronology: "offset-timeline",
    comparison: "comparison-bands",
    metric: "metric-commentary",
    thesis: "editorial-thesis",
    synthesis: "ledger-columns",
    closing: "manifesto-wall",
  },
  brutal: {
    cover: "hero-cover",
    chronology: "story-rail",
    comparison: "comparison-bands",
    metric: "metric-commentary",
    thesis: "editorial-thesis",
    synthesis: "card-constellation",
    closing: "manifesto-wall",
  },
  future: {
    cover: "hero-cover",
    chronology: "offset-timeline",
    comparison: "comparison-bands",
    metric: "metric-commentary",
    thesis: "editorial-thesis",
    synthesis: "card-constellation",
    closing: "manifesto-wall",
  },
  "dark-editorial": {
    cover: "hero-cover",
    chronology: "offset-timeline",
    comparison: "comparison-bands",
    metric: "metric-commentary",
    thesis: "editorial-thesis",
    synthesis: "ledger-columns",
    closing: "manifesto-wall",
  },
  playful: {
    cover: "hero-cover",
    chronology: "offset-timeline",
    comparison: "comparison-bands",
    metric: "metric-commentary",
    thesis: "editorial-thesis",
    synthesis: "card-constellation",
    closing: "manifesto-wall",
  },
  diagonal: {
    cover: "hero-cover",
    chronology: "chronology-matrix",
    comparison: "ledger-columns",
    metric: "metric-commentary",
    thesis: "editorial-thesis",
    synthesis: "comparison-bands",
    closing: "ledger-columns",
  },
  seminar: {
    cover: "hero-cover",
    chronology: "process-ribbon",
    comparison: "comparison-bands",
    metric: "metric-commentary",
    thesis: "editorial-thesis",
    synthesis: "card-constellation",
    closing: "manifesto-wall",
  },
  noir: {
    cover: "hero-cover",
    chronology: "chronology-matrix",
    comparison: "ledger-columns",
    metric: "metric-commentary",
    thesis: "editorial-thesis",
    synthesis: "comparison-bands",
    closing: "manifesto-wall",
  },
  scrapbook: {
    cover: "hero-cover",
    chronology: "offset-timeline",
    comparison: "comparison-bands",
    metric: "metric-commentary",
    thesis: "editorial-thesis",
    synthesis: "card-constellation",
    closing: "manifesto-wall",
  },
  campaign: {
    cover: "hero-cover",
    chronology: "process-ribbon",
    comparison: "comparison-bands",
    metric: "metric-commentary",
    thesis: "editorial-thesis",
    synthesis: "card-constellation",
    closing: "manifesto-wall",
  },
  "editorial-block": {
    cover: "hero-cover",
    chronology: "chronology-matrix",
    comparison: "ledger-columns",
    metric: "metric-commentary",
    thesis: "editorial-thesis",
    synthesis: "comparison-bands",
    closing: "ledger-columns",
  },
};

function supportsLayout(spec, layoutId) {
  const requirements = {
    "hero-cover": () => Boolean(spec.yearRange && spec.notes),
    "cover-swiss-rail": () => Boolean(spec.yearRange && spec.notes),
    "cover-zen-void": () => Boolean(spec.yearRange && spec.notes),
    "cover-riso-poster": () => Boolean(spec.yearRange && spec.notes),
    "cover-bauhaus-frame": () => Boolean(spec.yearRange && spec.notes),
    "cover-organic-cluster": () => Boolean(spec.yearRange && spec.notes),
    "cover-deco-axis": () => Boolean(spec.yearRange && spec.notes),
    "cover-brutal-stack": () => Boolean(spec.yearRange && spec.notes),
    "cover-horizon-signal": () => Boolean(spec.yearRange && spec.notes),
    "cover-editorial-ledger": () => Boolean(spec.yearRange && spec.notes),
    "cover-memphis-splash": () => Boolean(spec.yearRange && spec.notes),
    "cover-diagonal-blocks": () => Boolean(spec.yearRange && spec.notes),
    "cover-seminar-burst": () => Boolean(spec.yearRange && spec.notes),
    "cover-noir-ribbon": () => Boolean(spec.yearRange && spec.notes),
    "cover-doodle-notebook": () => Boolean(spec.yearRange && spec.notes),
    "cover-cobalt-volt": () => Boolean(spec.yearRange && spec.notes),
    "cover-marine-marigold": () => Boolean(spec.yearRange && spec.notes),
    "editorial-thesis": () => Boolean(spec.thesis && spec.commentary),
    "offset-timeline": () => Array.isArray(spec.events),
    "story-rail": () => Array.isArray(spec.railItems),
    "metric-commentary": () => Boolean(spec.metric && Array.isArray(spec.bullets)),
    "comparison-bands": () => Array.isArray(spec.columns),
    "card-constellation": () => Array.isArray(spec.cards),
    "process-ribbon": () => Array.isArray(spec.steps),
    "evidence-quote": () => Boolean(spec.metric || spec.accentFigure || spec.railTitle),
    "chronology-matrix": () => Array.isArray(spec.cells),
    "manifesto-wall": () => Array.isArray(spec.pillars),
    "ledger-columns": () => Boolean(spec.commentary || spec.columns || spec.railItems),
    "problem-solution-bridge": () => Boolean(spec.problem || spec.solution || Array.isArray(spec.causes)),
    "comparison-verdict": () => Boolean(Array.isArray(spec.options) || Array.isArray(spec.columns)),
    "pitch-canvas": () => Boolean(spec.idea || spec.ask || Array.isArray(spec.plan)),
    "explainer-breakdown": () => Boolean(Array.isArray(spec.keyPoints) || Array.isArray(spec.examples) || Array.isArray(spec.bullets)),
    "tutorial-steps": () => Boolean(Array.isArray(spec.steps)),
    "timeline-stages": () => Boolean(Array.isArray(spec.stages) || Array.isArray(spec.events) || Array.isArray(spec.steps)),
    "cause-effect-flow": () => Boolean(spec.whatHappened || spec.why || spec.whatFollows),
    "demo-walkthrough": () => Boolean(spec.whatItIs || Array.isArray(spec.features) || Array.isArray(spec.walkthrough)),
    "data-brief": () => Boolean(Array.isArray(spec.metrics) || spec.metric || Array.isArray(spec.chartBars)),
    "case-study-arc": () => Boolean(spec.background || spec.challenge || spec.action || spec.result),
    "project-report-grid": () => Boolean(spec.goal || spec.method || spec.results || spec.conclusion),
    "executive-pyramid": () => Boolean(spec.answer || spec.thesis || Array.isArray(spec.pillars) || spec.decision),
    "section-divider": () => Boolean(spec.role === "divider" || spec.chapter || spec.actLabel),
  };
  return requirements[layoutId]?.() ?? false;
}

export function buildStructurePlan(style, structureId, context = {}) {
  const structure = getStructureById(structureId);
  if (!structure) throw new Error(`Unknown presentation structure: ${structureId}`);
  return {
    structureId: structure.id,
    structureNumber: structure.number,
    structureName: structure.name,
    signatureLayout: structure.signatureLayout,
    slides: getStructureSlideSequence(structure.id, style),
    styleId: style.id,
    family: style.family,
    ...context,
  };
}

export function buildPagePlan(style, spec, index, previousLayout, context = {}) {
  const coverOverride = spec.role === "cover" && style.coverPrototype ? style.coverPrototype : null;
  const structureOverride = !spec.forcedLayout && context.presentationStructure && spec.useStructureLayout
    ? getStructureById(context.presentationStructure)?.signatureLayout
    : null;
  const familyChoice = coverOverride ?? structureOverride ?? familyLayoutMap[style.family]?.[spec.role];
  const familyCandidates = [spec.forcedLayout, familyChoice, ...(spec.preferredLayouts || [])].filter(Boolean);
  const uniqueCandidates = [...new Set(familyCandidates)].filter((candidate) =>
    supportsLayout(spec, candidate),
  );
  const layoutId = uniqueCandidates.find((candidate) => candidate !== previousLayout) ?? uniqueCandidates[0];

  return {
    ...spec,
    index,
    layoutId,
    family: style.family,
    styleId: style.id,
    componentDialect: style.componentDialect ?? style.family,
    presentationStructure: context.presentationStructure ?? spec.presentationStructure,
    presentationScenario: context.presentationScenario,
    qualityTier: context.qualityTier,
    speakerNotesMode: context.speakerNotesMode,
    chromeMode: context.chromeMode,
  };
}
