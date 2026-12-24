// All service, recovery, and deployment results are local simulation data.
function ops(page, state) {
  const d = state.devOps || {};
  const button = (action, label, primary = false) =>
    `<button type="button" data-op="${action}" class="${primary ? "primary" : ""}">${label}</button>`;
  const card = (title, content) =>
    `<section class="card"><h2>${title}</h2>${content}</section>`;
  const frame = (content) =>
    `<p class="muted">Developer simulation · Fictional records and services</p><div aria-live="polite">${content}</div>`;
  const incident = d.fixed
    ? "Service restored"
    : "1 alert · Report processing stalled";
  if (page === "incident") {
    return frame(
      card(
        incident,
        `<p>Job 084 · 06:40 · Two retries exhausted. One report is protected from a missed workout.</p>
      ${d.analysis ? "<p><strong>Agent diagnosis</strong></p><p>The Training API stopped after the file upload. The receipt is missing. Retry the original job first. If the record is unavailable, restore it from the verified snapshot.</p>" : button("diagnose", "Send redacted report to agent", true)}`,
      ) +
        (d.analysis
          ? card(
              "Recovery",
              d.fixed
                ? `<p>Training API healthy. ${d.fixed} One receipt confirmed, one credit recorded, no duplicate or missed workout.</p>${button("repeat", "Replay incident")}`
                : `<p>Both paths reuse the original submission ID. No evidence is shown here.</p><div class="row">${button("retry", "Retry job", true)}${button("restore", "Recover from snapshot")}</div>`,
            )
          : ""),
    );
  }
  if (page === "release") {
    const options = ["Retry in place", "Open a recovery panel"];
    const devices = ["Android", "iOS", "Desktop"];
    const passed = d.passed || 0;
    return frame(
      card(
        "Design review",
        `<p>Trainees want to recover an interrupted upload without losing the note. The trainer should see one report.</p>
        <p><strong>Agent comparison</strong></p>
        <p>Retry in place keeps the note visible. A separate panel has room for diagnosis but adds a step.</p>
        <div class="row">${d.live ? "" : options.map((label, i) => button("choose" + i, label, d.option === i)).join("")}</div>
        ${d.option !== undefined ? `<p>Selected · ${options[d.option]}</p>${!d.built ? button("build", "Delegate to coding agent", true) : ""}` : ""}`,
      ) +
        (d.built
          ? card(
              "Agent changes",
              `<p>${options[d.option]} · Reuse the submission ID and keep the draft until receipt.</p><p>React form and FastAPI retry handler changed. Infrastructure template inspected. No resource changes required.</p>
        ${devices
          .slice(0, passed)
          .map(
            (name) =>
              `<p><strong>${name} · Passed</strong><br>Trainee kept the note and received confirmation. Trainer saw one report. Developer saw one job complete.</p>`,
          )
          .join("")}
        ${
          passed < 3
            ? button("verify", "Run agent checks on " + devices[passed], true)
            : d.live
              ? "<p><strong>Web update published</strong></p><p>The next visit loads the updated application without installation.</p>"
              : `<div class="row">${button("publish", "Approve and publish web update", true)}${button("revise", "Request revision")}</div>`
        }`,
            )
          : ""),
    );
  }
  return frame(
    `<div class="grid">` +
      card(
        "Monthly spend",
        `<strong style="font-size:2rem">$6.80</strong><p>$3.20 below the $10 target</p>
      ${button("cost", d.cost ? "Hide costs" : "Show costs")}
      ${d.cost ? "<p>Generation $4.00<br>Storage and backups $1.15<br>Compute and delivery $1.00<br>Logs and identity $0.65</p>" : ""}`,
      ) +
      card(
        "Managed services",
        `<p>One AWS account · Automatic backups and scheduled checks</p>${button("services", d.services ? "Hide services" : "Inspect services")}${d.services ? `<p>Training API · ${d.fixed ? "Healthy" : "Action needed"}<br>Workout and Notification Coordinator · Healthy<br>Training Database · Snapshot verified<br>Web delivery · Healthy</p>` : ""}`,
      ) +
      card(
        incident,
        `<p>Routine retries run automatically. Only exceptions need your attention.</p>${button("alert", d.digest ? "Use immediate alerts" : "Group alerts in a digest")}<p>Delivery · ${d.digest ? "Daily digest" : "Immediate"}</p>`,
      ) +
      card(
        "Web release",
        `<p>Upload recovery · ${d.live ? "Published" : d.built ? "Under review" : "Awaiting design choice"}</p><p class="muted">Review the agent’s work in the release view.</p>`,
      ) +
      "</div>",
  );
}

function opsAction(action, state) {
  const d = (state.devOps ||= {});
  switch (action) {
    case "cost":
    case "services":
      d[action] = !d[action];
      break;
    case "alert":
      d.digest = !d.digest;
      break;
    case "diagnose":
      d.analysis = true;
      break;
    case "retry":
    case "restore":
      if (d.analysis)
        d.fixed =
          action === "retry"
            ? "Original job rerun."
            : "Verified record restored.";
      break;
    case "repeat":
      d.fixed = null;
      d.analysis = false;
      break;
    case "choose0":
    case "choose1":
      d.option = Number(action.slice(-1));
      d.built = false;
      d.passed = 0;
      d.live = false;
      break;
    case "build":
      if (d.option !== undefined) d.built = true;
      break;
    case "verify":
      if (d.built) d.passed = Math.min(3, (d.passed || 0) + 1);
      break;
    case "publish":
      if (d.passed === 3) d.live = true;
      break;
    case "revise":
      d.built = false;
      d.passed = 0;
      break;
  }
}
