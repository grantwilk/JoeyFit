// Both shells leave form fields and task state to the shared simulation.
(() => {
  const tools = {
    today: ["M3 13h4l3-9 4 16 3-9 2 2h2", "Open the daily plan"],
    week: [
      "M4 6h16v14H4zM4 10h16M8 4v4m8-4v4",
      "Look ahead and check availability",
    ],
    progress: [
      "M4 20V4m0 16h16M9 15v-3m5 3V8m5 7V5",
      "See what counts toward the goal",
    ],
    profile: [
      "M15 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0m-10 12a7 6 0 0 1 14 0",
      "Share changes and limits",
    ],
    join: ["M12 5v14M5 12h14", "Check the invitation"],
    review: ["M5 4h14v16H5zM8 11l3 3 5-5", "Inspect evidence and exceptions"],
    program: ["M4 5h16v5H4zm0 9h16v5H4z", "Refine levels and criteria"],
    manage: [
      "M4 8h5m4 0h7m-16 8h10m4 0h2M9 6h4v4H9zm5 8h4v4h-4z",
      "Decide the next step",
    ],
    invite: ["M3 5h18v14H3zm0 0 9 8 9-8", "Bring a trainee on board"],
    ops: ["M3 13h4l3-9 4 16 3-9 2 2h2", "Check service health and costs"],
    incident: [
      "M12 3 2 20h20zM12 10v4m0 3v.1",
      "Investigate service interruptions",
    ],
    release: [
      "M12 16V3m-5 5 5-5 5 5M4 14v6h16v-6",
      "Review changes before delivery",
    ],
  };
  const status = (role, state) =>
    role === "Developer"
      ? "Operations"
      : state.closed
        ? "Program complete"
        : state.paused
          ? "Training paused"
          : state.done
            ? "Workout reported"
            : "Training active";

  const icon = (id) =>
    `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${tools[id]?.[0] || "M5 12h14"}"/></svg>`;
  const link = (go, id, text, page) =>
    id === page
      ? `<div class="fb-link fb-current" aria-current="page">${text}</div>`
      : go(id, text, "fb-link");
  const shellCSS = `<style>
    .fb-shell {max-width:1190px;margin:0 auto;display:grid;grid-template-columns:clamp(210px,22vw,258px) minmax(0,1fr);gap:clamp(18px,4vw,60px);align-items:start;padding:clamp(14px,3vw,40px);color:var(--ink)}
    .fb-shell .fb-content,.fb-shell .fb-panel {min-width:0;overflow-wrap:anywhere}
    .fb-shell .fb-kicker {font-size:.71rem;font-weight:750;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
    .fb-shell .fb-link {display:flex;align-items:center;gap:12px;text-align:left;justify-content:flex-start;min-height:48px;line-height:1.3;font-size:.94rem;padding:12px 14px;width:100%;border:none;box-shadow:none;background:transparent;color:inherit;border-radius:var(--radius);font-weight:550;white-space:normal}
    .fb-shell .fb-link svg {flex:none}
    .fb-shell button.fb-link:hover {background:var(--soft);color:var(--ink);text-decoration:underline}
    .fb-shell .fb-current {background:var(--accent);color:var(--onaccent);font-weight:700}
    .fb-shell .fb-mobile {display:none}
    .fb-shell .fb-mobile summary {display:flex;justify-content:space-between;align-items:center;cursor:pointer;gap:8px;min-height:48px;padding:8px 12px;font-weight:650}
    .fb-shell .fb-mobile summary::-webkit-details-marker {display:none}
    .fb-shell .fb-mobile summary::after {content:'+';font-size:1.3rem}
    .fb-shell .fb-mobile[open] summary::after {content:'−'}
    .fb-shell .fb-label {font-size:clamp(1.65rem,3.2vw,2.45rem);font-weight:700;letter-spacing:-.035em;line-height:1.15;margin:8px 0 22px}
    @media(max-width:800px){
      .fb-shell {display:block;padding:12px}
      .fb-shell .fb-panel {display:none}
      .fb-shell .fb-mobile {display:block;border:1px solid var(--line);border-radius:var(--radius);margin:0 0 18px;background:var(--paper)}
      .fb-shell .fb-label {margin-bottom:16px}
    }
  </style>`;
  layouts.desk = ({ page, role, nav, body, title, go, state }) => {
    const menu = `<nav class="fb-desk-nav" aria-label="${role} sections">${nav
      .map(([id, label]) =>
        link(go, id, icon(id) + "<span>" + label + "</span>", page),
      )
      .join("")}</nav>`;
    return `${shellCSS}<style>
      .fb-desk .fb-panel {position:sticky;top:18px;border-right:1px solid var(--line);padding:6px 18px 18px 0}
      .fb-desk .fb-panel .fb-kicker {display:block;margin:0 14px 22px}
      .fb-desk .fb-desk-nav {display:grid;gap:5px}
      .fb-desk .fb-meta {display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line);padding-bottom:14px;margin-bottom:18px}
      .fb-desk .fb-status {display:inline-flex;align-items:center;gap:8px;font-size:.85rem;font-weight:600}
      .fb-desk .fb-status::before {content:'';width:8px;height:8px;border-radius:50%;background:currentColor}
      .fb-desk .fb-mobile .fb-desk-nav {padding:6px}
    </style>
    <div class="fb-shell fb-desk">
      <aside class="fb-panel"><span class="fb-kicker">${role} desk</span>${menu}</aside>
      <details class="fb-mobile"><summary>${role} menu</summary>${menu}</details>
      <div class="fb-content">
        <div class="fb-meta"><span class="fb-kicker">Jun 14 – 20</span><span class="fb-status">${status(role, state)}</span></div>
        <h1 class="fb-label">${title}</h1>
        ${body}
      </div>
    </div>`;
  };
  layouts.inbox = ({ page, role, nav, body, title, go, state }) => {
    const priority =
      role === "Trainee"
        ? state.closed || state.done
          ? "progress"
          : state.paused
            ? "profile"
            : "today"
        : role === "Trainer"
          ? state.paused
            ? "manage"
            : "review"
          : "ops";
    const items = [...nav].sort(
      ([a], [b]) => Number(b === priority) - Number(a === priority),
    );
    const queue = `<nav class="fb-queue" aria-label="${role} actions">${items
      .map(([id, label], index) => {
        const detail =
          id === "today" && (state.done || state.paused || state.closed)
            ? status(role, state)
            : tools[id]?.[1] || "";
        return `<div class="fb-row">${index < 2 ? `<div class="fb-kicker">${index ? "Also available" : "Suggested"}</div>` : ""}${link(go, id, `<span><strong>${label}</strong><span class="fb-detail">${detail}</span></span><span aria-hidden="true">›</span>`, page)}</div>`;
      })
      .join("")}</nav>`;
    return `${shellCSS}<style>
      .fb-shell.fb-inbox {grid-template-columns:minmax(246px, 31%) minmax(0,1fr);gap:0}
      .fb-inbox .fb-link {justify-content:space-between;border-radius:0;min-height:76px;padding:14px 18px}
      .fb-inbox .fb-link strong {font-size:1rem;font-weight:680}
      .fb-inbox .fb-detail {display:block;font-size:.84rem;font-weight:450;line-height:1.45;margin-top:4px}
      .fb-inbox .fb-link:focus-visible {outline-offset:-4px}
      .fb-inbox .fb-queue {display:block}
      .fb-inbox .fb-row+.fb-row {border-top:1px solid var(--line)}
      .fb-inbox .fb-row .fb-kicker {padding:16px 18px 8px}
      .fb-inbox .fb-queue-title {background:var(--soft);padding:18px;font-size:1.15rem;font-weight:700}
      .fb-inbox .fb-panel {border:1px solid var(--line);border-radius:var(--radius);overflow:hidden}
      .fb-inbox .fb-content {padding:4px 0 0 clamp(20px,3vw,44px)}
      .fb-inbox .fb-mobile summary {background:var(--soft);border-radius:var(--radius)}
      @media(max-width:800px){.fb-inbox .fb-content {padding:0}.fb-inbox .fb-link {min-height:64px;padding:10px 14px}}
    </style>
    <div class="fb-shell fb-inbox">
      <aside class="fb-panel"><div class="fb-queue-title">${role} inbox</div>${queue}</aside>
      <details class="fb-mobile"><summary>Browse ${role.toLowerCase()} actions (${nav.length})</summary>${queue}</details>
      <div class="fb-content">
        <div class="fb-kicker">${title === "Components" ? "Design library" : tools[page]?.[1] || status(role, state)}</div>
        <h1 class="fb-label">${title}</h1>
        ${body}
      </div>
    </div>`;
  };
})();
