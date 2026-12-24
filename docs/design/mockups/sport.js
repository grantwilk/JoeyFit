// Keep art in its own column, including when a card sits inside a narrow gallery.
(() => {
  const art = (paths) =>
    `<svg class="art" aria-hidden="true" viewBox="0 0 240 240" fill="none">${paths}</svg>`;
  function style(key, extra) {
    return (
      `
    @ .hero{padding-inline-end:37%;border-color:transparent}
    @ .hero h2{max-width:100%;hyphens:auto}
    @ .hero .art{width:34%;right:1.5%;height:100%;opacity:1;pointer-events:none}
    @ .hero :focus-visible{outline-color:var(--heroink)}
    @ .hero button:not(.primary){color:var(--ink)}
    @ .card details+details{border-top:1px solid var(--line)}
    @ .fb-meta .fb-status:before{background:var(--accent)}
    @ .card summary::marker{color:var(--accent)}
    @ .hero .badge{white-space:normal}
    ` +
      extra +
      `
    @media(max-width:480px){
      @ .hero{padding:18px 28% 18px 16px}
      @ .hero .art{width:27%;right:1%}
      @ .hero h2{font-size:clamp(23px,6.5vw,31px)}
      @ .hero .eyebrow{letter-spacing:.04em}
    }`
    ).replaceAll("@ ", 'body[data-theme="' + key + '"] ');
  }
  themes.ridge = {
    name: "Ridgeline",
    description: "Pine greens, trail markers and a sunlit alpine pass",
    vars: {
      paper: "#fffef7",
      ink: "#153d31",
      muted: "#435949",
      line: "#bbcbb6",
      soft: "#e3edd8",
      accent: "#1b5942",
      onaccent: "#ffffff",
      radius: "12px",
      bg: "#f0f3e9",
      font: '"Avenir Next", system-ui, sans-serif',
      display: "Georgia, serif",
      button: "7px",
      shadow: "0 3px 0 #dce4d2",
      hero: "#16483c",
      heroink: "#fffde6",
      cta: "#ffc357",
      ctatext: "#27311a",
    },
    css: style(
      "ridge",
      `
      @ .fb-label,@ .hero h2{font-weight:500;letter-spacing:-.045em}
      @ .eyebrow,@ .fb-kicker{font-family:Menlo,monospace}
      @ .card h2{font-weight:500}
      @ .fb-current{border-inline-start:5px solid #ffc357}
      @ .badge{border-radius:4px;letter-spacing:.06em}
    `,
    ),
    art: art(`
      <g stroke="#9ba967" stroke-width="1" opacity=".55">
      ${Array.from({ length: 10 }, (_, i) => `<path transform="translate(120 120) scale(${1.2 - i * 0.048}) translate(-120 -120)" d="M34 71Q52 31 99 36T158 29C207 12 230 104 212 131S214 178 170 198 89 228 45 194 13 112 34 71Z"/>`).join("")}</g>
      <circle cx="148" cy="78" r="45" fill="#ffbf54"/>
      <path fill="#abd2ad" d="M22 143 92 49 125 94 154 64 218 143Z"/>
      <path fill="#f8f2ce" d="m58 95 34-46 33 45-29-20-4 10-8-6Zm72-7 24-24 22 28-23-15-4 6-3-4Z"/>
      <path fill="#4d9271" d="M19 145 84 99l47 26 47-25 44 38-35 46-100 5Z"/>
      <path fill="#91bf89" d="M31 155Q45 120 116 143T211 139L179 191Q125 227 64 187Z"/>
      <path fill="#fff0b7" d="M146 199Q76 182 125 168T96 139Q190 151 135 171T165 192Z"/>
      ${[
        [38, 159, 1],
        [52, 168, 1.4],
        [72, 178, 0.9],
        [182, 168, 1.1],
        [198, 156, 0.8],
      ]
        .map(
          ([x, y, s]) =>
            `<path fill="#183e33" transform="translate(${x} ${y}) scale(${s})" d="M-10 0 0-36 10 0H2V5H-2V0Z"/>`,
        )
        .join("")}`),
  };
  themes.relay = {
    name: "Relay Club",
    description: "Track stripes, varsity type and poppy orange",
    vars: {
      paper: "#fffaf0",
      ink: "#1c2742",
      muted: "#514c51",
      line: "#b8a991",
      soft: "#ffe4be",
      accent: "#a52811",
      onaccent: "#ffffff",
      radius: "4px",
      bg: "#f8efdf",
      font: "Arial, sans-serif",
      display: 'Impact, "Arial Black", system-ui, sans-serif',
      button: "3px",
      shadow: "3px 3px 0 #202e48",
      hero: "#ffb44f",
      heroink: "#19233b",
      cta: "#1e2944",
      ctatext: "#fffaf0",
    },
    css: style(
      "relay",
      `
      @ .hero,@ .card{border:2px solid var(--ink)}
      @ .hero h2,@ .fb-label{text-transform:uppercase;font-style:italic;font-weight:900;line-height:1}
      @ .card h2{font-size:1.35rem;text-transform:uppercase;font-weight:900}
      @ .primary{font-weight:800;text-transform:uppercase;letter-spacing:.03em}
      @ .fb-current{background:#202e48;border-bottom:4px solid #ef5223}
      @ .fb-kicker{color:var(--accent)}
      @ .badge{border:1px solid currentColor}
    `,
    ),
    art: art(`
      <g transform="rotate(-32 120 120)">
      <path d="M46 120a74 74 0 1 1 148 0v65" stroke="#202944" stroke-width="61"/>
      <path d="M46 120a74 74 0 1 1 148 0v65" stroke="#ec421c" stroke-width="54"/>
      ${[56, 74, 92].map((r) => `<path d="M${120 - r} 120a${r} ${r} 0 1 1 ${2 * r} 0v65" stroke="#fff5d5" stroke-width="3"/>`).join("")}
      <path fill="#202944" d="M15 120h62v9H15Zm0 15h62v6H15Zm0 12h62v4H15Z"/>
      <path fill="#fff5d5" d="M164 146h60v20h-60Z"/>
      <path stroke="#202944" stroke-width="10" stroke-dasharray="10 10" d="M164 151h60m0 10h-60"/>
      </g>
      <path fill="#fff6df" stroke="#202944" stroke-width="5" d="m139 78-65 53h36l-18 41 68-61h-36Z"/>
      `),
  };
  themes.pulse = {
    name: "Phase Shift",
    description: "Iris violet, signal grids and a luminous waveform",
    vars: {
      paper: "#fefeff",
      ink: "#241d44",
      muted: "#534975",
      line: "#cbc3eb",
      soft: "#eee8ff",
      accent: "#5b28d0",
      onaccent: "#ffffff",
      radius: "18px",
      bg: "#f2f1ff",
      font: "system-ui, sans-serif",
      display: '"Helvetica Neue", Arial, sans-serif',
      button: "11px",
      shadow: "0 6px 22px #432fa012",
      hero: "#391783",
      heroink: "#ffffff",
      cta: "#88ffe3",
      ctatext: "#171439",
    },
    css: style(
      "pulse",
      `
      @ .hero{background:radial-gradient(ellipse at right,#5723aa,transparent 65%),var(--hero)}
      @ .eyebrow,@ .badge,@ .fb-kicker{font-family:"SFMono-Regular",Consolas,monospace}
      @ .hero .eyebrow{color:#a7ffe7}
      @ .hero h2,@ .fb-label{letter-spacing:-.055em}
      @ .badge{color:#4a1cae;border-radius:6px}
      @ .fb-status::before{box-shadow:0 0 0 4px #e2dcff}
    `,
    ),
    art: art(`
      <path d="${Array.from({ length: 11 }, (_, i) => `M${20 + i * 20} 20v200M20 ${20 + i * 20}h200`).join("")}" stroke="#c6a3ff" opacity=".2"/>
      <path stroke="#a5ffeb" stroke-width="2" d="M20 42V20h22m156 0h22v22M20 198v22h22m156 0h22v-22"/>
      ${Array.from({ length: 25 }, (_, i) => `<path transform="translate(0 ${i * 3})" d="M10 95C55 95 ${61 + i} 151 85 89S117 ${-25 + i} 139 83 182 112 230 69" stroke="${i < 9 ? "#88ffe3" : i < 17 ? "#d6bcff" : "#ff93ee"}" stroke-width="1.6"/>`).join("")}
      <circle cx="124" cy="40" r="4" fill="#92ffe4"/>
      <path d="M68 196h108" stroke="#e7dafe" stroke-width="8" stroke-dasharray="2 7"/>
      `),
  };
  themes.cove = {
    name: "Quiet Cove",
    description: "Tidal blues, rounded pebbles and apricot light",
    vars: {
      paper: "#fffefb",
      ink: "#103e50",
      muted: "#425b65",
      line: "#bfdbdd",
      soft: "#e0f2f0",
      accent: "#00656e",
      onaccent: "#ffffff",
      radius: "30px",
      bg: "#eef8f7",
      font: '"Avenir Next",system-ui,sans-serif',
      display: '"Palatino Linotype",Palatino,Georgia,serif',
      button: "24px",
      shadow: "0 10px 26px #004f6010",
      hero: "#c2eced",
      heroink: "#113e4c",
      cta: "#005c64",
      ctatext: "#ffffff",
    },
    css: style(
      "cove",
      `
      @ .hero{background:linear-gradient(112deg,#d7f4f3,#abe1ea)}
      @ .hero h2,@ .fb-label,@ .card h2{font-weight:500;letter-spacing:-.04em}
      @ .fb-label{font-style:italic}
      @ .card{border-color:#cce5e4}
      @ .card .primary{box-shadow:0 4px 10px #015b6920}
      @ .badge{background:#ffe4cf}
      @ .eyebrow{text-transform:none;letter-spacing:.015em;font-size:.94rem}
    `,
    ),
    art: art(`
      <defs>
      ${[
        ["#fff1ce", "#ffa875", "#ed7948"],
        ["#93e7db", "#139894", "#00515f"],
        ["#ffffff", "#efe1c1", "#d5ad84"],
        ["#a9e3ff", "#5ba9ce", "#316196"],
      ]
        .map(
          ([a, b, c], i) =>
            `<radialGradient id="cove${i}" cx="27%" cy="19%" r="84%"><stop stop-color="${a}"/><stop offset=".72" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`,
        )
        .join("")}</defs>
      <circle cx="121" cy="65" r="43" fill="url(#cove0)"/>
      <ellipse cx="123" cy="202" rx="108" ry="15" fill="#498c9c" opacity=".23"/>
      <ellipse cx="117" cy="180" rx="96" ry="32" fill="url(#cove1)" transform="rotate(-4 117 180)"/>
      <ellipse cx="126" cy="143" rx="67" ry="27" fill="url(#cove2)" transform="rotate(9 126 143)"/>
      <ellipse cx="105" cy="111" rx="43" ry="22" fill="url(#cove3)" transform="rotate(-14 105 111)"/>
      <path d="M16 92q-8 23 10 42M200 88q20 26 7 56" stroke="white" stroke-width="2" stroke-linecap="round"/>
      `),
  };
})();
