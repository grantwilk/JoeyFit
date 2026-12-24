(() => {
  const svg = (body) =>
    `<svg class="art" aria-hidden="true" viewBox="0 0 240 240" fill="none">${body}</svg>`;
  const repeat = (n, draw) =>
    Array.from({ length: n }, (_, i) => draw(i)).join("");
  function design(key, name, description, vars, art, details) {
    const scope = 'body[data-theme="' + key + '"]';
    themes[key] = {
      name,
      description,
      vars,
      art: svg(art),
      css: `
      ${scope} {color-scheme:dark}
      ${scope} .hero {container-type:inline-size}
      ${scope} .hero .art {right:1%;width:33%;opacity:1;pointer-events:none}
      ${scope} .hero > :not(.art) {max-width:63%}
      ${scope} .hero .eyebrow {color:var(--accent)}
      @container (max-width:350px) {
        ${scope} .hero .art {top:8px;right:8px;width:64px;height:64px}
        ${scope} .hero .eyebrow {max-width:calc(100% - 58px);min-height:44px}
        ${scope} .hero > :not(.art,.eyebrow) {max-width:100%}
      }
      ${details.replaceAll("@scope", scope)}
    `,
    };
  }
  design(
    "sprint",
    "Night Sprint",
    "Electric lime tracks on midnight violet",
    {
      paper: "#19182B",
      ink: "#F5F5FF",
      muted: "#C5C1DC",
      line: "#78738F",
      soft: "#302D49",
      accent: "#CAFF49",
      onaccent: "#14192A",
      radius: "26px",
      bg: "#10101B",
      font: "system-ui,sans-serif",
      display: '"Arial Black","Helvetica Neue",sans-serif',
      button: "40px",
      shadow: "0 12px 28px #0002",
      hero: "#242040",
      heroink: "#FCFAFF",
      cta: "#CAFF49",
      ctatext: "#161722",
    },
    `
    <g transform="rotate(35 120 120)">
      ${repeat(8, (i) => `<rect x="${43 + 8 * i}" y="${6 + 8 * i}" width="${154 - 16 * i}" height="${228 - 16 * i}" rx="${77 - 8 * i}" stroke="#B5A1FF" stroke-width="2" opacity="${0.23 + i * 0.07}"/>`)}
      <path d="M43 126V83a77 77 0 0 1 154 0v50" stroke="#CAFF49" stroke-width="5" stroke-linecap="round"/>
      <path d="M75 106v51a45 45 0 1 0 90 0v-38" stroke="#AC8EFF" stroke-width="5" stroke-linecap="round"/>
      <circle cx="197" cy="133" r="17" fill="#CAFF49" opacity=".17"/>
      <circle cx="197" cy="133" r="8" fill="#CAFF49"/>
      <circle cx="75" cy="106" r="6" fill="#FFFFFF"/>
    </g>
    <path d="M130 91l-30 33h15l-7 25 32-36h-16z" fill="#CAFF49"/>`,
    `
    @scope .hero {background:radial-gradient(circle at 83% 53%,#40356F,transparent 35%),var(--hero)}
    @scope .hero h2 {font-weight:900;font-style:italic;letter-spacing:-.055em}
    @scope .badge {color:var(--accent)}
    @scope .primary {box-shadow:0 0 20px #CAFF4926}
    @scope .fb-status::before {background:var(--accent);box-shadow:0 0 9px var(--accent)}
  `,
  );
  design(
    "eclipse",
    "Eclipse",
    "Gilded astronomy with an editorial serif",
    {
      paper: "#251F27",
      ink: "#FFF4DE",
      muted: "#DECBB8",
      line: "#907E70",
      soft: "#392F34",
      accent: "#F6D192",
      onaccent: "#231A1F",
      radius: "6px",
      bg: "#15141B",
      font: '"Avenir Next",system-ui,sans-serif',
      display: 'Georgia,"Times New Roman",serif',
      button: "3px",
      shadow: "0 16px 40px #0003",
      hero: "#201B29",
      heroink: "#FFF6E5",
      cta: "#F6D192",
      ctatext: "#231A1F",
    },
    `
    <g stroke="#F6D192">
      <circle cx="120" cy="120" r="103" opacity=".5"/>
      <circle cx="120" cy="120" r="88" stroke-dasharray="1 4"/>
      ${repeat(60, (i) => `<path transform="rotate(${i * 6} 120 120)" d="M120 21v${i % 5 === 0 ? 10 : 4}"/>`)}
      <g transform="rotate(-32 120 120)">
        <ellipse cx="120" cy="120" rx="119" ry="31" opacity=".65"/>
        <circle cx="13" cy="134" r="4" fill="#F6D192"/>
      </g>
      <circle cx="120" cy="120" r="62" fill="#201B29"/>
      <path d="M134 60a62 62 0 1 0 44 82A58 58 0 0 1 134 60" fill="#F6D192"/>
      <path d="M132 85l4 22 17 4-17 4-4 22-4-22-17-4 17-4z" fill="#FFEBD2"/>
    </g>
    ${[
      [154, 85],
      [182, 68],
      [106, 28],
      [80, 41],
      [105, 133],
      [67, 185],
      [194, 169],
      [111, 210],
    ]
      .map(
        ([x, y]) =>
          `<path d="M${x} ${y}l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#FFF5CF"/>`,
      )
      .join("")}`,
    `
    @scope .hero {outline:1px solid #F6D19255;outline-offset:-7px;background:linear-gradient(120deg,#382B32,var(--hero) 66%)}
    @scope .fb-shell :is(h1,h2,h3){font-weight:400;line-height:1.15}
    @scope .eyebrow {letter-spacing:.18em}
    @scope .badge {color:var(--accent);border:1px solid var(--line)}
    @scope .primary {letter-spacing:.035em}
  `,
  );
  design(
    "soundings",
    "Soundings",
    "Turquoise swells and deep ocean blues",
    {
      paper: "#092C3C",
      ink: "#E9FBFF",
      muted: "#B4D5DD",
      line: "#628E99",
      soft: "#104552",
      accent: "#62EDD6",
      onaccent: "#013232",
      radius: "18px",
      bg: "#061E2B",
      font: '"Trebuchet MS",system-ui,sans-serif',
      display: '"Avenir Next","Trebuchet MS",sans-serif',
      button: "12px",
      shadow: "0 8px 28px #03182285",
      hero: "#074359",
      heroink: "#F4FFFE",
      cta: "#62EDD6",
      ctatext: "#00282E",
    },
    `
    <circle cx="121" cy="114" r="99" stroke="#74DACF" opacity=".47"/>
    <circle cx="121" cy="114" r="89" stroke="#86E5E2" stroke-dasharray="2 7"/>
    <circle cx="158" cy="78" r="29" fill="#FFA786"/>
    <path d="M63 131L121 45v85Z" fill="#DFFFF8"/>
    <path d="M128 60l39 69h-39z" fill="#62EDD6"/>
    <path d="M53 138h136l-27 18H82z" fill="#E4FFFF"/>
    ${repeat(8, (i) => `<path transform="translate(0 ${i * 8})" d="M${10 + i * 5} 150C60 ${188 - i * 4} 87 129 126 151S185 ${169 + i * 4} ${234 - i * 5} 150" stroke="${i % 2 ? "#64BAC6" : "#62EDD6"}" stroke-width="${5 - i * 0.42}" stroke-linecap="round" opacity="${1 - i * 0.08}"/>`)}
    <path d="M49 70l8 5 9-5m-4-15 6 4 7-4" stroke="#E9FBFF" stroke-width="2"/>`,
    `
    @scope .hero {background:linear-gradient(165deg,#054658 10%,#062E45 85%);border-radius:34px 12px}
    @scope .badge {color:var(--accent);border-radius:24px}
    @scope .fb-status::before {background:#FFA786}
    @scope .card h2 {color:#B3FFF2}
    @scope .primary {box-shadow:inset 0 -3px 0 #249E99}
  `,
  );
  design(
    "apex",
    "Apex",
    "Pit lane geometry and incandescent orange",
    {
      paper: "#211F20",
      ink: "#FAF8F6",
      muted: "#CEC9CB",
      line: "#827D7D",
      soft: "#383234",
      accent: "#FF8154",
      onaccent: "#1B1212",
      radius: "2px",
      bg: "#151416",
      font: "Arial,system-ui,sans-serif",
      display: 'Impact,"Arial Black",sans-serif',
      button: "2px",
      shadow: "none",
      hero: "#251D1C",
      heroink: "#FFFAF7",
      cta: "#FF8154",
      ctatext: "#1B1212",
    },
    `
    <g transform="rotate(-42 120 120)">
      ${repeat(11, (i) => `<path d="M0 ${33 + 18 * i}h240" stroke="#FF8154" opacity=".1"/>`)}
    </g>
    <path d="M48 190a100 100 0 1 1 144 0" stroke="#170F10" stroke-width="17"/>
    ${repeat(45, (i) => `<path d="M120 12v${i % 4 === 0 ? 20 : 12}" transform="rotate(${i * 6 - 132} 120 120)" stroke="${i < 30 ? "#F5E9DF" : i < 39 ? "#FF8154" : "#FE432D"}" stroke-width="6"/>`)}
    <path d="M71 167L126 114L191 78L130 126Z" fill="#FF623F"/>
    <circle cx="120" cy="120" r="12" fill="#171417" stroke="#FF8154" stroke-width="4"/>
    <circle cx="120" cy="120" r="4" fill="#FFF5ED"/>
    ${repeat(6, (i) => `<path d="M${72 + 16 * i} 186l9-17h11l-9 17z" fill="${i < 4 ? "#FF8154" : "#76574D"}"/>`)}`,
    `
    @scope .hero {border-left:6px solid var(--accent);background:linear-gradient(111deg,#241E1C 63%,#341E19 63%)}
    @scope .fb-shell :is(h1,h2) {text-transform:uppercase;font-style:italic;font-weight:900;letter-spacing:.005em}
    @scope .eyebrow,@scope .badge {font-family:ui-monospace,monospace}
    @scope .badge {color:var(--accent);border-left:3px solid var(--accent)}
    @scope .primary {font-weight:800;text-transform:uppercase;letter-spacing:.04em}
    @scope .fb-current {box-shadow:inset -6px 0 0 #FFF1E5}
  `,
  );
})();
