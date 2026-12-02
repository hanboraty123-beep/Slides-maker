export function getStructureShellCss() {
  return `
    /* ── 12 Presentation Structure Dedicated Layouts + Section Divider ──── */
    .problem-solution-bridge,
    .comparison-verdict,
    .pitch-canvas,
    .explainer-breakdown,
    .tutorial-steps,
    .timeline-stages,
    .cause-effect-flow,
    .demo-walkthrough,
    .data-brief,
    .case-study-arc,
    .project-report-grid,
    .executive-pyramid{grid-template-rows:auto 1fr auto;gap:18px;align-content:stretch}

    .problem-solution-bridge .headline,
    .comparison-verdict .headline,
    .pitch-canvas .headline,
    .explainer-breakdown .headline,
    .tutorial-steps .headline,
    .timeline-stages .headline,
    .cause-effect-flow .headline,
    .demo-walkthrough .headline,
    .data-brief .headline,
    .case-study-arc .headline,
    .project-report-grid .headline,
    .executive-pyramid .headline{font-size:56px;max-width:1120px}

    /* 1. Problem -> Solution */
    .ps-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:stretch}
    .ps-col{display:grid;grid-template-rows:auto 1fr;gap:16px}
    .ps-card p,.ps-card li{font-size:20px;line-height:1.4}
    .ps-next{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:16px 22px}
    .ps-next-items{display:flex;flex-wrap:wrap;gap:18px;font-size:19px;font-weight:600}

    /* 2. Comparison */
    .cv-options{display:grid;gap:18px;align-items:stretch}
    .cv-option{display:grid;align-content:start;gap:12px}
    .cv-sub{display:block;font-size:16px;text-transform:uppercase;letter-spacing:.06em;color:var(--accent);margin-bottom:6px}
    .cv-option li{font-size:19px;line-height:1.38}
    .cv-verdict{display:flex;align-items:center;gap:20px;padding:18px 24px}
    .cv-verdict p{font-size:22px;font-weight:600}

    /* 3. Pitch / Proposal */
    .pitch-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:20px;align-items:stretch}
    .pitch-left{display:grid;grid-template-rows:auto 1fr;gap:16px}
    .pitch-plan-list{display:grid;gap:14px;margin-top:12px}
    .pitch-step{display:grid;grid-template-columns:44px 1fr;gap:12px;align-items:start}
    .step-idx{font-family:var(--accentFont);font-size:24px;font-weight:700;color:var(--accent);line-height:1.1}
    .pitch-step strong{display:block;font-size:20px;margin-bottom:4px}
    .pitch-step p,.pitch-left p,.pitch-left li{font-size:19px;line-height:1.38}
    .pitch-ask{display:flex;align-items:center;gap:20px;padding:18px 24px}
    .pitch-ask p{font-size:22px;font-weight:700}

    /* 4. Informative / Explainer */
    .exp-grid{display:grid;grid-template-columns:1fr 1.15fr;gap:20px;align-items:stretch}
    .exp-examples{display:grid;grid-template-columns:1fr 1fr;gap:16px;align-content:stretch}
    .exp-points li,.exp-example p{font-size:20px;line-height:1.4}
    .exp-summary{display:flex;align-items:center;gap:20px;padding:16px 24px}
    .exp-summary p{font-size:20px;font-weight:600}

    /* 5. How-to / Tutorial */
    .tutorial-steps{grid-template-rows:auto auto 1fr auto}
    .tut-goal,.tut-tips{display:flex;align-items:center;gap:18px;padding:14px 22px}
    .tut-goal p{font-size:20px;font-weight:600}
    .tut-steps-grid{display:grid;gap:16px;align-items:stretch}
    .tut-step p{font-size:19px;line-height:1.38}
    .tut-tips-row{display:flex;flex-wrap:wrap;gap:18px;font-size:18px}

    /* 6. Process / Timeline */
    .ts-track{display:grid;gap:16px;align-items:stretch}
    .ts-stage{display:grid;align-content:start;gap:10px}
    .ts-marker{font-family:var(--accentFont);font-size:26px;font-weight:700;color:var(--accent);line-height:1}
    .ts-stage p{font-size:19px;line-height:1.38}

    /* 7. Cause and Effect */
    .ce-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;align-items:stretch}
    .ce-col{display:grid;align-content:start;gap:12px}
    .ce-col p,.ce-col li{font-size:20px;line-height:1.4}

    /* 8. Demo / Product showcase */
    .demo-grid{display:grid;grid-template-columns:.95fr 1.05fr;gap:20px;align-items:stretch}
    .demo-hero{display:grid;align-content:start;gap:14px}
    .demo-highlight{margin-top:8px;padding:16px 18px;background:var(--panelStrong, var(--panel));font-family:var(--titleFont);font-size:24px;font-weight:700;color:var(--accent)}
    .demo-right{display:grid;grid-template-rows:auto 1fr;gap:16px}
    .demo-steps{display:grid;gap:10px;margin-top:10px}
    .demo-step{display:grid;gap:2px;font-size:19px;line-height:1.35}
    .demo-features li,.demo-hero p{font-size:20px;line-height:1.4}

    /* 9. Data / Statistics */
    .data-brief{grid-template-rows:auto auto 1fr}
    .db-kpis{display:grid;gap:16px}
    .db-kpi{display:grid;align-content:start;gap:6px;padding:18px 22px}
    .db-kpi-value{font-family:var(--accentFont);font-size:64px;line-height:.95;color:var(--accent)}
    .db-kpi p{font-size:18px;color:var(--muted)}
    .db-lower{display:grid;grid-template-columns:1.15fr .85fr;gap:20px;align-items:stretch}
    .db-bars{display:grid;gap:12px;margin-top:14px}
    .db-bar-row{display:grid;grid-template-columns:140px 1fr 72px;gap:12px;align-items:center;font-size:18px}
    .db-bar-track{height:18px;background:var(--line);overflow:hidden}
    .db-bar-fill{height:100%;background:var(--accent)}
    .db-bar-val{text-align:right;font-family:var(--accentFont)}
    .db-takeaways li{font-size:20px;line-height:1.4}

    /* 10. Case study */
    .cs-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;align-items:stretch}
    .cs-card{display:grid;align-content:start;gap:10px}
    .cs-card p{font-size:20px;line-height:1.4}
    .cs-figure{font-family:var(--accentFont);font-size:56px;line-height:.95;color:var(--accent)}

    /* 11. Project report */
    .pr-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;align-items:stretch}
    .pr-card{display:grid;align-content:start;gap:10px}
    .pr-card p,.pr-card li{font-size:20px;line-height:1.4}

    /* 12. Executive Briefing (Pyramid Principle) */
    .executive-pyramid{grid-template-rows:auto auto 1fr auto}
    .ep-answer{display:grid;gap:6px;padding:18px 24px}
    .ep-answer p{font-size:26px;font-weight:700;line-height:1.28}
    .ep-pillars{display:grid;gap:18px;align-items:stretch}
    .ep-pillar{display:grid;align-content:start;gap:10px}
    .ep-pillar p{font-size:19px;line-height:1.4}
    .ep-decision{display:grid;grid-template-columns:1fr 1fr;gap:18px}
    .ep-risk,.ep-ask{display:grid;gap:6px;padding:16px 22px}
    .ep-risk p,.ep-ask p{font-size:19px;font-weight:600;line-height:1.35}

    /* Section Divider (Chapter Breather for 8-15+ slide decks) */
    .section-divider{display:grid;grid-template-columns:260px 1fr;gap:36px;align-items:center}
    .sd-rail{display:grid;gap:10px;align-content:center}
    .sd-num{font-family:var(--accentFont);font-size:120px;line-height:.9;color:var(--accent)}
    .sd-body{display:grid;gap:18px;align-content:center}
    .sd-title{font-size:70px;line-height:1.06;max-width:960px}
    .sd-transition{font-size:24px;line-height:1.4;max-width:860px}
    .sd-tags{display:flex;flex-wrap:wrap;gap:12px;margin-top:6px}
    .sd-tag{padding:10px 16px;font-size:16px;font-weight:600}
  `;
}
