// Theme selection changes only the presentation of the shared study.
const paletteKeys = [
  "bg",
  "paper",
  "ink",
  "muted",
  "accent",
  "onaccent",
  "soft",
  "hero",
  "heroink",
  "cta",
  "ctatext",
];
const sheet = document.createElement("style");
document.head.append(sheet);
function applyTheme() {
  const t = themes[theme];
  document.body.dataset.theme = theme;
  sheet.textContent = t
    ? `body[data-theme="${theme}"]{${Object.entries(t.vars)
        .map(([k, v]) => "--" + k + ":" + v)
        .join(";")}}${t.css}`
    : "";
}
function styleHome() {
  $("styles").innerHTML =
    '<p class="eyebrow">Visual studies / 12 directions</p><h2 class="display">Choose a look</h2><p>Open a direction on Desk. Use Components to try controls and compare states.</p><div class="tiles">' +
    Object.entries(themes)
      .map(([key, t], i) =>
        btn(
          "theme:" + key,
          `<span class="sample" style="background:${t.vars.hero};color:${t.vars.heroink};font-family:${esc(t.vars.display)}">${t.art}<b>Aa</b></span><strong>${String(i + 1).padStart(2, "0")} / ${t.name}</strong><span>${t.description}</span><span class="row">${["bg", "paper", "accent", "ink", "cta"].map((v) => `<i class="sw" style="background:${t.vars[v]}"></i>`).join("")}</span>`,
          "tile",
        ),
      )
      .join("") +
    "</div>";
  $("app")
    .querySelector("[data-act=map]")
    .insertAdjacentHTML("afterend", btn("looks", "12 visual styles ↓"));
}
function styleTools() {
  $("tools").insertAdjacentHTML(
    "beforeend",
    select(
      "Style",
      {
        "": "Wireframe",
        ...Object.fromEntries(
          Object.entries(themes).map(([k, t]) => [k, t.name]),
        ),
      },
      theme,
    ) + btn("library", library ? "Back to app" : "Components"),
  );
}
function rhythm() {
  return `<div class="bars">${days.map((d, i) => `<div><i style="height:${state.reports[i] ? 95 : state.rest || state.paused ? 8 : i === 0 ? 20 : i === 2 ? 65 : i === 4 ? 78 : 8}px;background:${state.reports[i] ? "var(--accent)" : i === 2 ? "var(--ink)" : "var(--line)"}"></i>${d.slice(0, 2)}</div>`).join("")}</div><p class="muted">${Object.keys(state.reports).length} logged · 3 day target</p>`;
}
function components() {
  const t = themes[theme];
  return (
    '<div class="stack">' +
    hero(
      t?.name || "Wireframe",
      "Keep moving",
      "Sample session · 15 minutes",
      btn("demo", "Try a dialog", "primary"),
    ) +
    card(
      "Color system",
      '<div class="chips">' +
        paletteKeys
          .map(
            (k) =>
              `<span><i style="background:var(--${k})"></i>${k}<small>${t?.vars[k] || getComputedStyle(document.body).getPropertyValue("--" + k)}</small></span>`,
          )
          .join("") +
        "</div>",
    ) +
    card(
      "Typography",
      '<div class="eyebrow">Training / 02</div><p class="display">Your pace</p><h3>Strength & balance</h3><p>Build a weekly routine that fits your life.</p><small>Updated today · 8:15 AM</small>',
    ) +
    card(
      "Actions & status",
      '<div class="row">' +
        btn("demo", "Primary", "primary") +
        btn("example", "Secondary") +
        "<button disabled>Unavailable</button>" +
        pill("In review") +
        '</div><p role="status" id="example"></p>',
    ) +
    card(
      "Form controls",
      field("demoName", "Session name", "Morning walk") +
        "<label>Schedule" +
        select("Schedule", { a: "Daily", b: "Weekly" }, "a") +
        '</label><label class="check"><input type="checkbox" checked> Send updates</label><details><summary>Exercise instructions</summary>Use a comfortable pace.</details>',
    ) +
    card("Progress", rhythm()) +
    btn("library", "Return to mockup", "primary") +
    "</div>"
  );
}
function styleAction(a, key) {
  if (a === "looks") $("styles").scrollIntoView();
  if (a === "theme") {
    theme = key;
    applyTheme();
    layout = "desk";
    state.day = 2;
    navigate("today");
  }
  if (a === "library") {
    library = !library;
    render();
  }
  if (a === "demo")
    show(
      "Example confirmation",
      "<p>These controls are for preview only.</p>" +
        btn("close", "Done", "primary"),
    );
  if (a === "example") $("example").textContent = "Example action complete";
}
document.addEventListener("change", (e) => {
  if (e.target.id === "Style") {
    theme = e.target.value;
    applyTheme();
    const t = themes[theme];
    document
      .querySelectorAll("#app .hero .art")
      .forEach((el) => (el.outerHTML = t?.art || artwork));
    if (library) {
      document.querySelector("#app .hero .eyebrow").textContent =
        t?.name || "Wireframe";
      document
        .querySelectorAll(".chips small")
        .forEach(
          (el, i) =>
            (el.textContent = getComputedStyle(document.body).getPropertyValue(
              "--" + paletteKeys[i],
            )),
        );
    }
  }
});
document.addEventListener("input", (e) => {
  if (e.target.id !== "storySearch") return;
  const term = e.target.value.trim().toLowerCase();
  const matches = Array.from(modal.querySelectorAll("details")).filter((el) => {
    el.hidden = !el.textContent.toLowerCase().includes(term);
    return !el.hidden;
  });
  $("resultCount").textContent = matches.length + " stories";
});
