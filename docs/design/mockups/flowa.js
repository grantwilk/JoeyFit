// A single work surface. The sequence is navigation, not a completion score.
layouts.focus = ({ page, nav, body, title, go }) => {
  const i = nav.findIndex(([id]) => id === page);
  const step = (n) => String(n + 1).padStart(2, "0");
  const jump = nav
    .map(([id, label], n) =>
      go(id, step(n) + " · " + label, n === i ? "f-active" : ""),
    )
    .join("");
  return `<style>
    .focus-flow{max-width:740px;margin:auto;min-width:0;overflow-wrap:anywhere}
    .focus-flow .f-guide{display:flex;align-items:center;gap:1rem;padding-block:.65rem}
    .focus-flow .f-sequence{flex:1;display:flex;gap:4px}
    .focus-flow .f-sequence i{flex:1;height:4px;background:var(--line);border-radius:6px}
    .focus-flow .f-sequence .here{background:var(--accent)}
    .focus-flow .f-count{color:var(--muted);font-variant-numeric:tabular-nums;letter-spacing:.08em;font-size:.8rem}
    .focus-flow .f-menu{min-width:0;flex-shrink:0}
    .focus-flow .f-menu summary{list-style:none;font-size:.9rem;font-weight:650;cursor:pointer;min-height:44px;display:flex;align-items:center;gap:10px}
    .focus-flow .f-menu summary::-webkit-details-marker{display:none}
    .focus-flow .f-menu summary:before{content:'';display:block;width:16px;height:5px;border-block:2px solid}
    .focus-flow .f-menu summary:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
    .focus-flow .f-guide:has(details[open]){display:block}
    .focus-flow .f-guide:has(details[open]) :is(.f-count,.f-sequence){display:none}
    .focus-flow .f-menu nav{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,145px),1fr));gap:6px}
    .focus-flow .f-active{background:var(--ink);color:var(--paper)}
    .focus-flow .f-name{font-weight:750;letter-spacing:-.04em;font-size:clamp(1.85rem,5vw,3rem);line-height:1.08;margin:.3rem 0 1.3rem}
    .focus-flow .f-turn{display:flex;justify-content:space-between;gap:8px;margin:1.3rem 0;flex-wrap:wrap}
    .focus-flow .f-turn button{max-width:100%;white-space:normal}
    .focus-flow .f-turn .f-next{margin-left:auto}
  </style>
  <div class="focus-flow">
    <div class="f-guide">
      <details class="f-menu"><summary>All sections</summary><nav aria-label="Sections">${jump}</nav></details>
      <div class="f-sequence" aria-hidden="true">${nav.map((_, n) => `<i class="${i === n ? "here" : ""}"></i>`).join("")}</div>
      ${i >= 0 ? `<span class="f-count">Section ${step(i)} / ${step(nav.length - 1)}</span>` : ""}
    </div>
    <h1 class="f-name">${title}</h1>
    ${body}
    <nav class="f-turn" aria-label="Adjacent sections">
      ${i > 0 ? go(nav[i - 1][0], "← " + nav[i - 1][1]) : ""}
      ${nav[i + 1] ? go(nav[i + 1][0], nav[i + 1][1] + " →", "f-next") : go(nav[0][0], "Back to " + nav[0][1], "f-next")}
    </nav>
  </div>`;
};

// A persistent week strip makes time the primary navigation axis.
layouts.week = ({ role, page, nav, body, title, go, state }) => {
  const calendar = role === "Trainee" && !state.closed && !state.paused;
  const dates = calendar
    ? days
        .map(
          (day, n) => `
    <button type="button" data-day="${n}" aria-pressed="${n === state.day}"
      >
      <span>${day}</span><strong>${14 + n}</strong>
      <span class="w-session">${state.rest ? "Activities only" : esc(plan(n))}</span>
      <i aria-hidden="true" class="${state.rest || plan(n) === "Recovery" ? "rest" : "train"}"></i>
    </button>`,
        )
        .join("")
    : "";
  return `<style>
    .week-flow{min-width:0;overflow-wrap:anywhere;container-type:inline-size}
    .week-flow .w-month{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:1rem 0;flex-wrap:wrap}
    .week-flow .w-month strong{font-size:1.35rem;letter-spacing:-.03em}
    .week-flow .w-key{display:flex;align-items:center;gap:6px;color:var(--muted);font-size:.85rem}
    .week-flow .w-key i,.week-flow .w-strip i{display:block;width:7px;height:7px;border-radius:50%;box-sizing:border-box}
    .week-flow .train{background:currentColor}
    .week-flow .rest{border:1px solid currentColor}
    .week-flow .w-strip{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:clamp(2px,.8cqw,12px);margin-bottom:1.4rem}
    .week-flow .w-strip button{display:flex;flex-direction:column;gap:6px;align-items:center;justify-content:center;font-size:.8rem;background:var(--soft);color:var(--ink);border:1px solid transparent;padding:12px 0;min-width:0;border-radius:var(--radius);line-height:1.35}
    .week-flow .w-strip strong{font-size:clamp(1rem,3cqw,1.7rem);font-weight:650}
    .week-flow .w-strip button:hover{border-color:currentColor}
    .week-flow .w-strip button[aria-pressed=true],.week-flow .w-tabs .w-selected{background:var(--accent);color:var(--onaccent)}
    .week-flow .w-session{font-size:.8rem}
    .week-flow .w-tabs{display:flex;gap:5px;flex-wrap:wrap;align-content:flex-start}
    .week-flow .w-tabs button{padding:.5rem .8rem;font-size:.9rem;white-space:normal;max-width:100%}
    .week-flow .w-page{display:grid;grid-template-columns:1fr;gap:1.2rem;min-width:0}
    .week-flow .w-detail{min-width:0}
    .week-flow .w-title{font-size:clamp(1.5rem,3cqw,2.2rem);margin:0 0 1rem;line-height:1.15;letter-spacing:-.035em}
    @container(max-width:830px){.week-flow .w-session{display:none}}
    @container(max-width:300px){.week-flow .w-strip button{font-size:.7rem}}
    @container(min-width:780px){
      .week-flow .w-page{grid-template-columns:minmax(150px,19%) minmax(0,1fr);gap:3cqw}
      .week-flow .w-tabs{display:grid;grid-template-columns:minmax(0,1fr);border-right:1px solid var(--line);padding-right:2cqw}
      .week-flow .w-tabs button{justify-content:flex-start;text-align:left}
    }
  </style>
  <div class="week-flow">
    <div class="w-month"><strong>${calendar ? "14 – 20 June" : role + " workspace"}</strong>
      ${calendar ? '<span class="w-key"><i class="train"></i>Training &nbsp; <i class="rest"></i>Recovery</span>' : ""}
    </div>
    ${calendar ? `<div class="w-strip" role="group" aria-label="Choose a day">${dates}</div>` : ""}
    <div class="w-page">
      <nav class="w-tabs" aria-label="Sections">${nav.map(([id, label]) => go(id, label, page === id ? "w-selected" : "")).join("")}</nav>
      <div class="w-detail"><h1 class="w-title">${title}</h1>${body}</div>
    </div>
  </div>`;
};
