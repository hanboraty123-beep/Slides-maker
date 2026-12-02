function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderList(items = []) {
  return items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
}

function renderHeader(plan) {
  const eyebrow = plan.blocks?.[0]?.text ? `<div class="eyebrow">${escapeHtml(plan.blocks[0].text)}</div>` : "";
  const title = plan.blocks?.[1]?.text || plan.title || "";
  const lead = plan.blocks?.[2]?.text || plan.lead || "";
  return `<header class="section-header" data-main-item>${eyebrow}<h1 class="headline">${escapeHtml(title)}</h1>${lead ? `<p class="body-copy lead-copy">${escapeHtml(lead)}</p>` : ""}</header>`;
}

function renderFooter(plan) {
  return plan.footer ? `<p class="footer-copy" data-main-item>${escapeHtml(plan.footer)}</p>` : "";
}

// 1. Problem -> Solution: problem, causes, solution, benefits, next steps
function renderProblemSolutionBridge(plan) {
  const problem = plan.problem || { title: "Problem", text: plan.blocks?.[2]?.text || "" };
  const causes = plan.causes || [];
  const solution = plan.solution || { title: "Solution", text: plan.thesis || "" };
  const benefits = plan.benefits || [];
  const nextSteps = plan.nextSteps || [];
  return `<section class="layout-root problem-solution-bridge">
    ${renderHeader(plan)}
    <div class="ps-grid">
      <div class="ps-col ps-left">
        <article class="panel ps-card ps-problem" data-main-item>
          <div class="panel-label">${escapeHtml(problem.label || "Problem")}</div>
          <h3>${escapeHtml(problem.title || "Core Problem")}</h3>
          <p>${escapeHtml(problem.text || "")}</p>
        </article>
        <article class="panel ps-card ps-causes" data-main-item>
          <div class="panel-label">Root Causes</div>
          <ul>${renderList(causes)}</ul>
        </article>
      </div>
      <div class="ps-col ps-right">
        <article class="panel ps-card ps-solution" data-main-item>
          <div class="panel-label">${escapeHtml(solution.label || "Solution")}</div>
          <h3>${escapeHtml(solution.title || "Proposed Solution")}</h3>
          <p>${escapeHtml(solution.text || "")}</p>
        </article>
        <article class="panel ps-card ps-benefits" data-main-item>
          <div class="panel-label">Benefits</div>
          <ul>${renderList(benefits)}</ul>
        </article>
      </div>
    </div>
    ${nextSteps.length ? `<div class="panel ps-next" data-main-item><span class="panel-label">Next Steps</span><div class="ps-next-items">${nextSteps.map((s) => `<span>${escapeHtml(s)}</span>`).join("")}</div></div>` : renderFooter(plan)}
  </section>`;
}

// 2. Comparison: options side by side, pros/cons, verdict
function renderComparisonVerdict(plan) {
  const options = plan.options || plan.columns || [];
  const verdict = plan.verdict || { label: "Verdict", text: plan.footer || "" };
  return `<section class="layout-root comparison-verdict">
    ${renderHeader(plan)}
    <div class="cv-options" style="grid-template-columns:repeat(${Math.max(2, Math.min(options.length, 3))},minmax(0,1fr))">
      ${options.map((opt) => `<article class="panel cv-option" data-main-item>
        <div class="panel-label">${escapeHtml(opt.tag || "Option")}</div>
        <h3>${escapeHtml(opt.name || opt.heading || "")}</h3>
        ${opt.pros?.length ? `<div class="cv-group"><strong class="cv-sub">Pros</strong><ul>${renderList(opt.pros)}</ul></div>` : ""}
        ${opt.cons?.length ? `<div class="cv-group"><strong class="cv-sub">Cons</strong><ul>${renderList(opt.cons)}</ul></div>` : ""}
        ${!opt.pros && !opt.cons && opt.points?.length ? `<ul>${renderList(opt.points)}</ul>` : ""}
      </article>`).join("")}
    </div>
    <aside class="panel cv-verdict" data-main-item>
      <div class="panel-label">${escapeHtml(verdict.label || "Verdict")}</div>
      <p>${escapeHtml(verdict.text || verdict)}</p>
    </aside>
  </section>`;
}

// 3. Pitch / Proposal: idea, why it matters, plan, ask
function renderPitchCanvas(plan) {
  const idea = plan.idea || { title: "The Idea", text: plan.blocks?.[2]?.text || "" };
  const why = plan.whyItMatters || { title: "Why It Matters", points: plan.bullets || [] };
  const roadmap = plan.plan || plan.steps || [];
  const ask = plan.ask || { label: "The Ask", text: plan.footer || "" };
  return `<section class="layout-root pitch-canvas">
    ${renderHeader(plan)}
    <div class="pitch-grid">
      <div class="pitch-left">
        <article class="panel pitch-idea" data-main-item>
          <div class="panel-label">Idea</div>
          <h3>${escapeHtml(idea.title || "")}</h3>
          <p>${escapeHtml(idea.text || "")}</p>
        </article>
        <article class="panel pitch-why" data-main-item>
          <div class="panel-label">Why It Matters</div>
          ${why.text ? `<p>${escapeHtml(why.text)}</p>` : ""}
          ${why.points?.length ? `<ul>${renderList(why.points)}</ul>` : ""}
        </article>
      </div>
      <aside class="panel pitch-plan" data-main-item>
        <div class="panel-label">Plan</div>
        <div class="pitch-plan-list">
          ${roadmap.map((step, i) => `<div class="pitch-step"><span class="step-idx">${escapeHtml(step.tag || String(i + 1))}</span><div><strong>${escapeHtml(step.title || "")}</strong><p>${escapeHtml(step.text || "")}</p></div></div>`).join("")}
        </div>
      </aside>
    </div>
    <div class="panel pitch-ask" data-main-item>
      <span class="panel-label">${escapeHtml(ask.label || "The Ask")}</span>
      <p>${escapeHtml(ask.text || ask)}</p>
    </div>
  </section>`;
}

// 4. Informative / Explainer: topic, key points, examples, summary
function renderExplainerBreakdown(plan) {
  const keyPoints = plan.keyPoints || plan.bullets || [];
  const examples = plan.examples || plan.cards || [];
  const summary = plan.summary || plan.footer || "";
  return `<section class="layout-root explainer-breakdown">
    ${renderHeader(plan)}
    <div class="exp-grid">
      <article class="panel exp-points" data-main-item>
        <div class="panel-label">Key Points</div>
        <ul>${renderList(keyPoints)}</ul>
      </article>
      <div class="exp-examples">
        ${examples.map((ex) => `<article class="panel exp-example" data-main-item>
          <div class="panel-label">${escapeHtml(ex.tag || "Example")}</div>
          <h3>${escapeHtml(ex.title || "")}</h3>
          <p>${escapeHtml(ex.text || "")}</p>
        </article>`).join("")}
      </div>
    </div>
    ${summary ? `<div class="panel exp-summary" data-main-item><span class="panel-label">Summary</span><p>${escapeHtml(summary)}</p></div>` : ""}
  </section>`;
}

// 5. How-to / Tutorial: goal, steps in order, tips
function renderTutorialSteps(plan) {
  const goal = plan.goal || plan.blocks?.[2]?.text || "";
  const steps = plan.steps || [];
  const tips = plan.tips || [];
  return `<section class="layout-root tutorial-steps">
    ${renderHeader(plan)}
    ${goal ? `<div class="panel tut-goal" data-main-item><span class="panel-label">Goal</span><p>${escapeHtml(goal)}</p></div>` : ""}
    <div class="tut-steps-grid" style="grid-template-columns:repeat(${Math.max(2, Math.min(steps.length, 4))},minmax(0,1fr))">
      ${steps.map((step, i) => `<article class="panel tut-step" data-main-item>
        <div class="panel-label">${escapeHtml(step.tag || `Step ${i + 1}`)}</div>
        <h3>${escapeHtml(step.title || "")}</h3>
        <p>${escapeHtml(step.text || "")}</p>
      </article>`).join("")}
    </div>
    ${tips.length ? `<div class="panel tut-tips" data-main-item><span class="panel-label">Tips</span><div class="tut-tips-row">${tips.map((tip) => `<span>${escapeHtml(tip)}</span>`).join("")}</div></div>` : renderFooter(plan)}
  </section>`;
}

// 6. Process / Timeline: stages or history in order
function renderTimelineStages(plan) {
  const stages = plan.stages || plan.events || plan.steps || [];
  return `<section class="layout-root timeline-stages">
    ${renderHeader(plan)}
    <div class="ts-track" style="grid-template-columns:repeat(${Math.max(2, Math.min(stages.length, 5))},minmax(0,1fr))">
      ${stages.map((stage, i) => `<article class="panel ts-stage" data-main-item>
        <div class="ts-marker">${escapeHtml(stage.date || stage.tag || `Stage ${i + 1}`)}</div>
        <h3>${escapeHtml(stage.title || "")}</h3>
        <p>${escapeHtml(stage.text || "")}</p>
      </article>`).join("")}
    </div>
    ${renderFooter(plan)}
  </section>`;
}

// 7. Cause and Effect: what happened, why, what follows
function renderCauseEffectFlow(plan) {
  const whatHappened = plan.whatHappened || { title: "What Happened", text: "" };
  const why = plan.why || { title: "Why It Happened", points: [] };
  const whatFollows = plan.whatFollows || { title: "What Follows", points: [] };
  return `<section class="layout-root cause-effect-flow">
    ${renderHeader(plan)}
    <div class="ce-grid">
      <article class="panel ce-col ce-trigger" data-main-item>
        <div class="panel-label">What Happened</div>
        <h3>${escapeHtml(whatHappened.title || "")}</h3>
        <p>${escapeHtml(whatHappened.text || "")}</p>
        ${whatHappened.points?.length ? `<ul>${renderList(whatHappened.points)}</ul>` : ""}
      </article>
      <article class="panel ce-col ce-why" data-main-item>
        <div class="panel-label">Why</div>
        <h3>${escapeHtml(why.title || "")}</h3>
        ${why.text ? `<p>${escapeHtml(why.text)}</p>` : ""}
        ${why.points?.length ? `<ul>${renderList(why.points)}</ul>` : ""}
      </article>
      <article class="panel ce-col ce-effect" data-main-item>
        <div class="panel-label">What Follows</div>
        <h3>${escapeHtml(whatFollows.title || "")}</h3>
        ${whatFollows.text ? `<p>${escapeHtml(whatFollows.text)}</p>` : ""}
        ${whatFollows.points?.length ? `<ul>${renderList(whatFollows.points)}</ul>` : ""}
      </article>
    </div>
    ${renderFooter(plan)}
  </section>`;
}

// 8. Demo / Product showcase: what it is, features, walkthrough
function renderDemoWalkthrough(plan) {
  const product = plan.whatItIs || { title: plan.blocks?.[1]?.text || "", text: plan.blocks?.[2]?.text || "" };
  const features = plan.features || [];
  const walkthrough = plan.walkthrough || plan.steps || [];
  return `<section class="layout-root demo-walkthrough">
    ${renderHeader(plan)}
    <div class="demo-grid">
      <article class="panel demo-hero" data-main-item>
        <div class="panel-label">What It Is</div>
        <h3>${escapeHtml(product.title || "")}</h3>
        <p>${escapeHtml(product.text || "")}</p>
        ${product.highlight ? `<div class="demo-highlight">${escapeHtml(product.highlight)}</div>` : ""}
      </article>
      <div class="demo-right">
        <article class="panel demo-features" data-main-item>
          <div class="panel-label">Key Features</div>
          <ul>${renderList(features)}</ul>
        </article>
        <article class="panel demo-flow" data-main-item>
          <div class="panel-label">Walkthrough</div>
          <div class="demo-steps">
            ${walkthrough.map((step, i) => `<div class="demo-step"><strong>${escapeHtml(step.tag || String(i + 1))}. ${escapeHtml(step.title || "")}</strong><span>${escapeHtml(step.text || "")}</span></div>`).join("")}
          </div>
        </article>
      </div>
    </div>
  </section>`;
}

// 9. Data / Statistics: big numbers, charts, takeaways
function renderDataBrief(plan) {
  const metrics = plan.metrics || (plan.metric ? [plan.metric] : []);
  const bars = plan.chartBars || [];
  const takeaways = plan.takeaways || plan.bullets || [];
  return `<section class="layout-root data-brief">
    ${renderHeader(plan)}
    <div class="db-kpis" style="grid-template-columns:repeat(${Math.max(1, Math.min(metrics.length, 3))},minmax(0,1fr))">
      ${metrics.map((m) => `<article class="panel db-kpi" data-main-item>
        <div class="db-kpi-value">${escapeHtml(m.value)}</div>
        <div class="panel-label">${escapeHtml(m.label)}</div>
        ${m.note ? `<p>${escapeHtml(m.note)}</p>` : ""}
      </article>`).join("")}
    </div>
    <div class="db-lower">
      <article class="panel db-chart" data-main-item>
        <div class="panel-label">${escapeHtml(plan.chartTitle || "Chart Breakdown")}</div>
        <div class="db-bars">
          ${bars.map((bar) => `<div class="db-bar-row"><span class="db-bar-label">${escapeHtml(bar.label)}</span><div class="db-bar-track"><div class="db-bar-fill" style="width:${Math.max(6, Math.min(100, Number(bar.percent || 50)))}%"></div></div><strong class="db-bar-val">${escapeHtml(bar.value)}</strong></div>`).join("")}
        </div>
      </article>
      <article class="panel db-takeaways" data-main-item>
        <div class="panel-label">Takeaways</div>
        <ul>${renderList(takeaways)}</ul>
      </article>
    </div>
  </section>`;
}

// 10. Case study: background, challenge, action, result
function renderCaseStudyArc(plan) {
  const bg = plan.background || { title: "Background", text: "" };
  const challenge = plan.challenge || { title: "Challenge", text: "" };
  const action = plan.action || { title: "Action", text: "" };
  const result = plan.result || { title: "Result", figure: "", text: "" };
  return `<section class="layout-root case-study-arc">
    ${renderHeader(plan)}
    <div class="cs-grid">
      <article class="panel cs-card" data-main-item>
        <div class="panel-label">Background</div>
        <h3>${escapeHtml(bg.title || "")}</h3>
        <p>${escapeHtml(bg.text || "")}</p>
      </article>
      <article class="panel cs-card" data-main-item>
        <div class="panel-label">Challenge</div>
        <h3>${escapeHtml(challenge.title || "")}</h3>
        <p>${escapeHtml(challenge.text || "")}</p>
      </article>
      <article class="panel cs-card" data-main-item>
        <div class="panel-label">Action</div>
        <h3>${escapeHtml(action.title || "")}</h3>
        <p>${escapeHtml(action.text || "")}</p>
      </article>
      <article class="panel cs-card cs-result" data-main-item>
        <div class="panel-label">Result</div>
        ${result.figure ? `<div class="cs-figure">${escapeHtml(result.figure)}</div>` : ""}
        <h3>${escapeHtml(result.title || "")}</h3>
        <p>${escapeHtml(result.text || "")}</p>
      </article>
    </div>
    ${renderFooter(plan)}
  </section>`;
}

// 11. Project report: goal, method, results, conclusion
function renderProjectReportGrid(plan) {
  const goal = plan.goal || { title: "Goal", text: "" };
  const method = plan.method || { title: "Method", text: "" };
  const results = plan.results || { title: "Results", points: [] };
  const conclusion = plan.conclusion || { title: "Conclusion", text: "" };
  return `<section class="layout-root project-report-grid">
    ${renderHeader(plan)}
    <div class="pr-grid">
      <article class="panel pr-card" data-main-item>
        <div class="panel-label">Goal</div>
        <h3>${escapeHtml(goal.title || "")}</h3>
        <p>${escapeHtml(goal.text || "")}</p>
      </article>
      <article class="panel pr-card" data-main-item>
        <div class="panel-label">Method</div>
        <h3>${escapeHtml(method.title || "")}</h3>
        <p>${escapeHtml(method.text || "")}</p>
        ${method.points?.length ? `<ul>${renderList(method.points)}</ul>` : ""}
      </article>
      <article class="panel pr-card" data-main-item>
        <div class="panel-label">Results</div>
        <h3>${escapeHtml(results.title || "")}</h3>
        ${results.text ? `<p>${escapeHtml(results.text)}</p>` : ""}
        ${results.points?.length ? `<ul>${renderList(results.points)}</ul>` : ""}
      </article>
      <article class="panel pr-card pr-conclusion" data-main-item>
        <div class="panel-label">Conclusion</div>
        <h3>${escapeHtml(conclusion.title || "")}</h3>
        <p>${escapeHtml(conclusion.text || "")}</p>
      </article>
    </div>
  </section>`;
}

// 12. Executive Briefing: answer first, supporting pillars, risks, decision
function renderExecutivePyramid(plan) {
  const answer = plan.answer || plan.thesis || "";
  const pillars = plan.pillars || plan.columns || [];
  const risk = plan.risk || { label: "Key Risk", text: "" };
  const decision = plan.decision || { label: "Decision Needed", text: plan.ask || "" };
  return `<section class="layout-root executive-pyramid">
    ${renderHeader(plan)}
    <div class="panel ep-answer" data-main-item>
      <div class="panel-label">Governing Recommendation</div>
      <p>${escapeHtml(answer)}</p>
    </div>
    <div class="ep-pillars" style="grid-template-columns:repeat(${Math.max(2, Math.min(pillars.length || 3, 3))},minmax(0,1fr))">
      ${pillars.map((pillar, idx) => `<article class="panel ep-pillar" data-main-item>
        <div class="panel-label">Pillar ${String(idx + 1).padStart(2, "0")}</div>
        <h3>${escapeHtml(pillar.title || pillar.heading || "")}</h3>
        <p>${escapeHtml(pillar.text || pillar.body || "")}</p>
      </article>`).join("")}
    </div>
    <div class="ep-decision" data-main-item>
      <div class="panel ep-risk"><span class="panel-label">${escapeHtml(risk.label || "Key Risk")}</span><p>${escapeHtml(risk.text || risk)}</p></div>
      <div class="panel ep-ask"><span class="panel-label">${escapeHtml(decision.label || "Decision Needed")}</span><p>${escapeHtml(decision.text || decision)}</p></div>
    </div>
  </section>`;
}

// Chapter breather for 8-15+ slide decks
function renderSectionDivider(plan) {
  const chapter = plan.chapter || plan.blocks?.[0]?.text || "02";
  const title = plan.blocks?.[1]?.text || plan.title || "";
  const transition = plan.blocks?.[2]?.text || plan.lead || "";
  const tags = plan.tags || [];
  return `<section class="layout-root section-divider">
    <div class="sd-rail" data-main-item>
      <div class="sd-num">${escapeHtml(chapter)}</div>
      ${plan.actLabel ? `<div class="panel-label">${escapeHtml(plan.actLabel)}</div>` : ""}
    </div>
    <div class="sd-body" data-main-item>
      <h1 class="headline sd-title">${escapeHtml(title)}</h1>
      ${transition ? `<p class="body-copy sd-transition">${escapeHtml(transition)}</p>` : ""}
      ${tags.length ? `<div class="sd-tags">${tags.map((t) => `<span class="panel sd-tag">${escapeHtml(t)}</span>`).join("")}</div>` : ""}
    </div>
  </section>`;
}

export const structureRenderers = {
  "problem-solution-bridge": renderProblemSolutionBridge,
  "comparison-verdict": renderComparisonVerdict,
  "pitch-canvas": renderPitchCanvas,
  "explainer-breakdown": renderExplainerBreakdown,
  "tutorial-steps": renderTutorialSteps,
  "timeline-stages": renderTimelineStages,
  "cause-effect-flow": renderCauseEffectFlow,
  "demo-walkthrough": renderDemoWalkthrough,
  "data-brief": renderDataBrief,
  "case-study-arc": renderCaseStudyArc,
  "project-report-grid": renderProjectReportGrid,
  "executive-pyramid": renderExecutivePyramid,
  "section-divider": renderSectionDivider,
};
