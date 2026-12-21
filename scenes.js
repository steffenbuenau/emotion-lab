// Illustrated worlds, characters, their hints, and "lab notes" with real citations.
// Characters are stylised illustrations, not likenesses. Their lines are paraphrases
// of the course readings (with page numbers); words in quotation marks are quoted from the readings.

const CHARS = {
  nussbaum: { name: "Martha Nussbaum", role: "Philosopher · neo-Stoic", skin: "#f1c9a5", hair: "#c9a36a", style: "bob", top: "#e4572e", glasses: false },
  prinz:    { name: "Jesse Prinz", role: "Philosopher · embodied emotions", skin: "#e8b991", hair: "#3b2a20", style: "short", top: "#17a398", glasses: true },
  james:    { name: "William James", role: "Psychologist · 1884", skin: "#f0c8a0", hair: "#8a6a4a", style: "bald", beard: "full", top: "#4a3a2a" },
  lange:    { name: "Carl Lange", role: "Physician · Copenhagen 1885", skin: "#f3cfae", hair: "#6b5b4b", style: "short", beard: "mustache", top: "#2c3e50" },
  seneca:   { name: "Seneca", role: "Roman Stoic · 1st century", skin: "#e2b48a", hair: "#9a9a9a", style: "bald", beard: "full", top: "#f4efe4", toga: true },
  aristotle:{ name: "Aristotle", role: "Greek philosopher · 4th c. BCE", skin: "#dca880", hair: "#d9d9d9", style: "curly", beard: "full", top: "#f4efe4", toga: true },
  lazarus:  { name: "Richard Lazarus", role: "Psychologist · Berkeley", skin: "#efc6a0", hair: "#bdbdbd", style: "bald", glasses: true, top: "#6b5b95" },
  damasio:  { name: "Antonio Damasio", role: "Neuroscientist", skin: "#d9a47c", hair: "#5a5a5a", style: "short", beard: "short", glasses: true, top: "#34495e", coat: true },
  schachter:{ name: "Stanley Schachter", role: "Psychologist · 1962", skin: "#f0c8a0", hair: "#2b2b2b", style: "short", glasses: true, top: "#8e7d5b", coat: true },
  rueckert: { name: "Friedrich Rückert", role: "Poet · 1788–1866", skin: "#f1c9a5", hair: "#e6e6e6", style: "long", beard: "full", top: "#3d3d5c" },
  critic:   { name: "The Art Critic", role: "James's example", skin: "#c99572", hair: "#1d1b26", style: "bun", glasses: true, top: "#1d1b26" },
  adversary:{ name: "The Adversary View", role: "Emotions as gusts of wind", cloud: true },
  student:  { name: "You", role: "First-year, PHIL 2100", skin: "#c68e65", hair: "#1d1b26", style: "curly", top: "#7b5cd6" },
};

// ---------------------------------------------------------------- scene backgrounds (viewBox 0 0 400 220)
const BG = {
  lecture: `
    <rect width="400" height="220" fill="#efe2cc"/>
    <rect y="160" width="400" height="60" fill="#8a5a3b"/>
    <g fill="#bfe1f5" stroke="#b08a5e" stroke-width="4">
      <path d="M30 140 V60 a30 30 0 0 1 60 0 V140Z"/><path d="M310 140 V60 a30 30 0 0 1 60 0 V140Z"/></g>
    <g stroke="#b08a5e" stroke-width="2"><line x1="60" y1="32" x2="60" y2="140"/><line x1="340" y1="32" x2="340" y2="140"/><line x1="30" y1="95" x2="90" y2="95"/><line x1="310" y1="95" x2="370" y2="95"/></g>
    <rect x="120" y="34" width="160" height="80" rx="4" fill="#2f4a3a" stroke="#6b4a2b" stroke-width="5"/>
    <text x="200" y="68" fill="#f3f3e8" font-family="Georgia,serif" font-size="15" text-anchor="middle" font-style="italic">Emotions =</text>
    <text x="200" y="92" fill="#f3f3e8" font-family="Georgia,serif" font-size="15" text-anchor="middle" font-style="italic">judgments?</text>
    <path d="M178 130 h44 l-6 40 h-32z" fill="#6b4a2b"/>
    <text x="200" y="208" fill="#f3e3c6" font-size="9" text-anchor="middle" font-family="system-ui">TRINITY COLLEGE DUBLIN</text>`,
  plane: `
    <rect width="400" height="220" fill="#dfe6ee"/>
    <g class="clouds"><rect x="40" y="40" width="90" height="100" rx="40" fill="#7fb3e6"/><rect x="155" y="40" width="90" height="100" rx="40" fill="#7fb3e6"/><rect x="270" y="40" width="90" height="100" rx="40" fill="#7fb3e6"/></g>
    <g fill="#fff" opacity=".9" class="drift"><ellipse cx="80" cy="100" rx="22" ry="9"/><ellipse cx="200" cy="70" rx="18" ry="7"/><ellipse cx="310" cy="110" rx="25" ry="9"/></g>
    <circle cx="200" cy="62" r="9" fill="#ffd34d"/>
    <g fill="none" stroke="#c7d0da" stroke-width="10"><rect x="40" y="40" width="90" height="100" rx="40"/><rect x="155" y="40" width="90" height="100" rx="40"/><rect x="270" y="40" width="90" height="100" rx="40"/></g>
    <rect y="168" width="400" height="52" fill="#4b5563"/>
    <g fill="#2e5c8a"><rect x="10" y="130" width="70" height="60" rx="10"/><rect x="320" y="130" width="70" height="60" rx="10"/></g>
    <text x="200" y="208" fill="#cbd5e1" font-size="9" text-anchor="middle" font-family="system-ui">DUBLIN → PHILADELPHIA · OVERNIGHT</text>`,
  hospital: `
    <rect width="400" height="220" fill="#d9e7e4"/>
    <polygon points="0,220 400,220 300,150 100,150" fill="#b9c9c4"/>
    <rect x="100" y="40" width="200" height="110" fill="#c9dcd7"/>
    <g fill="#f8fff2" opacity=".9"><rect x="150" y="20" width="100" height="6" rx="3"/></g>
    <rect x="175" y="60" width="50" height="90" fill="#8fb3ab"/><rect x="186" y="70" width="28" height="18" fill="#e9f5f2"/>
    <rect x="160" y="44" width="80" height="12" rx="3" fill="#d23b3b"/><text x="200" y="53" fill="#fff" font-size="8" text-anchor="middle" font-family="system-ui" font-weight="700">INTENSIVE CARE</text>
    <rect x="20" y="70" width="50" height="100" fill="#a9c4bd"/><rect x="330" y="70" width="50" height="100" fill="#a9c4bd"/>
    <circle cx="350" cy="40" r="14" fill="#fff" stroke="#6b7c78" stroke-width="2"/><path d="M350 40 V31 M350 40 l6 4" stroke="#1d1b26" stroke-width="2"/>
    <text x="200" y="210" fill="#5d706b" font-size="9" text-anchor="middle" font-family="system-ui">UNIVERSITY HOSPITAL · PHILADELPHIA</text>`,
  stoa: `
    <defs><linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ec5ff"/><stop offset="1" stop-color="#fde7c2"/></linearGradient></defs>
    <rect width="400" height="220" fill="url(#sky1)"/>
    <circle cx="330" cy="50" r="22" fill="#ffd34d"/>
    <path d="M0 150 Q100 120 200 140 T400 130 V220 H0Z" fill="#b8d48a"/>
    <rect x="40" y="40" width="320" height="16" fill="#f3ead8"/><polygon points="30,40 200,10 370,40" fill="#efe3cb"/>
    <g fill="#f8f1e3">${[60,110,160,210,260,310].map(x=>`<rect x="${x}" y="56" width="18" height="100"/>`).join("")}</g>
    <rect x="30" y="156" width="340" height="10" fill="#e5d8bd"/><rect x="20" y="166" width="360" height="10" fill="#d8c9aa"/>
    <text x="200" y="210" fill="#5c6b3a" font-size="9" text-anchor="middle" font-family="system-ui">THE PAINTED STOA · ATHENS</text>`,
  office: `
    <rect width="400" height="220" fill="#f1e6d6"/>
    <rect x="250" y="30" width="120" height="80" fill="#a8c8e0" stroke="#7a5c3e" stroke-width="5"/>
    <path d="M250 90 Q280 70 310 85 T370 80 V110 H250Z" fill="#d6e4ee"/><path d="M262 92 l30 -6 l30 4" stroke="#c0392b" stroke-width="3" fill="none"/>
    <rect x="30" y="30" width="90" height="120" fill="#7a5c3e"/>
    <g>${[40,70,100,130].map((y,i)=>`<rect x="36" y="${y}" width="78" height="4" fill="#5c4430"/>${[0,1,2,3,4,5].map(k=>`<rect x="${38+k*12}" y="${y-24}" width="9" height="24" fill="${["#e4572e","#17a398","#7b5cd6","#e0a100","#34495e","#c0392b"][(k+i)%6]}"/>`).join("")}`).join("")}</g>
    <rect x="140" y="40" width="90" height="60" fill="#fffdf6" stroke="#ccc"/>
    <text x="185" y="56" font-size="7" text-anchor="middle" font-family="system-ui" font-weight="800" fill="#1d1b26">CORE RELATIONAL</text>
    <text x="185" y="65" font-size="7" text-anchor="middle" font-family="system-ui" font-weight="800" fill="#1d1b26">THEMES</text>
    <text x="185" y="78" font-size="6" text-anchor="middle" font-family="system-ui" fill="#555">danger · loss · threat</text>
    <text x="185" y="87" font-size="6" text-anchor="middle" font-family="system-ui" fill="#555">achievement · insult</text>
    <rect y="160" width="400" height="60" fill="#9b7653"/>
    <rect x="130" y="135" width="150" height="10" fill="#6b4a2b"/><rect x="140" y="145" width="8" height="40" fill="#6b4a2b"/><rect x="262" y="145" width="8" height="40" fill="#6b4a2b"/>
    <text x="200" y="210" fill="#f1e6d6" font-size="9" text-anchor="middle" font-family="system-ui">BERKELEY · 1991</text>`,
  tent: `
    <defs><linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e2a5a"/><stop offset=".6" stop-color="#8b5c9e"/><stop offset="1" stop-color="#ffb36b"/></linearGradient>
    <radialGradient id="glow"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="220" fill="url(#dawn)"/>
    <g fill="#fff">${[[30,20],[80,40],[140,15],[220,30],[300,18],[360,45],[260,55],[110,60]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.4"/>`).join("")}</g>
    <circle cx="330" cy="150" r="34" fill="#ffd34d" opacity=".9"/>
    <path d="M0 150 H400 V220 H0Z" fill="#3b2d4f"/>
    <polygon points="70,175 150,80 230,175" fill="#c9a36a"/><polygon points="150,80 135,175 165,175" fill="#4a3520"/>
    <circle class="lamp" cx="150" cy="160" r="26" fill="url(#glow)"/><rect x="146" y="152" width="8" height="12" rx="2" fill="#ffd34d"/>
    <text x="200" y="210" fill="#e8d8f0" font-size="9" text-anchor="middle" font-family="system-ui">"IN MY TENT A SMALL LAMP WENT OUT"</text>`,
  study: `
    <rect width="400" height="220" fill="#5b3a3a"/>
    <g fill="#6d4646">${Array.from({length:20},(_,i)=>`<circle cx="${(i%10)*42+10}" cy="${Math.floor(i/10)*50+30}" r="5"/>`).join("")}</g>
    <rect x="20" y="30" width="100" height="140" fill="#3d2618"/>
    <g>${[60,95,130,165].map((y,i)=>`<rect x="24" y="${y}" width="92" height="4" fill="#2a1a10"/>${[0,1,2,3,4,5,6].map(k=>`<rect x="${26+k*12.5}" y="${y-28}" width="10" height="28" fill="${["#7a2e2e","#2e4a7a","#6b5a2e","#2e6b4a","#5a2e6b"][(k+i)%5]}"/>`).join("")}`).join("")}</g>
    <rect x="270" y="30" width="80" height="70" fill="#1a2440" stroke="#8a6a3a" stroke-width="5"/><circle cx="330" cy="48" r="7" fill="#f5f0d0"/>
    <rect y="170" width="400" height="50" fill="#3a2418"/>
    <rect x="150" y="130" width="170" height="10" fill="#4a2e1c"/><rect x="160" y="140" width="8" height="45" fill="#4a2e1c"/><rect x="302" y="140" width="8" height="45" fill="#4a2e1c"/>
    <path d="M285 130 l-10 -26 h20z" fill="#2e5a3a"/><rect x="283" y="104" width="4" height="26" fill="#c9a36a"/><circle cx="285" cy="100" r="16" fill="#ffe9a8" opacity=".25" class="lamp"/>
    <rect x="190" y="122" width="40" height="8" fill="#f3ead8"/>
    <text x="200" y="210" fill="#d9b8a0" font-size="9" text-anchor="middle" font-family="system-ui">CAMBRIDGE, MASSACHUSETTS · 1884</text>`,
  lab: `
    <rect width="400" height="220" fill="#e7eef3"/>
    <rect x="20" y="25" width="130" height="85" rx="8" fill="#0f1b2d"/>
    <polyline class="ecg" points="25,70 45,70 52,70 57,45 62,92 67,70 90,70 97,70 102,45 107,92 112,70 145,70" fill="none" stroke="#3cf0a0" stroke-width="2.5"/>
    <text x="30" y="40" fill="#3cf0a0" font-size="8" font-family="ui-monospace,monospace">HR 92 bpm</text>
    <rect x="260" y="25" width="120" height="85" rx="6" fill="#fff" stroke="#c8d3dc"/>
    <g transform="translate(320,68)"><ellipse rx="10" ry="12" cy="-26" fill="#f1c9a5"/><rect x="-14" y="-14" width="28" height="36" rx="10" fill="#f1c9a5"/><rect x="-24" y="-12" width="8" height="30" rx="4" fill="#f1c9a5"/><rect x="16" y="-12" width="8" height="30" rx="4" fill="#f1c9a5"/>
      <circle cy="-4" r="10" fill="#e4572e" opacity=".55" class="lamp"/></g>
    <text x="320" y="106" font-size="6.5" text-anchor="middle" font-family="system-ui" fill="#555">BODY MAP</text>
    <rect y="165" width="400" height="55" fill="#c6d2db"/>
    <rect x="160" y="130" width="90" height="35" fill="#9fb0bd"/>
    <g><rect x="175" y="110" width="10" height="22" rx="2" fill="#7fd1c7" opacity=".8"/><rect x="195" y="105" width="12" height="27" rx="3" fill="#c39bd3" opacity=".8"/><rect x="220" y="114" width="9" height="18" rx="2" fill="#f5b041" opacity=".8"/></g>
    <text x="200" y="210" fill="#4a5a66" font-size="9" text-anchor="middle" font-family="system-ui">THE EMBODIMENT LAB</text>`,
  gallery: `
    <rect width="400" height="220" fill="#f6f5f2"/>
    <rect y="165" width="400" height="55" fill="#d9d3c7"/>
    <rect x="30" y="35" width="90" height="70" fill="#fff" stroke="#c9a36a" stroke-width="5"/><circle cx="60" cy="70" r="18" fill="#e4572e"/><rect x="72" y="50" width="38" height="45" fill="#17a398"/>
    <rect x="160" y="25" width="80" height="95" fill="#fff" stroke="#1d1b26" stroke-width="3"/><path d="M170 110 Q200 30 230 110" fill="none" stroke="#7b5cd6" stroke-width="8"/>
    <rect x="280" y="40" width="90" height="65" fill="#fff" stroke="#c9a36a" stroke-width="5"/><g fill="#e0a100"><rect x="290" y="50" width="20" height="45"/><rect x="315" y="62" width="20" height="33"/><rect x="340" y="56" width="20" height="39"/></g>
    <rect x="150" y="150" width="100" height="10" fill="#6b5a4a"/>
    <text x="200" y="210" fill="#7a7266" font-size="9" text-anchor="middle" font-family="system-ui">THE GALLERY OF COLD CRITICS</text>`,
};

// ---------------------------------------------------------------- character drawing
function drawChar(id, x, s = 1, flip = false) {
  const c = CHARS[id];
  if (c.cloud) return `<g class="ch" data-c="${id}" transform="translate(${x},150) scale(${s})">
      <g class="bob"><path d="M-40 10 a18 18 0 0 1 10 -30 a24 24 0 0 1 44 -6 a18 18 0 0 1 28 22 a14 14 0 0 1 -6 26 h-66 a14 14 0 0 1 -10 -12z" fill="#eef2f7" stroke="#9aa9b8" stroke-width="2"/>
      <circle cx="-8" cy="0" r="3" fill="#1d1b26"/><circle cx="12" cy="0" r="3" fill="#1d1b26"/><path d="M-6 12 q8 6 16 0" stroke="#1d1b26" stroke-width="2" fill="none"/>
      <g stroke="#9aa9b8" stroke-width="2.5" stroke-linecap="round" class="wind"><path d="M-70 -10 h22"/><path d="M-78 6 h26"/><path d="M-66 22 h16"/></g></g></g>`;
  const hair = {
    bob: `<path d="M-20 -76 Q-23 -104 0 -104 Q23 -104 20 -76 L21 -62 Q15 -66 14 -80 Q0 -94 -14 -80 Q-15 -66 -21 -62Z" fill="${c.hair}"/>`,
    short: `<path d="M-18 -82 Q-19 -103 0 -103 Q19 -103 18 -82 Q13 -95 0 -95 Q-13 -95 -18 -82Z" fill="${c.hair}"/>`,
    bald: `<circle cx="-17" cy="-82" r="5" fill="${c.hair}"/><circle cx="17" cy="-82" r="5" fill="${c.hair}"/>`,
    curly: [[-15,-92],[-7,-99],[3,-101],[12,-96],[17,-87],[-18,-84]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="7" fill="${c.hair}"/>`).join(""),
    long: `<path d="M-20 -78 Q-23 -104 0 -104 Q23 -104 20 -78 L22 -52 Q14 -56 14 -80 Q0 -94 -14 -80 Q-14 -56 -22 -52Z" fill="${c.hair}"/>`,
    bun: `<circle cx="0" cy="-104" r="8" fill="${c.hair}"/><path d="M-18 -82 Q-19 -101 0 -101 Q19 -101 18 -82 Q13 -93 0 -93 Q-13 -93 -18 -82Z" fill="${c.hair}"/>`,
  }[c.style] || "";
  const beard = c.beard === "full" ? `<path d="M-17 -80 Q-17 -56 0 -54 Q17 -56 17 -80 Q11 -70 0 -70 Q-11 -70 -17 -80Z" fill="${c.hair}"/>`
    : c.beard === "short" ? `<path d="M-15 -78 Q-14 -62 0 -61 Q14 -62 15 -78 Q10 -70 0 -70 Q-10 -70 -15 -78Z" fill="${c.hair}" opacity=".85"/>`
    : c.beard === "mustache" ? `<path d="M-8 -73 Q0 -78 8 -73 Q0 -70 -8 -73Z" fill="${c.hair}"/>` : "";
  const body = `<path d="M-28 0 L-24 -50 Q0 -62 24 -50 L28 0Z" fill="${c.coat ? "#fbfbfb" : c.top}"/>` +
    (c.coat ? `<path d="M-8 -56 L0 -30 L8 -56Z" fill="${c.top}"/><line x1="0" y1="-30" x2="0" y2="0" stroke="#ddd" stroke-width="1.5"/>` : "") +
    (c.toga ? `<path d="M-24 -50 Q0 -62 24 -50 L10 0 H-2 Q8 -30 -24 -50Z" fill="#e2d6bf"/>` : "");
  const glasses = c.glasses ? `<g fill="none" stroke="#1d1b26" stroke-width="1.6"><circle cx="-7" cy="-82" r="5"/><circle cx="7" cy="-82" r="5"/><path d="M-2 -82 h4"/></g>` : "";
  return `<g class="ch" data-c="${id}" transform="translate(${x},205) scale(${flip ? -s : s},${s})"><g class="bob">
    ${body}<rect x="-6" y="-66" width="12" height="10" fill="${c.skin}"/>
    ${c.style === "long" || c.style === "bob" ? hair : ""}
    <circle cx="0" cy="-80" r="18" fill="${c.skin}"/>
    ${c.style !== "long" && c.style !== "bob" ? hair : `<path d="M-19 -82 Q-18 -101 0 -101 Q18 -101 19 -82 Q8 -93 -4 -90 Q-12 -90 -19 -82Z" fill="${c.hair}"/>`}
    ${beard}
    <circle cx="-6.5" cy="-82" r="1.9" fill="#1d1b26"/><circle cx="6.5" cy="-82" r="1.9" fill="#1d1b26"/>
    ${c.beard === "full" ? "" : `<path d="M-5 -72 Q0 -68 5 -72" stroke="#1d1b26" stroke-width="1.6" fill="none" stroke-linecap="round"/>`}
    ${glasses}</g></g>`;
}
function portrait(id) {
  return `<svg viewBox="-30 -110 60 60" width="44" height="44" aria-hidden="true">${CHARS[id].cloud ? `<g transform="translate(0,-70) scale(.55)"><path d="M-40 10 a18 18 0 0 1 10 -30 a24 24 0 0 1 44 -6 a18 18 0 0 1 28 22 a14 14 0 0 1 -6 26 h-66 a14 14 0 0 1 -10 -12z" fill="#eef2f7" stroke="#9aa9b8" stroke-width="3"/><circle cx="-8" cy="0" r="4" fill="#1d1b26"/><circle cx="12" cy="0" r="4" fill="#1d1b26"/></g>` : drawChar(id, 0, 1).replace(/translate\(0,205\)/, "translate(0,0)")}</svg>`;
}

// ---------------------------------------------------------------- worlds per mission
// steps: indices of the 7 mission steps shown in this scene.
const WORLDS = {
  q1: [
    { bg: "lecture", title: "Trinity College, Dublin", steps: [0, 1], cast: [["nussbaum", 130], ["seneca", 280]],
      lines: {
        nussbaum: [
          "Welcome to my lecture on emotions. I'll defend an old Stoic idea: emotions are judgments that give great importance to things we don't control (p. 185).",
          "Your question has two parts. First: what do the 'other accounts' explain well? Second: how do I explain the same thing? Spend most of your time on the second.",
          "Mark p. 185 in your text: there I list what any theory must explain: the urgency and heat of emotions, how they take over, our passivity before them.",
        ],
        seneca: [
          "Salve! Nussbaum quotes me on p. 187. I loved comparing emotions to fire, sea currents and fierce gales that hurl the self about.",
          "And yet I was a Stoic who thought emotions ARE judgments. So the image of being swept away doesn't prove that emotions are thoughtless. That's the puzzle of your question.",
          "Fun fact from Nussbaum's note 32: I described 'pre-emotions', a sudden start before you really assent. Being startled isn't yet fear.",
        ],
      } },
    { bg: "plane", title: "The overnight flight", steps: [2, 3], cast: [["nussbaum", 120], ["aristotle", 290]],
      lines: {
        nussbaum: [
          "On this flight I kept seeing two images: my mother healthy, and my mother dead. Both just sat there: I could neither accept nor reject them. They were 'sitting in the hands of the world' (p. 192).",
          "That's my explanation of passivity: the judgment depends on the world, on things I can't control. I was afraid, because I accepted that she was in danger. That much I could judge.",
          "Judging is assenting to an appearance. Something strikes me as true, and I embrace it (p. 191). That's not calm bookkeeping: it's reason moving.",
        ],
        aristotle: [
          "Look out of the window. The sun appears to be about a foot wide. That's my example, on p. 191 of her text.",
          "A child accepts that appearance. Someone confused about astronomy suspends judgment. An astronomer rejects it. Three responses to one appearance: that is what judging is.",
          "I also said fear needs certain beliefs: something bad is coming, it's serious, I can't fully prevent it, but it's not yet certain (p. 188).",
        ],
      } },
    { bg: "hospital", title: "University Hospital, Philadelphia", steps: [4, 5, 6], cast: [["nussbaum", 110], ["adversary", 290]],
      lines: {
        nussbaum: [
          "When I finally accepted that she was gone, that act of acceptance WAS the upheaval. Not a cool thought first and tears later. 'That is upheaval itself' (p. 195).",
          "I ran through the streets to the hospital. But that running was only a 'vain mimesis', an imitation of the movement of my thought toward her (p. 194).",
          "If I had said to the nurses 'my beloved mother is dead, but I'm fine', you'd say I was in denial. I wouldn't really be assenting to that thought (pp. 192–193).",
        ],
        adversary: [
          "Whooosh! I'm the view that emotions are 'nonreasoning movements', pushes not pulls, from the 'animal' part of us (p. 186).",
          "I'm great at explaining why grief feels like a storm that hits you from outside. If emotions are just forces, of course you're passive before them!",
          "But I can't explain why fear is ABOUT someone, or why the fear vanishes when the news changes. That's where Nussbaum beats... oops, no comparing in the exam. Explain her view, not who wins.",
        ],
      } },
  ],
  q2: [
    { bg: "stoa", title: "The Painted Stoa, Athens", steps: [0, 1, 2], cast: [["aristotle", 120], ["nussbaum", 280]],
      lines: {
        aristotle: [
          "The big question of ethics: 'How should I live?' My answer is eudaimonia: human flourishing, a complete good life (Nicomachean Ethics I).",
          "Don't translate eudaimonia as 'happiness' as in pleasure. Friends, for example, are part of a flourishing life for their own sake, not as tools (pp. 189–190).",
        ],
        nussbaum: [
          "I call emotions eudaimonistic: they concern the person's own flourishing (p. 189). They see their object as important for its role in MY life.",
          "I don't fear every catastrophe in the world, only damage to my cherished relationships and projects. That's what makes an emotion mine.",
          "Careful: eudaimonistic doesn't mean selfish. My mother had intrinsic worth. But my emotion centred on her because she was MY mother.",
        ],
      } },
    { bg: "office", title: "A psychology office, Berkeley", steps: [3, 4], cast: [["lazarus", 120], ["prinz", 280]],
      lines: {
        lazarus: [
          "In Emotion and Adaptation (1991) I described core relational themes: the meaning of a relationship between a person and their environment for their well-being.",
          "Danger for fear, loss for sadness, an insult for anger. Each emotion has its own theme (Prinz pp. 53–54).",
        ],
        prinz: [
          "I borrow Lazarus's idea. Core relational themes are organism/environment relations that bear on well-being: dangers, losses, threats, achievements, status demotions, transgressions (p. 53).",
          "Why isn't fatigue an emotion? It matters for well-being, but it's a state of the organism, not a relation to the environment (p. 53).",
          "Here's the trick: our fear-body-pattern is reliably caused by dangers, so perceiving it represents danger (p. 55). The body carries information about 'how we are faring' (p. 57).",
        ],
      } },
    { bg: "tent", title: "The tent at dawn", steps: [5, 6], cast: [["rueckert", 90], ["nussbaum", 300]],
      lines: {
        rueckert: [
          "My poem opens Nussbaum's essay: 'Now the sun is going to rise, as bright as if no misfortune had happened during the night.'",
          "'In my tent a small lamp went out. Greetings to the joyful light of the world.' The sun shines for everyone. But grief is about my small lamp.",
        ],
        nussbaum: [
          "Emotions are 'localized': they take up their stand in my tent and focus on the small lamp there, not on light and darkness in the universe (p. 189).",
          "Now write: what's the link between emotions and well-being for me? And separately: for Prinz? Two clean explanations, no verdict.",
        ],
      } },
  ],
  q3: [
    { bg: "study", title: "William James's study, 1884", steps: [0, 1], cast: [["james", 120], ["lange", 285]],
      lines: {
        james: [
          "In 1884 I wrote: our feeling of the bodily changes as they occur IS the emotion (Prinz p. 44).",
          "Try it: imagine fear without a racing heart, shallow breath, trembling lips or goosebumps. What's left? I say: nothing (p. 46).",
          "I did admit some 'cerebral' moral, aesthetic and intellectual feelings may lack an obvious bodily expression. That's exactly the objection in your question (p. 49).",
        ],
        lange: [
          "I had the same idea in Copenhagen, in 1885, without knowing about James. Take away the terrified person's bodily symptoms: 'what is there left of his terror?' (p. 46).",
        ],
      } },
    { bg: "lab", title: "The Embodiment Lab", steps: [2, 3, 4], cast: [["prinz", 95], ["damasio", 210], ["schachter", 325]],
      lines: {
        prinz: [
          "The objection: guilt, loneliness, love that lasts for years, nostalgia: no bodily change? I refuse to call emotions a 'mongrel category' (p. 49).",
          "Look closer. Guilt may have downcast eyes, a lowered chin, a blush. Aesthetic delight sends tingles down your spine (pp. 49–50).",
          "Long-standing love is a disposition to enter bodily states, like Sally, who is 'sickened by seafood' without being sick all day (p. 50).",
          "I 'defy the critic' to name a single emotion without a bodily mark, 'at least dispositionally' (p. 50).",
        ],
        damasio: [
          "Prinz uses my 'as-if loop': the brain can simulate a bodily change that isn't actually happening (Prinz p. 48; Damasio 1999).",
          "That's another tool against 'no bodily change' cases: the brain acts as if the body had changed.",
        ],
        schachter: [
          "I injected people with adrenaline and put them next to a silly or an angry stooge (1962). Exciting, right?",
          "But I'm objection 3, not objection 2. I'm NOT what your question is about. If you write about me in this answer, you're off the question. Leave me out!",
        ],
      } },
    { bg: "gallery", title: "The Gallery of Cold Critics", steps: [5, 6], cast: [["critic", 85], ["prinz", 200], ["nussbaum", 315]],
      lines: {
        critic: [
          "Exquisite. Dreadful. Sublime. I judge paintings all day, and my pulse never moves.",
          "James mocked people like me: our motives are 'cold', 'thin', 'void of human significance' (Prinz p. 50).",
        ],
        prinz: [
          "If a critic claims delight but shows absolutely no bodily response, we might question her sincerity. Such cases are 'vague imitations' (p. 50).",
        ],
        nussbaum: [
          "Here's my test: if my pulse never went above sixty while I grieved, would you say I wasn't grieving? Of course not (p. 195).",
          "Bodily states have no 'criterial value'. So emotions can be 'defined in terms of judgment alone' (pp. 195–196). Emotions without bodily change fit that perfectly.",
          "Now write it: why do such emotions support my view, and, separately, how does Prinz deal with them? No winner.",
        ],
      } },
  ],
};

// Character hints for quiz items, by mission and item index.
const HINTS = {
  q1: [
    ["adversary", "What am I, the gusty view, good at? Think storms and being swept away."],
    ["nussbaum", "How do people usually imagine thoughts? Hot or calm? Made or suffered?"],
    ["aristotle", "Remember the sun that looks a foot wide. What do you DO with an appearance?"],
    ["nussbaum", "Is this person really accepting the thought 'someone I love deeply is gone'?"],
    ["nussbaum", "Who controls whether my mother lives? Not me. That's the key."],
    ["nussbaum", "'That is not preparation for upheaval…'"],
    ["nussbaum", "The damage is to 'me and my own'."],
    ["adversary", "Look for words like 'unlike' and 'more convincing'."],
  ],
  q2: [
    ["aristotle", "Eudaimonia = flourishing. Not pleasure."],
    ["nussbaum", "My tent, my small lamp."],
    ["nussbaum", "My mother had intrinsic worth. Still, she was MY mother."],
    ["lazarus", "My term. Relations between organism and environment…"],
    ["prinz", "Is fatigue a relation to the environment?"],
    ["prinz", "What reliably causes the fear-body-pattern?"],
    ["prinz", "I redefine appraisal more broadly than 'judgment'."],
    ["prinz", "Which one is a state of the organism?"],
  ],
  q3: [
    ["nussbaum", "If the body isn't necessary, what's left to define the emotion?"],
    ["nussbaum", "Pulse sixty. Still grieving?"],
    ["prinz", "Why should one word cover such a motley?"],
    ["prinz", "Think Sally and seafood."],
    ["prinz", "Being sickened isn't being sick all day."],
    ["critic", "James found people like me rather cold…"],
    ["prinz", "Anger and indignation feel alike but have different causes."],
    ["schachter", "Which sentence gives the writer's own opinion?"],
  ],
};

// Beyond the text: real research, with citations. Not needed for the exam.
const LABNOTES = {
  q1: [
    { title: "Helplessness and control", text: "Nussbaum points to psychology on helplessness and control (note 3). Seligman's work showed that experiencing a lack of control shapes emotional life. That connects to her idea that emotions acknowledge what we don't control.", cite: "Seligman, M. E. P. (1975). Helplessness: On Depression, Development, and Death. San Francisco: W. H. Freeman." },
    { title: "Appraisal theory", text: "Lazarus argued that emotions arise from appraisals: evaluations of what a situation means for one's well-being. Nussbaum cites this as 'neo-Stoic' psychology (note 4).", cite: "Lazarus, R. S. (1991). Emotion and Adaptation. New York: Oxford University Press." },
    { title: "Pre-emotions", text: "Seneca described 'first movements', a jolt before real assent. Being startled by a sudden noise isn't yet fear (Nussbaum note 32).", cite: "Seneca, De Ira (On Anger), Book II, ch. 3." },
  ],
  q2: [
    { title: "Core relational themes", text: "Lazarus listed a core relational theme for each emotion, for example 'facing an immediate, concrete and overwhelming physical danger' for fright, or 'having experienced an irrevocable loss' for sadness.", cite: "Lazarus, R. S. (1991). Emotion and Adaptation. New York: Oxford University Press." },
    { title: "Emotions across cultures", text: "Anthropologist Catherine Lutz studied emotion words on the Pacific atoll of Ifaluk and argued that emotions are shaped by local values. Nussbaum cites her (note 5); Prinz agrees that culture shapes elicitation files (p. 55).", cite: "Lutz, C. A. (1988). Unnatural Emotions. Chicago: University of Chicago Press." },
    { title: "Eudaimonia", text: "Aristotle argued that the highest human good is eudaimonia, an activity of the soul in accordance with virtue over a complete life. Friendship (philia) is part of it.", cite: "Aristotle, Nicomachean Ethics, Books I and IX." },
  ],
  q3: [
    { title: "Bodily maps of emotions", text: "In a study with over 700 people in Finland, Sweden and Taiwan, participants coloured where they felt activity for different emotions. The maps differed by emotion: anger and fear in the chest and upper body, happiness all over, sadness with weaker limbs. Non-basic emotions like pride, shame and envy also got distinct maps, which fits Prinz's claim that more emotions are embodied than critics think.", cite: "Nummenmaa, L., Glerean, E., Hari, R., & Hietanen, J. K. (2014). Bodily maps of emotions. PNAS, 111(2), 646–651." },
    { title: "Spinal cord injuries", text: "Hohmann found reduced emotional feeling in people with spinal cord injuries, more so the higher the injury. A later study with control groups found that many patients still experienced a full range of emotions (Prinz pp. 47–48).", cite: "Hohmann, G. W. (1966). Psychophysiology, 3(2), 143–156. · Chwalisz, K., Diener, E., & Gallagher, D. (1988). Journal of Personality and Social Psychology, 54(5), 820–828." },
    { title: "Facial feedback (with a twist)", text: "Prinz cites facial feedback as evidence that bodily changes can produce emotions (p. 46). The famous 'pen in the mouth' version from 1988 failed in a large replication across 17 labs in 2016. Science corrects itself, and that's worth knowing.", cite: "Strack, F., Martin, L. L., & Stepper, S. (1988). JPSP, 54(5), 768–777. · Wagenmakers, E.-J., et al. (2016). Perspectives on Psychological Science, 11(6), 917–928." },
    { title: "The as-if body loop", text: "Damasio proposed that the brain can simulate the body's emotional state without the body actually changing.", cite: "Damasio, A. (1999). The Feeling of What Happens. New York: Harcourt Brace." },
    { title: "James's original paper", text: "The paper that started it all, published in the journal Mind.", cite: "James, W. (1884). What is an emotion? Mind, 9(34), 188–205." },
  ],
};

const READINGS = [
  "Nussbaum, M. (2004). Emotions as Judgments of Value and Importance. In R. C. Solomon (Ed.), Thinking about Feeling (pp. 183–199). New York: Oxford University Press.",
  "Prinz, J. (2004). Embodied Emotions. In R. C. Solomon (Ed.), Thinking about Feeling (pp. 44–58). New York: Oxford University Press.",
];
