// Art: scene backgrounds, characters with expressions, lab notes with real citations.
// Characters are stylised illustrations, not likenesses.

const CHARS = {
  nussbaum: { name: "Martha Nussbaum", role: "philosopher", tint: "#ff6b4a", skin: "#f3ceaa", hair: "#d2a86a", style: "bob", top: "#d9482b", fit: "scarf" },
  prinz:    { name: "Jesse Prinz", role: "philosopher", tint: "#23c4b4", skin: "#ecc19a", hair: "#3a2a22", style: "short", top: "#168f84", fit: "tee", glasses: true },
  james:    { name: "William James", role: "psychologist, 1884", tint: "#d9a35b", skin: "#f1cba6", hair: "#8d6c4c", style: "bald", beard: "full", top: "#4d3b2c", fit: "suit" },
  lange:    { name: "Carl Lange", role: "physician, 1885", tint: "#9db4d6", skin: "#f4d2b3", hair: "#6f5d4c", style: "short", beard: "mustache", top: "#2f4257", fit: "suit" },
  seneca:   { name: "Seneca", role: "Roman Stoic", tint: "#e9dcc0", skin: "#e4b78d", hair: "#a3a3a3", style: "bald", beard: "full", top: "#f4efe4", fit: "toga" },
  aristotle:{ name: "Aristotle", role: "Greek philosopher", tint: "#e9dcc0", skin: "#dfac85", hair: "#dcdcdc", style: "curly", beard: "full", top: "#f4efe4", fit: "toga" },
  lazarus:  { name: "Richard Lazarus", role: "psychologist", tint: "#b7a3e6", skin: "#f0c9a4", hair: "#c4c4c4", style: "bald", glasses: true, top: "#6b5b95", fit: "cardigan" },
  damasio:  { name: "Antonio Damasio", role: "neuroscientist", tint: "#9fd0ff", skin: "#dca880", hair: "#6a6a6a", style: "short", beard: "short", glasses: true, top: "#3b6ea5", fit: "coat" },
  schachter:{ name: "Stanley Schachter", role: "psychologist, 1962", tint: "#ffc145", skin: "#f1cba6", hair: "#2b2b2b", style: "short", glasses: true, top: "#8e7d5b", fit: "coat" },
  rueckert: { name: "Friedrich Rückert", role: "poet, 1788–1866", tint: "#c9b8ff", skin: "#f3ceaa", hair: "#ececec", style: "long", beard: "full", top: "#3d3d5c", fit: "suit" },
  critic:   { name: "The Art Critic", role: "James's example", tint: "#ffffff", skin: "#cb9874", hair: "#1d1b26", style: "bun", glasses: true, top: "#1d1b26", fit: "turtle" },
  adversary:{ name: "The Adversary View", role: "emotions as gusts of wind", tint: "#cfe0f2", cloud: true },
};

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
    <path d="M178 130 h44 l-6 40 h-32z" fill="#6b4a2b"/>`,
  plane: `
    <rect width="400" height="220" fill="#dfe6ee"/>
    <g class="clouds"><rect x="40" y="40" width="90" height="100" rx="40" fill="#7fb3e6"/><rect x="155" y="40" width="90" height="100" rx="40" fill="#7fb3e6"/><rect x="270" y="40" width="90" height="100" rx="40" fill="#7fb3e6"/></g>
    <g fill="#fff" opacity=".9" class="drift"><ellipse cx="80" cy="100" rx="22" ry="9"/><ellipse cx="200" cy="70" rx="18" ry="7"/><ellipse cx="310" cy="110" rx="25" ry="9"/></g>
    <circle cx="200" cy="62" r="9" fill="#ffd34d"/>
    <g fill="none" stroke="#c7d0da" stroke-width="10"><rect x="40" y="40" width="90" height="100" rx="40"/><rect x="155" y="40" width="90" height="100" rx="40"/><rect x="270" y="40" width="90" height="100" rx="40"/></g>
    <rect y="168" width="400" height="52" fill="#4b5563"/>
    <g fill="#2e5c8a"><rect x="10" y="130" width="70" height="60" rx="10"/><rect x="320" y="130" width="70" height="60" rx="10"/></g>`,
  hospital: `
    <rect width="400" height="220" fill="#d9e7e4"/>
    <polygon points="0,220 400,220 300,150 100,150" fill="#b9c9c4"/>
    <rect x="100" y="40" width="200" height="110" fill="#c9dcd7"/>
    <g fill="#f8fff2" opacity=".9"><rect x="150" y="20" width="100" height="6" rx="3"/></g>
    <rect x="175" y="60" width="50" height="90" fill="#8fb3ab"/><rect x="186" y="70" width="28" height="18" fill="#e9f5f2"/>
    <rect x="160" y="44" width="80" height="12" rx="3" fill="#d23b3b"/><text x="200" y="53" fill="#fff" font-size="8" text-anchor="middle" font-family="system-ui" font-weight="700">INTENSIVE CARE</text>
    <rect x="20" y="70" width="50" height="100" fill="#a9c4bd"/><rect x="330" y="70" width="50" height="100" fill="#a9c4bd"/>
    <circle cx="350" cy="40" r="14" fill="#fff" stroke="#6b7c78" stroke-width="2"/><path d="M350 40 V31 M350 40 l6 4" stroke="#1d1b26" stroke-width="2"/>`,
  stoa: `
    <defs><linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ec5ff"/><stop offset="1" stop-color="#fde7c2"/></linearGradient></defs>
    <rect width="400" height="220" fill="url(#sky1)"/>
    <circle cx="330" cy="50" r="22" fill="#ffd34d"/>
    <path d="M0 150 Q100 120 200 140 T400 130 V220 H0Z" fill="#b8d48a"/>
    <rect x="40" y="40" width="320" height="16" fill="#f3ead8"/><polygon points="30,40 200,10 370,40" fill="#efe3cb"/>
    <g fill="#f8f1e3">${[60,110,160,210,260,310].map(x=>`<rect x="${x}" y="56" width="18" height="100"/>`).join("")}</g>
    <rect x="30" y="156" width="340" height="10" fill="#e5d8bd"/><rect x="20" y="166" width="360" height="10" fill="#d8c9aa"/>`,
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
    <rect x="130" y="135" width="150" height="10" fill="#6b4a2b"/><rect x="140" y="145" width="8" height="40" fill="#6b4a2b"/><rect x="262" y="145" width="8" height="40" fill="#6b4a2b"/>`,
  tent: `
    <defs><linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e2a5a"/><stop offset=".6" stop-color="#8b5c9e"/><stop offset="1" stop-color="#ffb36b"/></linearGradient>
    <radialGradient id="glow"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="220" fill="url(#dawn)"/>
    <g fill="#fff">${[[30,20],[80,40],[140,15],[220,30],[300,18],[360,45],[260,55],[110,60]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.4"/>`).join("")}</g>
    <circle cx="330" cy="150" r="34" fill="#ffd34d" opacity=".9"/>
    <path d="M0 150 H400 V220 H0Z" fill="#3b2d4f"/>
    <polygon points="70,175 150,80 230,175" fill="#c9a36a"/><polygon points="150,80 135,175 165,175" fill="#4a3520"/>
    <circle class="lamp" cx="150" cy="160" r="26" fill="url(#glow)"/><rect x="146" y="152" width="8" height="12" rx="2" fill="#ffd34d"/>`,
  study: `
    <rect width="400" height="220" fill="#5b3a3a"/>
    <g fill="#6d4646">${Array.from({length:20},(_,i)=>`<circle cx="${(i%10)*42+10}" cy="${Math.floor(i/10)*50+30}" r="5"/>`).join("")}</g>
    <rect x="20" y="30" width="100" height="140" fill="#3d2618"/>
    <g>${[60,95,130,165].map((y,i)=>`<rect x="24" y="${y}" width="92" height="4" fill="#2a1a10"/>${[0,1,2,3,4,5,6].map(k=>`<rect x="${26+k*12.5}" y="${y-28}" width="10" height="28" fill="${["#7a2e2e","#2e4a7a","#6b5a2e","#2e6b4a","#5a2e6b"][(k+i)%5]}"/>`).join("")}`).join("")}</g>
    <rect x="270" y="30" width="80" height="70" fill="#1a2440" stroke="#8a6a3a" stroke-width="5"/><circle cx="330" cy="48" r="7" fill="#f5f0d0"/>
    <rect y="170" width="400" height="50" fill="#3a2418"/>
    <rect x="150" y="130" width="170" height="10" fill="#4a2e1c"/><rect x="160" y="140" width="8" height="45" fill="#4a2e1c"/><rect x="302" y="140" width="8" height="45" fill="#4a2e1c"/>
    <path d="M285 130 l-10 -26 h20z" fill="#2e5a3a"/><rect x="283" y="104" width="4" height="26" fill="#c9a36a"/><circle cx="285" cy="100" r="16" fill="#ffe9a8" opacity=".25" class="lamp"/>
    <rect x="190" y="122" width="40" height="8" fill="#f3ead8"/>`,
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
    <g><rect x="175" y="110" width="10" height="22" rx="2" fill="#7fd1c7" opacity=".8"/><rect x="195" y="105" width="12" height="27" rx="3" fill="#c39bd3" opacity=".8"/><rect x="220" y="114" width="9" height="18" rx="2" fill="#f5b041" opacity=".8"/></g>`,
  gallery: `
    <rect width="400" height="220" fill="#f6f5f2"/>
    <rect y="165" width="400" height="55" fill="#d9d3c7"/>
    <rect x="30" y="35" width="90" height="70" fill="#fff" stroke="#c9a36a" stroke-width="5"/><circle cx="60" cy="70" r="18" fill="#e4572e"/><rect x="72" y="50" width="38" height="45" fill="#17a398"/>
    <rect x="160" y="25" width="80" height="95" fill="#fff" stroke="#1d1b26" stroke-width="3"/><path d="M170 110 Q200 30 230 110" fill="none" stroke="#7b5cd6" stroke-width="8"/>
    <rect x="280" y="40" width="90" height="65" fill="#fff" stroke="#c9a36a" stroke-width="5"/><g fill="#e0a100"><rect x="290" y="50" width="20" height="45"/><rect x="315" y="62" width="20" height="33"/><rect x="340" y="56" width="20" height="39"/></g>
    <rect x="150" y="150" width="100" height="10" fill="#6b5a4a"/>`,
};


// ---------------------------------------------------------------- characters
function faceSVG(ink, y, beard) {
  // brows, blinking eyes and four mouths; CSS shows the mouth for the current mood
  return `<g class="brows" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"><path class="bl" d="M-12 ${y - 9} l9 -1"/><path class="br" d="M3 ${y - 10} l9 1"/></g>
    <g class="eyes" fill="${ink}"><ellipse cx="-7.5" cy="${y}" rx="2.3" ry="2.8"/><ellipse cx="7.5" cy="${y}" rx="2.3" ry="2.8"/></g>
    <g class="mouth" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round">
      <path class="m-idle" d="M-5 ${y + 12} q5 3 10 0"/>
      <path class="m-happy" d="M-7 ${y + 10} q7 8 14 0" fill="${beard ? "none" : "#fff"}"/>
      <path class="m-sad" d="M-6 ${y + 14} q6 -5 12 0"/>
      <ellipse class="m-talk" cx="0" cy="${y + 12}" rx="4" ry="3.2" fill="#5a1f1f" stroke="none"/>
    </g>`;
}
function drawChar(id, x, s = 1.2, flip = false) {
  const c = CHARS[id], ink = "#1d1b26";
  if (c.cloud) return `<g class="ch" data-c="${id}" transform="translate(${x},118) scale(${s})"><g class="bob float">
      <g stroke="#9aa9b8" stroke-width="3" stroke-linecap="round" class="wind"><path d="M-78 -12 h26"/><path d="M-88 6 h30"/><path d="M-74 24 h20"/></g>
      <path d="M-44 14 a20 20 0 0 1 10 -34 a26 26 0 0 1 48 -6 a20 20 0 0 1 30 24 a15 15 0 0 1 -6 28 h-72 a15 15 0 0 1 -10 -12z" fill="#f1f5fa" stroke="#9aa9b8" stroke-width="2.5"/>
      <g class="face">${faceSVG(ink, -4, false)}</g></g></g>`;
  const H = c.hair;
  const back = { bob: `<path d="M-24 -84 Q-27 -113 0 -113 Q27 -113 24 -84 L25 -64 Q18 -66 17 -80 L-17 -80 Q-18 -66 -25 -64Z" fill="${H}"/>`,
                 long: `<path d="M-24 -84 Q-27 -113 0 -113 Q27 -113 24 -84 L27 -48 Q17 -52 17 -80 L-17 -80 Q-17 -52 -27 -48Z" fill="${H}"/>` }[c.style] || "";
  const front = {
    bob: `<path d="M-20 -90 Q-19 -110 2 -109 Q21 -108 20 -90 Q9 -101 -5 -98 Q-14 -97 -20 -90Z" fill="${H}"/>`,
    long: `<path d="M-20 -90 Q-19 -110 0 -110 Q19 -110 20 -90 Q10 -100 0 -99 Q-10 -100 -20 -90Z" fill="${H}"/>`,
    short: `<path d="M-20 -90 Q-22 -111 0 -111 Q22 -111 20 -90 Q14 -102 0 -102 Q-14 -102 -20 -90Z" fill="${H}"/>`,
    bald: `<circle cx="-19" cy="-88" r="5.5" fill="${H}"/><circle cx="19" cy="-88" r="5.5" fill="${H}"/>`,
    curly: [[-17,-98],[-8,-106],[3,-108],[13,-103],[19,-94],[-20,-90]].map(([a,b]) => `<circle cx="${a}" cy="${b}" r="7.5" fill="${H}"/>`).join(""),
    bun: `<circle cx="0" cy="-114" r="8" fill="${H}"/><path d="M-20 -90 Q-22 -110 0 -110 Q22 -110 20 -90 Q14 -101 0 -101 Q-14 -101 -20 -90Z" fill="${H}"/>`,
  }[c.style] || "";
  const beard = c.beard === "full" ? `<path d="M-20 -88 Q-21 -60 0 -56 Q21 -60 20 -88 Q14 -72 0 -72 Q-14 -72 -20 -88Z" fill="${H}"/>`
    : c.beard === "short" ? `<path d="M-18 -84 Q-17 -64 0 -62 Q17 -64 18 -84 Q12 -72 0 -72 Q-12 -72 -18 -84Z" fill="${H}" opacity=".8"/>`
    : c.beard === "mustache" ? `<path d="M-10 -79 Q0 -85 10 -79 Q0 -75 -10 -79Z" fill="${H}"/>` : "";
  const fit = {
    scarf: `<path d="M-14 -60 Q0 -48 14 -60 L10 -50 Q0 -42 -10 -50Z" fill="#ffd9a0"/><path d="M4 -50 l8 26 l-10 2 l-4 -24z" fill="#ffd9a0"/>`,
    tee: `<path d="M-10 -60 Q0 -52 10 -60" fill="none" stroke="#0e6f66" stroke-width="3"/>`,
    suit: `<path d="M-12 -60 L0 -34 L12 -60 L6 -62 L0 -50 L-6 -62Z" fill="#f4efe4"/><path d="M-4 -52 h8 l-2 6 h-4z" fill="#7a2e2e"/>`,
    toga: `<path d="M-32 -44 Q-30 -58 -12 -60 L12 -60 Q30 -58 32 -44 L14 0 H-4 Q10 -32 -32 -44Z" fill="#e0d3ba"/><circle cx="-20" cy="-50" r="4" fill="#c9a36a"/>`,
    cardigan: `<path d="M-10 -60 L0 -30 L10 -60" fill="#f4efe4"/><circle cx="0" cy="-22" r="2" fill="#f4efe4"/><circle cx="0" cy="-10" r="2" fill="#f4efe4"/>`,
    coat: `<path d="M-36 0 L-32 -44 Q-30 -58 -12 -60 L0 -32 L12 -60 Q30 -58 32 -44 L36 0Z" fill="#fbfbfb"/><line x1="0" y1="-32" x2="0" y2="0" stroke="#d5d9de" stroke-width="2"/><rect x="12" y="-30" width="12" height="3" fill="#d5d9de"/>`,
    turtle: `<rect x="-9" y="-68" width="18" height="12" rx="4" fill="${c.top}"/>`,
  }[c.fit] || "";
  const glasses = c.glasses ? `<g fill="rgba(255,255,255,.25)" stroke="${ink}" stroke-width="1.8"><circle cx="-7.5" cy="-88" r="6.2"/><circle cx="7.5" cy="-88" r="6.2"/><path d="M-1.3 -88 h2.6" fill="none"/></g>` : "";
  return `<g class="ch" data-c="${id}" transform="translate(${x},222) scale(${flip ? -s : s},${s})"><g class="bob">
    ${back}
    <path d="M-36 0 L-32 -44 Q-30 -58 -12 -60 L12 -60 Q30 -58 32 -44 L36 0Z" fill="${c.top}"/>
    <rect x="-7" y="-70" width="14" height="13" fill="${c.skin}"/>
    ${fit}
    <circle cx="-20" cy="-86" r="4" fill="${c.skin}"/><circle cx="20" cy="-86" r="4" fill="${c.skin}"/>
    <circle cx="0" cy="-88" r="20" fill="${c.skin}"/>
    ${front}${beard}
    <g class="face">${faceSVG(ink, -88, c.beard === "full" || c.beard === "short")}</g>
    ${glasses}</g></g>`;
}
function portrait(id, size = 44) {
  const c = CHARS[id];
  const inner = c.cloud ? drawChar(id, 0, .5).replace(/translate\(0,118\)/, "translate(4,-84)") : drawChar(id, 0, 1).replace(/translate\(0,222\)/, "translate(0,0)");
  return `<svg class="portrait" viewBox="-28 -118 56 60" width="${size}" height="${size}" aria-hidden="true"><rect x="-28" y="-118" width="56" height="60" fill="${c.tint}" opacity=".28"/>${inner}</svg>`;
}
function sceneSVG(sc, s = 1.2) {
  return `<svg viewBox="0 0 400 222" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${sc.title}">${BG[sc.bg]}
    <defs><linearGradient id="vg" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#12101c" stop-opacity="0"/><stop offset="1" stop-color="#12101c" stop-opacity=".55"/></linearGradient></defs>
    <rect width="400" height="222" fill="url(#vg)"/>
    ${sc.cast.map(([id, x]) => drawChar(id, x, s, x > 200 && !CHARS[id].cloud)).join("")}</svg>`;
}

// ---------------------------------------------------------------- lab notes: real research, by mission and scene
const LAB = {
  q1: [
    [{ title: "Why Seneca talks about storms", text: "Seneca compared anger to fire and gales, yet held that emotions are judgments. He also described 'first movements': a jolt before real assent. Being startled is not yet being afraid (Nussbaum note 32).", cite: "Seneca, De Ira (On Anger), Book II, chs. 1–4." }],
    [{ title: "Helplessness and control", text: "Nussbaum points to psychological work on helplessness and control (note 3). Seligman showed how deeply the experience of not being in control shapes emotional life.", cite: "Seligman, M. E. P. (1975). Helplessness: On Depression, Development, and Death. W. H. Freeman." }],
    [{ title: "Appraisal theory", text: "Nussbaum calls modern appraisal theories 'neo-Stoic' (p. 186, note 4). Lazarus argued that emotions arise from evaluating what a situation means for one's well-being.", cite: "Lazarus, R. S. (1991). Emotion and Adaptation. Oxford University Press." }],
  ],
  q2: [
    [{ title: "Eudaimonia", text: "Aristotle argues that the highest human good is eudaimonia: activity of the soul in accordance with virtue, over a complete life. Friendship is part of it.", cite: "Aristotle, Nicomachean Ethics, Books I and IX." }],
    [{ title: "A theme for each emotion", text: "Lazarus lists a core relational theme per emotion. Fright: 'facing an immediate, concrete, and overwhelming physical danger'. Sadness: 'having experienced an irrevocable loss'.", cite: "Lazarus, R. S. (1991). Emotion and Adaptation. Oxford University Press." },
     { title: "Basic emotions across cultures", text: "Prinz builds on Ekman and Friesen's finding that people in an isolated New Guinea culture matched facial expressions to emotion stories much like Westerners do (p. 53).", cite: "Ekman, P., & Friesen, W. V. (1971). Constants across cultures in the face and emotion. Journal of Personality and Social Psychology, 17(2), 124–129." }],
    [{ title: "Emotions and culture", text: "On the Pacific atoll of Ifaluk, Catherine Lutz found emotion concepts tied to local values. Nussbaum cites her (note 5). Prinz agrees that culture shapes what triggers our emotions (p. 56).", cite: "Lutz, C. A. (1988). Unnatural Emotions. University of Chicago Press." }],
  ],
  q3: [
    [{ title: "The paper that started it", text: "James argued that we do not cry because we are sad: we feel sad because we cry.", cite: "James, W. (1884). What is an emotion? Mind, 9(34), 188–205." }],
    [{ title: "Bodily maps of emotions", text: "701 people in Finland, Sweden and Taiwan coloured in where they feel each emotion. The maps differed by emotion and matched across cultures. Pride, shame and envy got their own maps too, which fits Prinz's hunch that more emotions are embodied than critics think.", cite: "Nummenmaa, L., Glerean, E., Hari, R., & Hietanen, J. K. (2014). Bodily maps of emotions. PNAS, 111(2), 646–651." },
     { title: "Spinal cord injuries", text: "Hohmann found weaker emotional feelings after spinal cord injury, more so with higher injuries. A later study with control groups found that many patients still report a full emotional life (Prinz pp. 47–48).", cite: "Hohmann, G. W. (1966). Psychophysiology, 3(2), 143–156. · Chwalisz, K., Diener, E., & Gallagher, D. (1988). Journal of Personality and Social Psychology, 54(5), 820–828." },
     { title: "The as-if body loop", text: "Damasio proposed that the brain can simulate an emotional body state without the body actually changing.", cite: "Damasio, A. (1999). The Feeling of What Happens. Harcourt Brace." }],
    [{ title: "Facial feedback, with a twist", text: "Prinz cites facial feedback as evidence that bodily changes can produce emotions (p. 46). The famous 'pen in the mouth' study failed in a replication across 17 labs. Science corrects itself.", cite: "Strack, F., Martin, L. L., & Stepper, S. (1988). JPSP, 54(5), 768–777. · Wagenmakers, E.-J., et al. (2016). Perspectives on Psychological Science, 11(6), 917–928." }],
  ],
};

const READINGS = [
  "Nussbaum, M. (2004). Emotions as Judgments of Value and Importance. In R. C. Solomon (Ed.), Thinking about Feeling (pp. 183–199). Oxford University Press.",
  "Prinz, J. (2004). Embodied Emotions. In R. C. Solomon (Ed.), Thinking about Feeling (pp. 44–58). Oxford University Press.",
];
