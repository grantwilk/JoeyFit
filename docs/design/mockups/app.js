const $ = (id) => document.getElementById(id),
  days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  sessions = [
    "Easy walk",
    "Recovery",
    "Core stability",
    "Recovery",
    "Band strength",
    "Recovery",
    "Recovery",
  ];
const names = { focus: "Focus", week: "Week", desk: "Desk", inbox: "Inbox" };
const routes = {
  Trainee: {
    today: "Today",
    week: "Weekly plan",
    progress: "Progress",
    profile: "Training limits",
    join: "Get started",
  },
  Trainer: {
    review: "Weekly review",
    program: "Plan builder",
    manage: "Level decisions",
    invite: "Invite & setup",
  },
  Developer: { ops: "Operations", incident: "Recovery", release: "Delivery" },
};
const clean = () => ({
  sub: true,
  day: 2,
  done: false,
  paused: false,
  closed: false,
  level: 2,
  claim: "Open",
  reports: {},
  target: "Three active days a week for three weeks",
  minutes: 15,
  equipment: "Resistance band",
  limit: "",
  alerts: "Weekly",
  events: [],
  levelNames: ["Routine", "Stability", "Strength"],
});
let state = clean(),
  layout = "",
  page = "",
  role = "Trainee",
  theme = "",
  library = false;
const esc = (v) =>
  String(v)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
const btn = (act, label, c = "") =>
  `<button type="button" class="${c}" data-act="${act}">${label}</button>`;
const go = (id, label, c = "") => btn("go:" + id, label, c);
const select = (id, list, value) =>
  `<select aria-label="${id}" id="${id}">${Object.entries(list)
    .map(
      ([k, v]) =>
        `<option value="${k}" ${k === value ? "selected" : ""}>${v}</option>`,
    )
    .join("")}</select>`;
const field = (id, label, v = "") =>
  `<label>${label}<input id="${id}" value="${esc(v)}"></label>`;
const card = (title, content) =>
  `<section class="card"><h2>${title}</h2>${content}</section>`;
const line = (a, b) =>
  `<div class="row between lineitem"><div>${a}</div>${b}</div>`;
const pill = (x) => `<span class="badge">${x}</span>`;
const artwork =
  '<svg class="art" aria-hidden="true" viewBox="0 0 160 180" fill="none" stroke="currentColor" stroke-width="2">' +
  Array.from(
    { length: 12 },
    (_, i) =>
      `<ellipse cx="95" cy="90" rx="${32 + i * 3}" ry="81" transform="rotate(${i * 8} 95 90)"/>`,
  ).join("") +
  "</svg>";
const hero = (label, title, sub, action) =>
  `<section class="hero">${themes[theme]?.art || artwork}<div class="eyebrow">${label}</div><h2>${title}</h2><p>${sub}</p>${action}</section>`;
const modal = $("modal");
function show(title, content) {
  modal.setAttribute("aria-label", title);
  modal.innerHTML = `<div class="row between"><h2>${title}</h2>${btn("close", "Close")}</div>${content}`;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
const values = (id) => $(id)?.value.trim() || "";
const level = () => esc(state.levelNames[state.level - 1]);
const status = () =>
  state.closed
    ? "Program complete"
    : state.paused
      ? "Paused"
      : "Level " + state.level + " · " + level();
const session = (i) =>
  state.reports[i]?.name ||
  state.overrides?.[i] ||
  (i === 2 && state.level !== 2
    ? state.level === 1
      ? "Easy walk"
      : "Band strength"
    : sessions[i]);
const plan = (i) =>
  state.reports[i]?.name ||
  (session(i) === "Recovery"
    ? "Recovery"
    : state.limit
      ? "Review needed"
      : session(i));
function navigate(id, msg = "") {
  role = Object.keys(routes).find((r) => routes[r][id]) || role;
  page = id;
  library = false;
  render(msg);
}
function render(msg = "") {
  const previous = document.activeElement,
    inline = previous?.dataset.op || previous?.dataset.act;
  const retain =
    !modal.open &&
    $("app").contains(previous) &&
    inline &&
    !inline.startsWith("go:") &&
    !!(
      previous.dataset.op ||
      [
        "pause",
        "grant",
        "rest",
        "guide",
        "profile",
        "limits",
        "confirm",
        "notify",
        "accept",
        "approve",
        "reject",
        "invite",
        "savegoal",
      ].includes(inline)
    );
  if (modal.open) modal.close();
  $("notice").textContent = msg;
  const tools = $("tools"),
    app = $("app");
  if (!layout) {
    tools.innerHTML = "";
    app.innerHTML = `<div class="home"><p class="eyebrow">Training studio / Interactive studies</p><h1>Choose a workflow</h1><p>Same training week, four ways to move through it. Switch roles to see both sides of a decision.</p>${btn("map", "Explore all scenarios", "primary")}<div class="grid">${Object.entries(
      names,
    )
      .map(([id, n], i) =>
        btn(
          "layout:" + id,
          `<div class="preview ${id}"><i></i><i></i><i></i></div><h2>0${i + 1} · ${n}</h2>${["Follow one task at a time.", "Choose a day, then review the plan.", "Keep the full workspace in reach.", "Triage work from a queue."][i]}`,
          "card",
        ),
      )
      .join(
        "",
      )}</div><p>Fictional data · Local simulation · Refresh to reset</p><div id="styles"></div></div>`;
    if (window.styleHome) styleHome();
    scrollTo(0, 0);
    return;
  }
  const nav = Object.entries(routes[role]);
  tools.innerHTML =
    btn("home", "Studio") +
    select("Layout", names, layout) +
    select(
      "Role",
      Object.fromEntries(Object.keys(routes).map((r) => [r, r])),
      role,
    ) +
    btn("map", "Scenarios") +
    btn("reset", "Reset");
  styleTools();
  const body = library
    ? components()
    : `<div class="stack">${role === "Developer" ? ops(page, state) : content()}</div>`;
  document.body.dataset.flow = layout;
  app.innerHTML = layouts[layout]({
    page,
    role,
    nav,
    body,
    title: library ? "Components" : routes[role][page],
    go,
    state,
  });
  const restore =
    retain &&
    Array.from(app.querySelectorAll("button")).find(
      (b) => (b.dataset.op || b.dataset.act) === inline && b.offsetWidth,
    );
  if (restore) restore.focus({ preventScroll: true });
  else {
    app.focus({ preventScroll: true });
    scrollTo(0, 0);
  }
}
function content() {
  const s = state,
    i = s.day,
    work = plan(i),
    receipt = s.reports[i],
    claim = s.claim === "Accepted",
    running = !s.closed && !s.paused;
  const summary = `<p>Last week · 2 of 3 workouts</p><p class="muted">Friday missed. Start again with the next scheduled session. One missed day doesn’t change your level.</p>`;
  const history =
    s.events.map((e) => line(e, "")).join("") ||
    '<p class="muted">Routine completed · 9 sessions over three weeks</p>';
  const limit =
    field("limit", "Temporary limit", s.limit) +
    field("until", "Through", s.until || "20 June") +
    btn("limits", "Update limits");
  const goal = card(
    "Level check",
    line(
      esc(s.rules?.[s.level - 1] || "Complete a practice session"),
      pill(s.claim),
    ) +
      (s.sub && !s.rest
        ? "<p>Approved substitute for Wednesday’s session.</p>"
        : "<p>Independent activity · No workout credit.</p>") +
      (!claim && s.claim !== "Pending" && !s.closed
        ? btn("claim", "Report activity")
        : ""),
  );
  const overview =
    line("Program target", esc(s.target)) +
    line("Routine maintenance", esc(s.keeps?.[0] || "3 days / week")) +
    line("This week", Object.keys(s.reports).length + " of 3 workouts");
  if (s.closed && !["progress", "review", "program"].includes(page))
    return hero(
      "Program complete",
      "You made it",
      "A routine built one session at a time.",
      go(role === "Trainer" ? "review" : "progress", "Open history", "primary"),
    );
  switch (page) {
    case "today":
      if (s.draft)
        return card(
          "Waiting for setup",
          "Your trainer needs to approve the first level and target." +
            go("program", "Open trainer preview"),
        );
      if (s.invite && !s.joined)
        return card("Invitation waiting", go("join", "Join training"));

      if (s.paused)
        return hero(
          "On hold",
          "Take a break",
          "Your progress is saved. Your trainer will resume your plan.",
          go("progress", "Review progress"),
        );
      const ready =
        !receipt && i === 2 && work !== "Recovery" && !s.limit && !s.rest;
      const items =
        work === "Easy walk"
          ? ["Comfortable walk", "Cool down"]
          : work === "Band strength"
            ? ["Band row", "Band press"]
            : ["Dead bug", "Glute bridge", "Bird dog"];
      return (
        hero(
          days[i] + " " + (14 + i) + " June · " + status(),
          receipt ? "Workout logged" : s.rest ? "No workout" : work,
          receipt
            ? esc(receipt.name) + " · Credited"
            : s.rest
              ? "Complete the level check when ready."
              : work === "Recovery"
                ? "Rest day · No report required"
                : s.limit
                  ? "Work withheld · Trainer notified"
                  : s.minutes + " min · " + esc(s.equipment),
          ready
            ? btn("start", "Start workout →", "primary")
            : go("week", "See week", "primary"),
        ) +
        (i === 2 && !receipt && !s.rest
          ? '<span class="muted">Monday missed · Return with your next session.</span>'
          : "") +
        (receipt
          ? card(
              "Receipt",
              esc(receipt.proof) + " · " + esc(receipt.note || "No note"),
            )
          : s.limit
            ? card("Restriction", esc(s.limit) + " through " + esc(s.until))
            : s.rest || work === "Recovery"
              ? goal
              : card(
                  "Session plan",
                  items
                    .map(
                      (n, j) =>
                        `<details><summary>${j + 1} · ${n} · ${Math.floor(s.minutes / items.length)} min</summary>${guide[n]}</details>`,
                    )
                    .join("") +
                    (ready
                      ? btn("report", "Log workout")
                      : "<p>Preview only</p>"),
                )) +
        (layout === "desk"
          ? card("Weekly rhythm", rhythm() + go("progress", "View progress →"))
          : go("progress", "View progress"))
      );
    case "week":
      if (layout === "inbox" && !s.paused)
        return (
          card(
            "Action queue",
            line(
              "1 · " + (s.done ? "Receipt ready" : "Daily plan"),
              btn("open", s.done ? "View receipt" : "Start here", "primary"),
            ) +
              line("2 · Practice session", go("progress", s.claim)) +
              line("3 · Monday missed", go("profile", "Check limits")),
          ) +
          card(
            "Next sessions",
            summary +
              days
                .map((d, j) =>
                  line(
                    d + " " + (14 + j),
                    s.paused ? "Paused" : s.rest ? "No workout" : esc(plan(j)),
                  ),
                )
                .join(""),
          ) +
          goal
        );
      return (
        card(
          "14 – 20 June",
          days
            .map((day, j) =>
              line(
                day +
                  " " +
                  (14 + j) +
                  " · " +
                  (s.paused ? "Paused" : s.rest ? "No workout" : esc(plan(j))),
                `<button data-day="${j}">${s.reports[j] ? "Logged" : j === 0 ? "Missed" : j === 2 ? "Today" : sessions[j] === "Recovery" ? "Rest" : s.minutes + " min"} ›</button>`,
              ),
            )
            .join(""),
        ) +
        card("Weekly update", summary + go("today", "Open selected day")) +
        goal
      );
    case "progress":
      return (
        hero(
          status(),
          s.closed ? "Program complete" : level(),
          s.closed
            ? "Your consistency award · 3 steady weeks"
            : "9 sessions built your routine",
          s.closed ? pill("Consistency award") : go("week", "See schedule"),
        ) +
        card("Your foundation", overview) +
        goal +
        card(
          "Training history",
          history +
            Object.values(s.reports)
              .map((r) => line(esc(r.name), esc(r.proof) + " " + esc(r.note)))
              .join(""),
        )
      );
    case "profile":
      return (
        card(
          "Availability & equipment",
          field("minutes", "Time available (minutes)", s.minutes) +
            field("equipment", "Equipment", s.equipment) +
            field("energy", "Circumstances", s.energy || "Full work week") +
            btn("profile", "Save changes", "primary"),
        ) +
        card("Restrictions", limit) +
        card(
          "Private records",
          "Only you and your trainer can view your evidence.",
        )
      );
    case "join":
      return (
        card(
          "Trainer invitation",
          s.joined
            ? "Invitation accepted · Private coaching"
            : btn("accept", "Accept invitation", "primary"),
        ) +
        card(
          "Starting point",
          field(
            "experience",
            "Experience",
            s.experience || "Getting back into training",
          ) +
            field("why", "Motivation", s.why || "More energy") +
            field("equipment", "Equipment", s.equipment) +
            btn("confirm", "Confirm details"),
        ) +
        card(
          "Phone setup",
          "<p>Android · Install from browser menu<br>iOS · Share → Add to Home Screen</p>" +
            btn(
              "notify",
              s.notifications ? "Reminders enabled" : "Enable reminders",
            ) +
            btn("daily", "Preview daily alert") +
            btn("weekly", "Weekly alert"),
        )
      );
    case "invite":
      return (
        card(
          "Private invitation",
          field("email", "Fictional recipient", "trainee@example.test") +
            btn("invite", "Create invitation", "primary") +
            (s.invite ? go("join", "Open as trainee") : ""),
        ) +
        card(
          "Shared starting point",
          field("experience", "Experience", s.experience || "Returning") +
            field("equipment", "Equipment", s.equipment) +
            btn("confirm", "Save inputs"),
        ) +
        card(
          "Trainer notifications",
          "Missed workouts " +
            select(
              "Alerts",
              {
                Immediate: "Immediate",
                Daily: "Daily digest",
                Weekly: "Weekly digest",
              },
              s.alerts,
            ) +
            " Milestones " +
            select(
              "Milestones",
              { Immediate: "Immediate", Daily: "Daily", Weekly: "Weekly" },
              s.milestones || "Immediate",
            ) +
            btn(
              "notify",
              s.trainerPhone ? "Device connected" : "Connect phone",
            ),
        )
      );
    case "program":
      if (s.closed)
        return card(
          "Completed plan",
          overview + btn("fresh", "Start from scratch"),
        );
      return (
        (s.previousProgram
          ? btn("archive", "Return to completed program")
          : "") +
        card(
          "Program target",
          field("target", "Verifiable outcome", s.target) +
            btn("suggest", "Suggest levels") +
            btn("savegoal", "Save target", "primary"),
        ) +
        card(
          "Levels",
          s.levelNames
            .map((n, j) =>
              line(j + 1 + " · " + esc(n), btn("edit:" + j, "Edit " + (j + 1))),
            )
            .join("") + btn("add", "Add level"),
        ) +
        card(
          "Generate workouts",
          field(
            "guide",
            "Guidance",
            s.guidance || "Easy exercises within available time",
          ) +
            field("minutes", "Available minutes", s.minutes) +
            btn("guide", "Update plan") +
            btn(
              "sub",
              s.sub
                ? "Substitute Wednesday · On"
                : "Substitute Wednesday · Off",
            ) +
            btn("rest", s.rest ? "Enable workouts" : "Use activities only"),
        )
      );
    case "review":
      return (
        hero(
          "Weekly check-in",
          s.closed ? "Completed" : status(),
          s.closed ? "Read-only history" : "Last week · 2 / 3 sessions",
          s.closed
            ? pill("Archived")
            : go("manage", "Review decisions →", "primary"),
        ) +
        card("Results", summary + overview + history) +
        card(
          "Evidence",
          Object.entries(s.reports)
            .map(([k, r]) =>
              line(
                esc(r.name) + " · " + esc(r.proof) + " " + esc(r.note),
                s.closed ? "" : btn("remove:" + k, "Remove credit"),
              ),
            )
            .join("") || "No new workout reports",
        ) +
        (s.closed
          ? go("program", "View program")
          : card(
              "Pending decisions",
              line("Practice session", pill(s.claim)) +
                esc(s.claimNote || "") +
                (s.claim === "Pending"
                  ? '<div class="row">' +
                    btn("approve", "Approve", "primary") +
                    btn("reject", "Return to unmet") +
                    "</div>"
                  : "") +
                go("manage", "Check eligibility"),
            ) +
            card(
              "Coming up",
              line("Limit", esc(s.limit || "None")) +
                line("Wednesday", esc(plan(2))) +
                line("Friday", esc(plan(4))) +
                btn("override", "Replace workout") +
                go("invite", "Configure alerts") +
                btn("weekly", "Weekly alert"),
            ))
      );
    case "manage":
      return (
        card(
          "Current level · " + level(),
          overview +
            line("Completion", pill(s.claim)) +
            line("Maintenance", "2 / 3 last week") +
            '<div class="row">' +
            btn("grant", "Grant exception") +
            btn("promote", "Promote", "primary") +
            btn("back", "Revisit foundation") +
            btn("return", "Restore previous level") +
            "</div>",
        ) +
        card(
          "Availability",
          limit +
            line(
              "Time conflict",
              s.minutes < 10 ? "Review maintenance load" : "Fits plan",
            ) +
            btn("pause", s.paused ? "Resume training" : "Pause by agreement"),
        ) +
        card(
          "Target decision",
          esc(s.target) +
            "<p>Confirm target criteria before closing.</p>" +
            btn("finish", "Review completion"),
        )
      );
  }
}
const guide = {
  "Dead bug":
    "Lie on your back and slowly extend opposite limbs to practice trunk control.",
  "Glute bridge":
    "Lift your hips with feet planted to work the back of the hips.",
  "Bird dog": "From hands and knees, reach opposite limbs for balance.",
  "Band row": "Draw elbows back against the band to practice pulling.",
  "Band press": "Press forward with a steady torso to practice pushing.",
  "Comfortable walk": "Choose a comfortable pace for easy movement.",
  "Cool down": "Ease your pace to finish.",
};
const scenarios = [
  ["program", "Build the program"],
  ["join", "Accept an invitation"],
  ["today", "Complete a workout"],
  ["review", "Review evidence"],
  ["manage", "Approve and advance"],
  ["progress", "Maintain earlier levels"],
  ["week", "Recover after a miss"],
  ["manage", "Pause and resume"],
  ["manage", "Rebuild a foundation"],
  ["manage", "Complete the program"],
];
function map() {
  show(
    "Scenario directory",
    "<p>Choose a starting point. Changes carry across roles. Reset restores the sample week.</p>" +
      scenarios
        .map(([id, label], j) => line("USECASE-" + (j + 1), go(id, label)))
        .join("") +
      '<h3>Story shortcuts</h3><label>Search by ID or keyword<input id="storySearch" type="search" placeholder="Try evidence"></label><small role="status" id="resultCount">69 stories</small>' +
      stories
        .map(
          ([id, label, to]) =>
            `<details><summary>${id}</summary><p>${label}</p>${go(to, "Open scenario")}</details>`,
        )
        .join(""),
  );
}
function report() {
  show(
    "Report workout",
    "<p>Sample evidence only · Nothing is uploaded.</p>" +
      select(
        "Proof",
        { Photo: "Sample workout photo", Record: "Sample activity record" },
        "Photo",
      ) +
      field("note", "Optional note") +
      '<div class="row">' +
      btn("submit", "Submit evidence", "primary") +
      btn("fail", "Simulate interruption") +
      "</div>",
  );
}
function action(key) {
  const [a, k] = key.split(":"),
    s = state;
  const log = (m) => {
    s.events.unshift(esc(m));
    render(m);
  };
  switch (a) {
    case "home":
      layout = "";
      theme = "";
      library = false;
      if (window.applyTheme) applyTheme();
      return render();
    case "map":
      return map();
    case "layout":
      s.day = 2;
      layout = k;
      return navigate(k === "inbox" ? "week" : "today");
    case "go":
      if (!layout) layout = "focus";
      if (k === "today" && (page !== "week" || modal.open)) s.day = 2;
      return navigate(k);
    case "reset":
      state = clean();
      return navigate(Object.keys(routes[role])[0], "Example restored");
    case "close":
      return modal.close();
    case "weekly":
      return show(
        "Weekly notification",
        role === "Trainee"
          ? go("week", "See upcoming work")
          : go("review", "See results"),
      );
    case "daily":
      return show(
        "Today’s notification",
        esc(plan(2)) + " · " + s.minutes + " min " + btn("open", "Open plan"),
      );
    case "open":
      s.day = 2;
      return navigate("today");
    case "start":
      return show(
        "Session guide",
        Array.from(document.querySelectorAll("main details"))
          .filter((x) =>
            Object.keys(guide).some((n) => x.textContent.includes(n)),
          )
          .map(
            (x) => "<p>" + x.innerHTML.replaceAll("summary", "strong") + "</p>",
          )
          .join("") + btn("report", "Report workout", "primary"),
      );
    case "report":
      return report();
    case "fail":
      s.pending = { proof: values("Proof"), note: values("note") };
      return show(
        "Connection interrupted",
        "<p>Your report is protected. You won’t receive a miss.</p>" +
          btn("retry", "Retry submission", "primary"),
      );
    case "retry":
    case "submit":
      s.reports[2] = {
        name: session(2),
        ...(a === "retry"
          ? s.pending
          : { proof: values("Proof"), note: values("note") }),
      };
      s.done = true;
      return log("Workout credited · Wednesday");
    case "remove":
      delete s.reports[k];
      s.done = !!s.reports[2];
      return log("Credit removed · Totals updated");
    case "claim":
      return show(
        "Report practice session",
        field(
          "claimNote",
          "What did you complete?",
          "Completed the practice session",
        ) + btn("pending", "Send for approval", "primary"),
      );
    case "pending":
      s.claimNote = values("claimNote");
      s.claim = "Pending";
      return navigate("review", "Trainer preview · Review the claim");
    case "approve":
    case "reject":
    case "grant":
      s.claim = a === "reject" ? "Unmet" : "Accepted";
      if (a === "approve" && s.sub && !s.done && !s.rest && !s.paused) {
        s.reports[2] = {
          name: "Practice session",
          proof: "Approved substitute",
          note: s.claimNote,
        };
        s.done = true;
      }
      return log("Criterion · " + s.claim);
    case "pause":
      s.paused = !s.paused;
      return log(
        s.paused
          ? "Paused · Trainee notified, reminders suspended"
          : "Resumed · Revised week sent",
      );
    case "promote":
    case "back":
    case "return":
      if (s.paused) return render("Resume before changing levels.");
      if (a === "promote" && s.claim !== "Accepted")
        return render("Approve the claim or grant an exception first.");
      let next = a === "back" ? 1 : a === "return" ? s.previous : s.level + 1;
      if (s.draft || !next || !s.levelNames[next - 1] || next === s.level)
        return render("Select a prepared level or edit the program.");
      if (a === "back") s.previous = s.level;
      if (a === "return") s.previous = null;
      s.level = next;
      s.claim = "Open";
      s.claimNote = "";
      s.day = 2;
      s.events.unshift("Level " + next + " · " + level());
      navigate("today", "Revised week ready");
      return show(
        a === "back" ? "Foundation revisited" : "Level unlocked!",
        "<p>" +
          level() +
          " · " +
          (next === 1
            ? "Rebuild your weekly rhythm."
            : "Keep your rhythm as you practice new exercises.") +
          "</p>" +
          go("week", "See new schedule", "primary"),
      );
    case "finish":
      return show(
        "Target achieved?",
        esc(s.target) +
          "<p>Training and reminders will stop. History stays accessible.</p>" +
          btn("complete", "Confirm and close", "primary"),
      );
    case "complete":
      s.closed = true;
      s.paused = false;
      return navigate(
        "progress",
        "Congratulations · You earned the consistency award",
      );
    case "fresh": {
      const previous = s;
      state = clean();
      state.previousProgram = previous;
      state.draft = true;
      state.joined = true;
      state.target = "";
      state.levelNames = ["Starting point"];
      state.level = 1;
      state.rest = true;
      return navigate("program", "New program · Prior history preserved");
    }
    case "archive":
      return show(
        "Completed program",
        esc(s.previousProgram.target) +
          s.previousProgram.events.map((e) => line(e, "")).join(""),
      );
    case "profile":
    case "guide":
      s.minutes = Math.min(
        90,
        Math.max(5, Math.round(+values("minutes") || 15)),
      );
      if (a === "profile") {
        s.energy = values("energy");
        s.equipment = values("equipment");
      } else {
        s.guidance = values("guide");
      }
      return log(
        s.minutes < 10 ? "Time conflict · Review maintenance" : "Plan updated",
      );
    case "limits":
      s.limit = values("limit");
      s.until = values("until");
      return log(
        s.limit
          ? "Affected work held for trainer review"
          : "Restriction cleared",
      );
    case "accept":
      s.joined = true;
      return render("Invitation accepted");
    case "invite":
      s.invite = true;
      return render("Sample link ready · No email sent");
    case "confirm":
      s.why = values("why") || s.why;
      s.experience = values("experience");
      s.equipment = values("equipment");
      return render("Details saved for both roles");
    case "notify":
      if (role === "Trainer") s.trainerPhone = true;
      else s.notifications = true;
      return render("Phone connected in simulation");
    case "savegoal":
    case "suggest":
      if (
        !/(\d+|one|two|three|four|five).*(day|week|session|workout|walk|mile|km|minute)/i.test(
          values("target"),
        )
      )
        return show(
          "Clarify the goal",
          "Try a measurable target such as “3 walks each week”.",
        );
      s.target = values("target");
      if (s.rules?.[0]) s.draft = false;
      if (a === "suggest")
        return show(
          "Suggested program",
          "<p>Routine → Stability → Strength</p><p>3 days per week, then add controlled movements and resistance.</p>" +
            btn("adopt", "Use suggestion", "primary"),
        );
      return log("Target saved");
    case "adopt":
      s.levelNames = clean().levelNames;
      return log("Outline accepted · Review each level");
    case "add":
    case "edit": {
      const j = k === undefined ? s.levelNames.length : +k;
      return show(
        "Prepare level",
        field("name", "Title", s.levelNames[j] || "") +
          field(
            "rule",
            "Completion",
            s.rules?.[j] || "Complete a practice session",
          ) +
          field("keep", "Maintenance", s.keeps?.[j] || "3 days per week") +
          btn("save:" + j, "Approve level", "primary") +
          (j + 1 > s.level ? btn("delete:" + j, "Remove future level") : ""),
      );
    }
    case "save":
      if (!values("name") || !values("rule"))
        return show(
          "Title and completion required",
          btn("edit:" + k, "Return to level"),
        );
      if (k === "0" && s.target) s.draft = false;
      s.levelNames[k] = values("name");
      (s.rules ??= {})[k] = values("rule");
      (s.keeps ??= {})[k] = values("keep");
      return log("Level approved · History preserved");
    case "delete":
      s.levelNames.splice(+k, 1);
      for (const key of ["rules", "keeps"])
        if (s[key]) {
          for (let j = +k; j < s.levelNames.length; j++)
            s[key][j] = s[key][j + 1];
          delete s[key][s.levelNames.length];
        }
      return log("Future level removed");
    case "sub":
      s.sub = !s.sub;
      return render("Substitution preference saved");
    case "rest":
      s.rest = !s.rest;
      return log("Schedule updated");
    case "override":
      return show(
        "Replace unfinished work",
        s.limit
          ? "Clear incompatible limits before publishing."
          : btn("replace", "Use easy walk", "primary"),
      );
    case "replace":
      (s.overrides ??= {})[s.done ? 4 : 2] = "Easy walk";
      return log("Trainer replacement saved");
    default:
      if (window.styleAction) styleAction(a, k);
  }
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.day !== undefined) {
    state.day = +b.dataset.day;
    navigate("today");
  } else if (b.dataset.op) {
    opsAction(b.dataset.op, state);
    render();
  } else if (b.dataset.act) action(b.dataset.act);
});
document.addEventListener("change", (e) => {
  const { id, value } = e.target;
  if (id === "Layout") {
    layout = value;
    render();
  }
  if (id === "Role") {
    role = value;
    navigate(Object.keys(routes[role])[0]);
  }
  if (id === "Milestones") {
    state.milestones = value;
    render("Milestone preference saved");
  }
  if (id === "Alerts") {
    state.alerts = value;
    render("Delivery preference saved");
  }
});
render();
