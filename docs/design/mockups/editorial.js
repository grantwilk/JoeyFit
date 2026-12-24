// Keep the illustration in a dedicated column even when text wraps.
(() => {
  const sans = '"Helvetica Neue", Arial, sans-serif';
  const illustration = (shapes) =>
    `<svg class="art" aria-hidden="true" viewBox="0 0 240 260">${shapes}</svg>`;
  const repeat = (n, draw) =>
    Array.from({ length: n }, (_, i) => draw(i)).join("");
  const style = (key, details) => {
    const scope = 'body[data-theme="' + key + '"]';
    return (
      `
      ${scope} .hero{container-type:inline-size}
      ${scope} .hero .art{opacity:1;right:0;width:34%;pointer-events:none}
      ${scope} .hero > :not(.art){max-width:65%}
      ${scope} .hero :focus-visible{outline-color:var(--heroink)}
      @container(max-width:440px){
        ${scope} .hero .art{width:24%;top:10px;right:1%;height:96px}
        ${scope} .hero > :not(.art){max-width:74%}
        ${scope} .hero > :is(p,button):not(.art){max-width:100%}
      }
    ` + details.replaceAll("&", scope)
    );
  };
  const leaflet = (x, y, angle, scale, shade) => `
    <g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">
      <path fill="${shade}" d="M0 0 Q-44 -37 3 -90 Q42 -25 0 0"/>
      <path fill="none" stroke="#203e30" opacity=".54" d="M0 0 Q-7 -33 3 -84 M-3 -22L-14 -45 M-4 -36L11 -61 M-4 -51L-10 -64 M-3 -15L14 -40"/>
    </g>`;
  themes.grove = {
    name: "Grove",
    description: "Pressed foliage, moss and soft curves",
    vars: {
      paper: "#fffef7",
      ink: "#193f32",
      muted: "#425f50",
      line: "#c3d1c1",
      soft: "#e5ecda",
      bg: "#f3f5eb",
      accent: "#28553f",
      onaccent: "#fffef7",
      hero: "#133d32",
      heroink: "#fffcee",
      cta: "#e1f0a5",
      ctatext: "#183729",
      font: '"Avenir Next",system-ui,sans-serif',
      display: '"Palatino Linotype",Palatino,Georgia,serif',
      button: "30px",
      radius: "23px",
      shadow: "0 6px 20px #193f320a",
    },
    css: style(
      "grove",
      `
      & .hero{border-bottom-right-radius:70px}
      & .hero h2,& .fb-label{font-weight:500}
      & .hero .eyebrow{color:#e1f0a5;letter-spacing:.16em}
      & .badge{letter-spacing:.13em}
      & .card h2{font-weight:500}
    `,
    ),
    art: illustration(`
      <circle cx="141" cy="110" r="85" fill="#fac881"/>
      <circle cx="141" cy="110" r="95" fill="none" stroke="#fac881" opacity=".65"/>
      <path d="M62 267 Q71 155 162 63 M100 172 L156 141 M136 96 L133 65" fill="none" stroke="#c2d698" stroke-width="3"/>
      ${leaflet(148, 78, 36, 0.89, "#28553f")}
      ${leaflet(132, 103, -5, 0.78, "#638661")}
      ${leaflet(115, 127, 69, 1.18, "#1c4e37")}
      ${leaflet(101, 153, -24, 1.18, "#8bb37a")}
      ${leaflet(95, 175, 65, 1.45, "#47795a")}
      ${leaflet(76, 213, -25, 1.22, "#d8e7a2")}
      ${leaflet(70, 235, 68, 1.34, "#81a96d")}
      <g fill="#ffc784"><circle cx="168" cy="226" r="6"/><circle cx="188" cy="219" r="4"/><circle cx="180" cy="234" r="7"/></g>
    `),
  };
  themes.tempo = {
    name: "Tempo",
    description: "Swiss grid, signal red and speed lines",
    vars: {
      paper: "#ffffff",
      ink: "#111112",
      muted: "#48484d",
      line: "#bcbcbc",
      soft: "#eaeaea",
      bg: "#f7f7f7",
      accent: "#b42013",
      onaccent: "#ffffff",
      hero: "#f6f3ec",
      heroink: "#111112",
      cta: "#b42013",
      ctatext: "#ffffff",
      font: sans,
      display: sans,
      button: "0px",
      radius: "0px",
      shadow: "none",
    },
    css: style(
      "tempo",
      `
      & .hero{border:0;border-top:7px solid var(--ink)}
      & .hero h2,& .fb-label{font-weight:900;letter-spacing:-.055em}
      & .hero .eyebrow{color:var(--accent);font-family:monospace}
      & .card{border:0;border-top:2px solid var(--ink)}
      & .badge{border-left:4px solid var(--accent)}
      & .fb-desk .fb-status::before{background:var(--accent);border-radius:0}
    `,
    ),
    art: illustration(`
      <g fill="none" stroke="#e1301e" stroke-width="6" transform="rotate(34 120 130)">
        ${repeat(8, (i) => `<rect x="${36 + 10 * i}" y="${13 + 10 * i}" width="${168 - 20 * i}" height="${234 - 20 * i}" rx="${84 - 10 * i}"/>`)}
      </g>
      <path d="M26 164H192L151 205M192 164L151 123" fill="none" stroke="#111112" stroke-width="15"/>
      <path d="M17 27H41 M29 15V39 M200 232H224 M212 220V244" stroke="#111112" stroke-width="2"/>
    `),
  };
  themes.terrace = {
    name: "Terrace",
    description: "Copper engraving on warm linen",
    vars: {
      paper: "#fffaf2",
      ink: "#402618",
      muted: "#775340",
      line: "#d5baa2",
      soft: "#f4e4d5",
      bg: "#f8efe3",
      accent: "#884627",
      onaccent: "#fffaf2",
      hero: "#572916",
      heroink: "#fff5df",
      cta: "#f7d7ad",
      ctatext: "#442515",
      font: '"Gill Sans","Trebuchet MS",sans-serif',
      display: '"Baskerville","Times New Roman",serif',
      button: "4px",
      radius: "6px",
      shadow: "0 6px 14px #612f1410",
    },
    css: style(
      "terrace",
      `
      & .hero{outline:1px solid #d8a574;outline-offset:-9px}
      & .hero h2,& .fb-label,& .card h2{font-weight:400;letter-spacing:-.02em}
      & .hero h2{font-style:italic}
      & .hero .eyebrow{letter-spacing:.17em;color:#f7d7ad}
      & .badge{border:1px solid #d5baa2;font-size:11px}
      & .fb-desk .fb-status::before{transform:rotate(45deg);border-radius:0}
    `,
    ),
    art: illustration(`
      <g fill="none" stroke="#e8bd85">
        <path d="M26 220V116a88 88 0 1 1 176 0V220Z M32 220V116a82 82 0 1 1 164 0V220"/>
        ${repeat(35, (i) => `<path d="M114 38V87" transform="rotate(${i * 5 - 85} 114 116)"/>`)}
        <circle cx="114" cy="116" r="24" fill="#f3c98a"/>
        <path d="M32 143L79 108L144 157L172 130L196 146V220H32Z" fill="#572916"/>
        ${repeat(16, (i) => `<path d="M32 ${144 + i * 4.6}Q66 ${93 + i * 7.3} 120 ${144 + i * 4.5}T196 ${145 + i * 4.8}"/>`)}
        <path fill="#572916" d="M183 220L182 113L176 138L178 145L172 173L175 194L180 200L179 220Z"/>
        <path d="M21 225H207 M70 231H158 M109 241L114 236L119 241L114 246Z"/>
      </g>
    `),
  };
  themes.spring = {
    name: "Spring",
    description: "Bouncy silhouettes and cobalt ink",
    vars: {
      paper: "#ffffff",
      ink: "#192052",
      muted: "#494f75",
      line: "#9b9fc0",
      soft: "#e9e5ff",
      bg: "#f6f3ff",
      accent: "#3436ba",
      onaccent: "#ffffff",
      hero: "#ffdf74",
      heroink: "#192052",
      cta: "#192052",
      ctatext: "#ffffff",
      font: '"Trebuchet MS",system-ui,sans-serif',
      display: '"Arial Rounded MT Bold","Trebuchet MS",system-ui,sans-serif',
      button: "14px",
      radius: "20px",
      shadow: "3px 4px 0 #192052",
    },
    css: style(
      "spring",
      `
      & .hero,& .card{border:2px solid var(--ink)}
      & .hero h2{font-weight:900;letter-spacing:-.055em}
      & .badge{border:1.5px solid var(--ink);border-radius:24px}
      & .hero .primary{box-shadow:3px 3px 0 var(--paper)}
      & .card h2:before{display:inline-block;content:"";height:.55em;width:.55em;margin-right:.35em;border:2px solid var(--ink);border-radius:100%;background:#ff92ae}
    `,
    ),
    art: illustration(`
      <g stroke="#192052" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
        <ellipse cx="126" cy="225" rx="78" ry="8" fill="#192052"/>
        <path d="M96 155Q95 197 46 196 M132 159 Q173 165 163 205" fill="none" stroke-width="9"/>
        <path d="M30 207Q17 190 28 176Q37 165 57 201Z M147 207Q154 185 189 204L186 215H149Z" fill="#fff"/>
        <g transform="rotate(13 119 109)">
          ${repeat(9, (i) => `<ellipse cx="119" cy="53" rx="21" ry="32" transform="rotate(${i * 40} 119 109)" fill="#4242d8"/>`)}
          <circle cx="119" cy="109" r="53" fill="#ff92ae"/>
          <path d="M90 114Q107 144 143 126" fill="none"/>
          <path d="M110 88V102M134 89V103" stroke-width="8"/>
        </g>
        <path d="M22 30L26 44L40 48L26 52L22 66L18 52L4 48L18 44Z M210 131L213 142L224 145L213 148L210 159L207 148L196 145L207 142Z" fill="#fff"/>
      </g>
    `),
  };
})();
