// Everything on top of the world: start page, conversation sheet, questions, notes and the exam kit.
// The teaching content comes from ../content.js, ../story.js and ../scenes.js, the same files the 2D version uses,
// and progress is stored under the same key, so students can switch between the two.
import { World } from "./world.js";

// ------------------------------------------------------------ state
const KEY = "emotion-lab-v2";
let stored = {}; try { stored = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) {}
const S = Object.assign({ pos: {}, done: {}, notes: {}, copied: {}, miss: {}, answers: {}, plans: {}, questions: [], warmBest: null }, stored);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const $app = document.getElementById("app"), $bar = document.getElementById("bar");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const h = html => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let tt; const toast = t => { const el = document.getElementById("toast"); el.textContent = t; el.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => el.classList.remove("show"), 1900); };
const M = id => MISSIONS.find(m => m.id === id);
const TITLES = { q1: "The storm and the judgment", q2: "Emotions and the good life", q3: "Emotions without a body?" };
const sid = (m, s) => m + "-" + s;
const sceneDone = (m, s) => !!S.done[sid(m, s)];
const ALLNOTES = [];
for (const m in STORY) STORY[m].forEach((sc, s) => sc.beats.forEach((b, i) => { if (b.note) ALLNOTES.push(Object.assign({ id: `${m}:${s}:${i}`, m, s }, b.note)); }));
const noteCount = () => ALLNOTES.filter(n => S.notes[n.id]).length;
const noteEl = (n, withBox) => { const el = h(`<div class="note ${n.w}"><span class="pg">${n.w === "N" ? "Nussbaum" : "Prinz"} ${esc(n.p)}</span><span>${esc(n.k)}</span>${withBox ? `<input type="checkbox" aria-label="copied into my text" ${S.copied[n.id] ? "checked" : ""}>` : ""}</div>`); if (withBox) el.querySelector("input").onchange = e => { S.copied[n.id] = e.target.checked; save(); }; return el; };

let speakingBtn = null;
function speak(text, btn) {
  if (!("speechSynthesis" in window)) return toast("Audio isn't available here");
  if (speakingBtn === btn && speechSynthesis.speaking) { speechSynthesis.cancel(); speakingBtn = null; btn.textContent = "🔊 Listen"; return; }
  speechSynthesis.cancel(); if (speakingBtn) speakingBtn.textContent = "🔊 Listen";
  const u = new SpeechSynthesisUtterance(text.replace(/\(pp?\. [^)]*\)/g, "")); u.lang = "en-US";
  const v = speechSynthesis.getVoices().find(v => /^en/i.test(v.lang) && /natural|google|samantha|daniel|aria|jenny/i.test(v.name)) || speechSynthesis.getVoices().find(v => /^en/i.test(v.lang)); if (v) u.voice = v;
  u.onend = u.onerror = () => { btn.textContent = "🔊 Listen"; speakingBtn = null; };
  btn.textContent = "⏹ Stop"; speakingBtn = btn; speechSynthesis.speak(u);
}
if ("speechSynthesis" in window) speechSynthesis.getVoices();
const listenBtn = text => { const b = h(`<button class="btn small ghost" style="margin-top:10px">🔊 Listen</button>`); b.onclick = () => speak(text, b); return b; };
let rec = null; const stopMic = () => { if (rec) { try { rec.stop(); } catch (e) {} rec = null; } };
// settings that only the 3D version has
let own = {}; try { own = JSON.parse(localStorage.getItem("emotion-lab-walk") || "{}"); } catch (e) {}
const O = Object.assign({ me: "s1", voice: false, walked: 0 }, own), saveO = () => { try { localStorage.setItem("emotion-lab-walk", JSON.stringify(O)); } catch (e) {} };
const $ = id => document.getElementById(id);
const face = (id, size) => `<img class="face" src="img/face-${id}.webp" width="${size}" height="${size}" alt="">`;
const portrait = face;

// ------------------------------------------------------------ voices: each thinker sounds a little different
const VOICE = { nussbaum: [1, 1.08, "f"], critic: [1.02, .95, "f"], prinz: [1.06, 1.02, "m"], james: [.95, .86, "m"], lange: [.95, .95, "m"], aristotle: [.92, .8, "m"], seneca: [.9, .74, "m"], lazarus: [.96, .9, "m"], damasio: [.96, .93, "m"], schachter: [1.04, 1.06, "m"], rueckert: [.9, .97, "m"], adversary: [1.1, .5, "m"] };
const canTalk = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window; if (canTalk) speechSynthesis.getVoices();
function pickVoice(sex) {
  const all = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)), F = /female|samantha|karen|moira|tessa|fiona|victoria|ava|allison|susan|zira|aria|jenny|sonia|libby|google us english/i, M2 = /\bmale|daniel|alex\b|aaron|arthur|fred|tom\b|oliver|rishi|david|mark\b|guy|ryan|george|google uk english male/i;
  const good = all.filter(v => /natural|premium|enhanced|google|siri/i.test(v.name)), want = v => sex === "f" ? F.test(v.name) && !/\bmale/i.test(v.name) : M2.test(v.name) && !/female/i.test(v.name); return good.find(want) || all.find(want) || good[0] || all[0];
}
const quiet = () => { if (canTalk) speechSynthesis.cancel(); };
// c says text: the body always moves; the sound only if the student switched it on
function utter(c, text, mood) {
  quiet(); if (!world || !world.me) return; const [rate, pitch, sex] = VOICE[c] || [1, 1, "m"]; world.say(c, text, mood, 14.5 * rate);
  if (!O.voice || !canTalk) return; const u = new SpeechSynthesisUtterance(text.replace(/\(pp?\. [^)]*\)/g, "")), v = pickVoice(sex); u.lang = "en-US"; if (v) u.voice = v; u.rate = rate; u.pitch = pitch;
  const mine = utter.id = (utter.id || 0) + 1; u.onend = () => { if (mine === utter.id) world.cast[c]?.hush(); }; u.onstart = () => { if (mine === utter.id && world.cast[c]) world.say(c, text, mood, 14.5 * rate); }; speechSynthesis.speak(u);
}

// ------------------------------------------------------------ the world, made when it is first needed
let world = null; const calm = matchMedia("(prefers-reduced-motion:reduce)").matches, phone = matchMedia("(pointer:coarse)").matches || Math.min(innerWidth, innerHeight) < 520;
function getWorld() {
  if (world) return world; const q = new URLSearchParams(location.search);
  world = new World($("c"), { phone, reduced: calm, post: !phone && q.get("post") !== "0" }); if (q.has("still")) world.start = () => {}; window.world = world;
  world.onStick = s => { const e = $("stick"); if (!s) { e.className = ""; e.style.cssText = ""; e.firstElementChild.style.transform = ""; return; } e.className = "on"; e.style.left = s.x + "px"; e.style.top = s.y + "px"; e.firstElementChild.style.transform = `translate(${s.dx}px,${s.dy}px)`; };
  world.onFrame = tag; world.onLost = () => { location.reload(); }; return world;
}
// name floating over the person to walk to; sticks to the screen edge when they are out of view
function tag() {
  const e = $("tag"), g = world.goal; if (!g || world.mode !== "walk") { e.style.opacity = 0; return; } const p = world.where(g.lead); if (!p) return; const m = 70, W = innerWidth, H = innerHeight; let { x, y } = p; const off = p.back || x < 30 || x > W - 30; if (p.back) x = x < W / 2 ? W : 0; x = Math.max(m, Math.min(W - m, x)); y = off ? H * .4 : Math.max(90, Math.min(H - 220, y));
  e.style.opacity = 1; e.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`; e.textContent = (off && x < W / 2 ? "← " : "") + CHARS[g.lead].name + (off && x >= W / 2 ? " →" : "");
}
const sheet = $("sheet"), sbody = $("sbody"), sdock = $("sdock");
function room() { // tell the camera which part of the screen is free
  if (!world) return; const open = sheet.classList.contains("open"), side = getComputedStyle(sheet).getPropertyValue("--side").trim() === "1"; world.free = { l: 0, t: 56, r: open && side ? sheet.offsetWidth + 24 : 0, b: open && !side ? Math.min(sheet.offsetHeight, innerHeight * .62) : 0 };
}
new ResizeObserver(room).observe(sheet); addEventListener("resize", room);
const openSheet = on => { sheet.classList.toggle("open", on); sheet.inert = !on; room(); };

// ------------------------------------------------------------ router (plain #names only)
let route = "";
function go(r) { quiet(); stopMic(); route = r || ""; try { history.pushState(null, "", route ? "#" + route : location.pathname + location.search); } catch (e) { location.hash = route; } render(); }
window.addEventListener("popstate", () => { const r = location.hash.slice(1); if (r !== route) { quiet(); stopMic(); route = r; render(); } });
let keyHandler = null; document.addEventListener("keydown", e => { if (keyHandler && !/TEXTAREA|INPUT|SELECT/.test(e.target.tagName)) keyHandler(e); });
let scene = null; // the conversation that is running
function render() {
  const m = /^(q[123])-(\d)$/.exec(route), play = m && STORY[m[1]] && STORY[m[1]][+m[2]];
  if (scene && scene.key !== route) { // a kit page opened from inside a scene only covers it
    if (!play && route) { Page(); return; } scene.stop(); scene = null; }
  if (play) { $("page").classList.remove("open"); keyHandler = null; if (scene) { scene.back(); return; } return Play(m[1], +m[2]); }
  Page();
}
function Page() {
  keyHandler = null; $app.innerHTML = ""; $bar.innerHTML = ""; $("page").classList.add("open"); $("page").scrollTop = 0;
  ({ notes: Notes, words: Words, speed: Speed, review: Review, questions: Questions, rules: Rules }[route] || Home)();
}
const leave = () => go(scene ? scene.key : "");
function topbar(title, sub) { const b = h(`<div class="bar"><div class="in"><button class="back" aria-label="Back">←</button><div class="ttl"><b>${esc(title)}</b><small>${esc(sub || "")}</small></div></div></div>`); b.querySelector(".back").onclick = leave; $bar.append(b); return b; }

// ------------------------------------------------------------ home
function nextUp() { for (const m of MISSIONS) for (let s = 0; s < 3; s++) if (!sceneDone(m.id, s) && S.pos[sid(m.id, s)] != null) return [m.id, s]; for (const m of MISSIONS) for (let s = 0; s < 3; s++) if (!sceneDone(m.id, s)) return [m.id, s]; return null; }
const ME = [["s1", "Student in a grey T-shirt"], ["s2", "Student with a ponytail, black T-shirt"], ["s3", "Student with a headscarf"], ["s4", "Student in a hoodie"]];
function Home() {
  const nu = nextUp(), started = Object.keys(S.pos).length || Object.keys(S.done).length, bg = nu ? STORY[nu[0]][nu[1]].bg : "stoa";
  $app.append(h(`<div class="hero3"><img src="img/place-${bg}.webp" alt=""><div class="tx"><h1>Emotion Lab</h1><p>Walk into nine places, meet Nussbaum, Prinz and their rivals, and let them question you until you can explain their ideas in your own words.</p></div></div>`));
  if (nu) { const sc = STORY[nu[0]][nu[1]], b = h(`<button class="btn wide accent" style="margin-top:12px">${started ? "Continue" : "Start"}: ${esc(sc.title)} →</button>`); b.onclick = () => go(sid(...nu)); $app.append(b); }
  else $app.append(h(`<div class="card" style="text-align:center"><div style="font-size:40px">🎓</div><h3>All nine places done</h3><p class="mute small">The day before the exam: rewrite one answer from memory, and copy your margin notes into your printed text.</p></div>`));
  const set = h(`<div class="card setup"><div><b>You are</b><div class="who4" role="radiogroup" aria-label="Choose your student"></div></div><label class="sw"><span><b>Voices</b><small>${canTalk ? "The thinkers speak out loud" : "Not available in this browser"}</small></span><input type="checkbox" ${O.voice && canTalk ? "checked" : ""} ${canTalk ? "" : "disabled"}><i></i></label></div>`);
  ME.forEach(([id, l]) => { const b = h(`<button role="radio" aria-label="${l}" aria-checked="${O.me === id}">${face(id, 60)}</button>`); b.onclick = () => { O.me = id; saveO(); set.querySelectorAll("[role=radio]").forEach(x => x.setAttribute("aria-checked", x === b)); }; set.querySelector(".who4").append(b); });
  set.querySelector("input").onchange = e => { O.voice = e.target.checked; saveO(); voiceBtn(); }; $app.append(set);
  $app.append(h(`<p class="mute small" style="margin-top:14px">In the exam you answer <b style="color:var(--txt)">one</b> of three questions, on paper, in your own words. Each mission below prepares one question in about 15 minutes. Try all three, then go deep on your favourite.</p>`));
  MISSIONS.forEach((m, i) => {
    $app.append(h(`<div class="mhead"><div class="num" style="color:${m.color}">${i + 1}</div><div><h2>${esc(TITLES[m.id])}</h2></div></div>`), h(`<details class="qteaser"><summary style="font-weight:500">Exam question ${i + 1}</summary><p style="margin-top:6px">${esc(m.question)}</p></details>`)); const tiles = h(`<div class="tiles"></div>`);
    STORY[m.id].forEach((sc, s) => { const done = sceneDone(m.id, s), open = s === 0 || sceneDone(m.id, s - 1), next = open && !done, t = h(`<button class="tile ${done ? "done" : next ? "next" : open ? "" : "lock"}"><img src="img/place-${sc.bg}.webp" alt="" loading="lazy"><span class="st">${done ? "✓" : open ? "▶" : "🔒"}</span><span class="lb">${esc(sc.title)}<small>${esc(sc.goal)}</small></span></button>`); t.onclick = () => open ? go(sid(m.id, s)) : toast("Finish the place before it first"); tiles.append(t); });
    $app.append(tiles);
  });
  $app.append(h(`<h2>Your kit</h2>`));
  const tools = h(`<div class="tools"></div>`), missN = Object.keys(S.miss).length;
  [["notes", "📝", "Margin notes", `${noteCount()} of ${ALLNOTES.length} collected`], ["speed", "⚡", "Speed round", S.warmBest == null ? "Who said it? 2 minutes" : `Best ${S.warmBest}/${WARMUP.length}`],
   ["review", "🔁", "Second chances", missN ? `${missN} question${missN > 1 ? "s" : ""} to retry` : "Nothing to retry"], ["words", "📖", "Word bank", "Hard words in plain English"],
   ["questions", "💬", "Questions for class", `${S.questions.length} saved`], ["rules", "📋", "Exam rules", "What Ariane expects"]].forEach(([r, ic, t, s]) => { const b = h(`<button class="tool"><span class="ic">${ic}</span>${t}<small>${s}</small></button>`); b.onclick = () => go(r); tools.append(b); });
  $app.append(tools);
  $app.append(h(`<p style="margin:18px 0 0"><a class="flat" href="../">Prefer the drawn version? It has the same scenes and shares your progress.</a></p>`));
  $app.append(h(`<p class="refs">Progress stays on this device. Nothing is uploaded. The people here are stock 3D figures, not portraits or likenesses: their lines paraphrase the course readings, and words in quotation marks are quoted from them, with page numbers of the printed texts. Voices are computer voices. Figures and motion capture: Microsoft Rocketbox (MIT licence). 3D engine: three.js (MIT licence).</p>`));
}

// ------------------------------------------------------------ play a scene
function voiceBtn() { const b = $("voice"); b.textContent = O.voice ? "🔊" : "🔇"; b.setAttribute("aria-label", O.voice ? "Turn voices off" : "Turn voices on"); b.hidden = !canTalk; }
$("voice").onclick = () => { O.voice = !O.voice; saveO(); voiceBtn(); if (O.voice) { toast("Voices on"); scene?.again(); } else quiet(); }; $("menu").onclick = () => go(""); $("notes").onclick = () => go("notes"); voiceBtn();

function Play(mid, si) {
  const m = M(mid), sc = STORY[mid][si], key = sid(mid, si); if (si > 0 && !sceneDone(mid, si - 1)) return go("");
  let w; try { w = getWorld(); } catch (e) { console.error(e); $app.innerHTML = ""; $("page").classList.add("open"); $app.append(h(`<div class="card" style="margin-top:40px"><h3>This device can't show the 3D world</h3><p>The drawn version has the same scenes, questions and notes.</p><a class="btn wide accent" href="../#${key}">Open the drawn version</a></div>`)); return; }
  const queue = sc.beats.map((_, i) => i), retry = new Set(); let qi = Math.min(S.pos[key] || 0, sc.beats.length - 1), alive = true, last = null, keys = null, started = false, goTimer = 0;
  const segs = $("segs"), body = sbody, dock = sdock; $("ttl").innerHTML = `<b>${esc(sc.title)}</b><small>Mission ${MISSIONS.indexOf(m) + 1} · ${esc(sc.goal)}</small>`; $("nn").textContent = noteCount(); $("hud").classList.add("open"); segs.innerHTML = ""; openSheet(false); $("go").classList.remove("open");
  scene = { key, stop() { alive = false; clearTimeout(goTimer); quiet(); w.close(); openSheet(false); $("hud").classList.remove("open"); $("go").classList.remove("open"); $("load").classList.remove("open"); $("tag").style.opacity = 0; }, back() { keyHandler = keys; $("nn").textContent = noteCount(); }, again() { if (last && w.mode === "talk") utter(...last); } };
  const L = $("load"); L.querySelector("img").src = `img/place-${sc.bg}.webp`; L.querySelector("h2").textContent = sc.title; L.querySelector("p").textContent = sc.goal; L.querySelector("i").style.transform = "scaleX(0)"; L.classList.add("open");
  w.open(sc.bg, sc.cast.map(c => c[0]), O.me, queue[qi], p => L.querySelector("i").style.transform = `scaleX(${p})`).then(ok => { if (!ok || !alive) return; room(); w.start(); L.classList.remove("open"); started = true; show(); }).catch(e => { if (!alive) return; console.error(e); L.classList.remove("open"); openSheet(true); body.innerHTML = ""; body.append(h(`<p>The place didn't load. Check your connection and try again.</p>`)); setDock("Try again", () => { scene.stop(); scene = null; render(); }); });

  const setKeys = f => { keys = f; if (scene && scene.key === route) keyHandler = f; };
  // walk to where the conversation goes on, then continue
  function walk(i) {
    const st = w.place.stops[i]; openSheet(false); setKeys(null); drawSegs(); $("cue").textContent = st.cue || `Walk up to ${CHARS[Object.keys(st.spots)[0]].name}`; const b = $("gob"), lead = CHARS[Object.keys(st.spots)[0]].name; b.textContent = "Walk there for me"; b.onclick = () => { w.auto(); b.textContent = "Walking…"; }; b.setAttribute("aria-label", "Walk to " + lead);
    $("how").innerHTML = O.walked < 3 ? (phone ? "Tap the ground to walk, or drag here like a joystick. Drag higher up to look around." : "Click the ground to walk, or use W A S D. Drag to look around.") : ""; $("ghost").classList.toggle("open", phone && O.walked < 6); clearTimeout(goTimer); goTimer = setTimeout(() => alive && w.mode === "walk" && $("go").classList.add("open"), i && !calm ? 500 : 900);
    w.goTo(i).then(() => { if (!alive) return; clearTimeout(goTimer); O.walked++; saveO(); $("go").classList.remove("open"); $("ghost").classList.remove("open"); show(); });
  }
  const line = (c, text, cls, mood) => { last = [c, text, mood]; utter(c, text, mood); body.append(bubble(c, text, cls)); };
  function bubble(c, text, cls) { const C = CHARS[c]; return h(`<div class="say ${cls || ""}"><div class="who">${face(c, 34)}<span>${esc(C.name)}</span><small>${esc(C.role)}</small></div><div class="tx">${esc(text)}</div></div>`); }
  function setDock(label, fn, disabled) { const b = h(`<button class="btn wide">${label}</button>`); b.disabled = !!disabled; b.onclick = fn; dock.innerHTML = ""; dock.append(b); return b; }
  const clearDock = () => dock.innerHTML = "";
  function drawSegs() { const cur = queue[qi]; segs.innerHTML = sc.beats.map((_, i) => `<i class="${i === cur ? "c" : (i < cur || retry.has(qi)) && !queue.slice(qi).includes(i) ? "d" : i < cur ? "d" : ""}"></i>`).join(""); }
  function advance() { qi++; if (qi >= queue.length) return finish(); if (!retry.has(qi)) { S.pos[key] = queue[qi]; save(); } show(); }
  function earn(b, bi) { if (!b.note) return null; const id = `${mid}:${si}:${bi}`, isNew = !S.notes[id]; S.notes[id] = true; save(); $("nn").textContent = noteCount(); const el = noteEl(Object.assign({ id }, b.note)); if (isNew) { el.classList.add("new"); $("notes").classList.remove("bump"); void $("notes").offsetWidth; $("notes").classList.add("bump"); } return el; }
  const intoView = el => setTimeout(() => (el || body.lastElementChild)?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "nearest" }), 60);
  function show() {
    const bi = queue[qi], b = sc.beats[bi], at = w.stopOf(bi); if (w.mode !== "talk" || at > w.stop) return walk(Math.max(at, w.stop)); // questions that come back are asked where we stand
    body.innerHTML = ""; clearDock(); drawSegs(); setKeys(null); sheet.classList.toggle("tall", b.t === "write" || b.t === "forge" || b.t === "plan" || b.t === "sort"); sheet.classList.toggle("work", b.t === "write" || b.t === "forge");
    ({ say: bSay, predict: bPredict, ask: bAsk, sort: bSort, plan: bPlan, write: bWrite, forge: bForge }[b.t])(b, bi); openSheet(true); body.scrollTop = 0; body.classList.remove("in"); void body.offsetWidth; body.classList.add("in");
  }
  function bSay(b) {
    line(b.c, b.x, "", b.mood); if (b.cite) body.append(h(`<div class="cite"><span>📚</span><span>${esc(b.cite)}</span></div>`));
    setDock("Continue", advance); setKeys(e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); advance(); } });
  }
  function options(list, onPick) {
    const box = h(`<div class="opts"></div>`); list.forEach((o, k) => { const el = h(`<button class="opt"><kbd>${k + 1}</kbd><span>${esc(o.x)}</span></button>`); el.onclick = () => onPick(o, el, box); box.append(el); });
    setKeys(e => { const k = +e.key; if (k >= 1 && k <= list.length && !box.children[k - 1].disabled) box.children[k - 1].click(); }); return box;
  }
  const enterContinues = () => setKeys(e => { if (e.key === "Enter") { const b = dock.querySelector("button"); if (b && !b.disabled) { e.preventDefault(); b.click(); } } });
  // after an answer only what matters stays on the sheet
  const tidy = (box, keep) => [...box.children].forEach(x => { x.disabled = true; if (!keep(x)) x.remove(); });
  function bPredict(b) {
    line(b.c, b.q, "q", "curious"); body.append(h(`<p class="mute small" style="margin:0 0 8px">No wrong answer here. Just your gut feeling.</p>`));
    body.append(options(b.o, (o, el, box) => { el.classList.add("ok"); tidy(box, x => x === el); body.querySelector("p.mute")?.remove(); line(b.c, o.r, "", "happy"); setDock("Continue", advance); enterContinues(); intoView(); }));
  }
  function bAsk(b, bi) {
    line(b.c, b.q, "q", "curious"); const list = shuffle(b.o.map((x, k) => ({ x, k }))); let hb = null;
    const box = options(list, (o, el) => {
      if (hb) hb.remove(); const ok = o.k === b.a, mk = `${mid}:${si}:${bi}`; el.classList.add(ok ? "ok" : "bad"); [...box.children].forEach((x, j) => { if (list[j].k === b.a) x.classList.add("ok"); }); tidy(box, x => x.classList.contains("ok") || x.classList.contains("bad"));
      if (ok) delete S.miss[mk];
      else { S.miss[mk] = (S.miss[mk] || 0) + 1;
        if (!queue.slice(qi + 1).includes(bi)) { let at = queue.findIndex((x, j) => j > qi && /plan|write|forge/.test(sc.beats[x].t)); if (at < 0) at = queue.length; at = Math.min(at, qi + 4); queue.splice(at, 0, bi); const shifted = new Set(); retry.forEach(r => shifted.add(r >= at ? r + 1 : r)); retry.clear(); shifted.forEach(r => retry.add(r)); retry.add(at); } }
      save(); line(b.c, ok ? b.ok : (b.fb && b.fb[o.k]) || b.no, ok ? "good" : "oops", ok ? "happy" : "sad"); w.react(b.c, ok); const reply = body.lastElementChild;
      const n = ok ? earn(b, bi) : null; if (n) body.append(h(`<p class="mute small" style="margin:10px 0 0">📝 Margin note collected</p>`), n); if (!ok) body.append(h(`<p class="mute small" style="margin:8px 0 0">This one comes back in a moment.</p>`));
      setDock("Continue", advance); enterContinues(); intoView(reply);
    }); body.append(box);
    if (b.hint) { hb = h(`<button class="hintb">${face(b.hint[0], 30)}<span>Stuck? Ask ${esc(CHARS[b.hint[0]].name)}</span></button>`); hb.onclick = () => { const e = h(`<div class="hint">${face(b.hint[0], 38)}<span><b>${esc(CHARS[b.hint[0]].name)}:</b> ${esc(b.hint[1])}</span></div>`); last = [b.hint[0], b.hint[1], "happy"]; utter(...last); hb.replaceWith(e); hb = null; intoView(e); }; body.append(hb); }
  }
  function sorter(items, labels, onDone, onAnswer) {
    const el = h(`<div></div>`); let i = 0, wrong = 0; const order = shuffle(items);
    function next() {
      el.innerHTML = ""; clearDock(); if (i >= order.length) return onDone(wrong);
      const it = order[i]; el.append(h(`<p class="mute small" style="margin:0 4px 6px">${i + 1} of ${order.length}</p>`), h(`<div class="sortcard">${esc(it.x)}</div>`));
      const two = h(`<div class="two"><button class="btn bin">✓ ${esc(labels[0])}</button><button class="btn bout">✕ ${esc(labels[1])}</button></div>`); el.append(two);
      let picked = false;
      const pick = a => { if (picked) return; picked = true; two.querySelectorAll("button").forEach(x => x.disabled = true); const ok = a === it.a; if (!ok) wrong++; onAnswer(ok);
        el.append(h(`<div class="fb ${ok ? "" : "no"}"><b>${ok ? "✓" : "✕ " + esc(labels[it.a]) + "."}</b> ${esc(it.why || "")}</div>`));
        setDock(i + 1 < order.length ? "Next" : "Continue", () => { i++; next(); }); enterContinues(); intoView(); };
      two.children[0].onclick = () => pick(0); two.children[1].onclick = () => pick(1);
      setKeys(e => { if (e.key === "1" || e.key === "ArrowLeft") pick(0); if (e.key === "2" || e.key === "ArrowRight") pick(1); });
    }
    next(); return el;
  }
  function bSort(b) {
    line(b.c, b.q, "q"); const q = h(`<details class="qbox" open><summary>The exam question</summary><p style="margin:8px 0 0">${esc(m.question)}</p></details>`); body.append(q);
    setDock("I've read it. Sort the cards →", () => { q.open = false; body.querySelector(".say")?.remove(); body.append(sorter(b.items, b.labels, wrong => { line(b.c, (wrong ? "Good. " : "Flawless. ") + "Reading the question this carefully is half the work.", "good", "happy"); w.react(b.c, true); setDock("Continue", advance); enterContinues(); }, ok => w.react(b.c, ok))); body.scrollTop = 0; });
  }
  function bPlan(b) {
    line(b.c, b.q, "q");
    const items = b.pool.map(p => ({ x: p.x, a: p.keep ? 0 : 1, why: p.keep ? "It answers the question." : p.why })), kept = b.pool.filter(p => p.keep).sort((a, c) => a.keep - c.keep);
    const srt = sorter(items, ["Keep", "Cut"], () => {
      body.innerHTML = ""; line(b.c, "Now put your points in an order that makes sense. Tap them one by one.", "q"); const done = h(`<div></div>`), pool = h(`<div></div>`); body.append(done, pool); let k = 1;
      shuffle(kept).forEach(p => { const el = h(`<button class="chainitem"><span>${esc(p.x)}</span></button>`); el.onclick = () => {
        if (p.keep === k) { el.classList.add("placed"); el.innerHTML = `<b>${k}</b><span>${esc(p.x)}</span>`; el.onclick = null; done.append(el); k++; if (k > kept.length) { S.plans[mid] = kept.map(p => p.x); save(); w.react(b.c, true); body.append(h(`<div class="fb"><b>That's your plan.</b> It stays visible while you write.</div>`)); setDock("Write my answer →", advance); enterContinues(); intoView(); } }
        else { el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); w.react(b.c, false); } }; pool.append(el); });
    }, ok => w.react(b.c, ok)); body.append(srt);
  }
  const COMPARE = /\b(whereas|unlike|in contrast|by contrast|on the other hand|compared (to|with)|similar(ly)? to|both (nussbaum|prinz|authors|theories|of them)|while (nussbaum|prinz)|differ(s|ent|ence)?|than (nussbaum|prinz)|the same as)\b/gi;
  const OPINION = /\b(i think|i believe|i feel that|in my (opinion|view)|personally|i (dis)?agree|(more|less|most|very|not) convincing|i prefer|i like|i would argue|obviously|clearly (right|wrong)|(is|are) (right|wrong) (to|that|because)|better theory|weak argument|strong argument)\b/gi;
  function bWrite(b) {
    const planBeat = sc.beats.find(x => x.t === "plan");
    const plan = S.plans[mid] || planBeat.pool.filter(p => p.keep).sort((a, c) => a.keep - c.keep).map(p => p.x);
    line(b.c, "Now write it the way you would on paper: one to two pages, in your own words, no comparing, no opinion. Or tap the microphone and explain it out loud.", "q");
    body.append(h(`<details class="qbox"><summary>The exam question</summary><p style="margin:8px 0 0">${esc(m.question)}</p></details>`));
    body.append(h(`<details class="card" open><summary>Your plan</summary><ol style="margin:8px 0 0;padding-left:20px;font-size:15px">${plan.map(p => `<li>${esc(p)}</li>`).join("")}</ol></details>`));
    const ta = h(`<textarea id="answer-${mid}" aria-label="Your answer" placeholder="Start with the first part of the question…"></textarea>`); ta.value = S.answers[mid] || "";
    const tools = h(`<div class="row" style="margin:8px 0;flex-wrap:nowrap"><span class="mute small" style="flex:1"></span></div>`), mic = h(`<button class="mic" aria-label="Dictate">🎙️</button>`); tools.append(mic);
    const live = h(`<div></div>`), unlock = h(`<div></div>`); body.append(ta, tools, live, unlock);
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    mic.onclick = () => {
      if (!SR) { toast("Use the mic key on your keyboard instead"); ta.focus(); return; }
      if (rec) { stopMic(); mic.classList.remove("on"); return; }
      try { rec = new SR(); rec.lang = "en-US"; rec.continuous = true; rec.interimResults = false;
        rec.onresult = e => { for (let j = e.resultIndex; j < e.results.length; j++) if (e.results[j].isFinal) { const t = e.results[j][0].transcript.trim(); ta.value += (ta.value && !/\s$/.test(ta.value) ? " " : "") + t.charAt(0).toUpperCase() + t.slice(1) + "."; } check(); };
        rec.onend = () => { mic.classList.remove("on"); rec = null; }; rec.onerror = () => { mic.classList.remove("on"); rec = null; toast("Mic not available. Try your keyboard's mic key"); };
        rec.start(); mic.classList.add("on"); toast("Listening… tap again to stop"); } catch (e) { rec = null; toast("Mic not available here"); }
    };
    const btn = setDock("Continue", advance, true); let unlocked = false;
    function check() {
      const t = ta.value; S.answers[mid] = t; save(); const words = (t.match(/\S+/g) || []).length;
      tools.firstElementChild.textContent = `${words} words · aim for 300–600`;
      live.innerHTML = "";
      if (words >= 20) {
        const flags = [], uniq = re => [...new Set((t.match(re) || []).map(x => x.toLowerCase()))], cmp = uniq(COMPARE), op = uniq(OPINION);
        if (cmp.length) flags.push(`<div class="flag">🚫 <b>Comparing?</b> ${cmp.map(x => `<span class="hl">${esc(x)}</span>`).join(" ")} Explain each theory on its own terms.</div>`);
        if (op.length) flags.push(`<div class="flag">🙊 <b>Opinion?</b> ${op.map(x => `<span class="hl">${esc(x)}</span>`).join(" ")} The question doesn't ask what you think.</div>`);
        m.coach.offTopic.forEach(re => { const mm = t.match(re); if (mm) flags.push(`<div class="flag warn">🎯 <b>Off the question?</b> “${esc(mm[0])}” isn't needed here.</div>`); });
        m.coach.needNames.forEach(nm => { if (!new RegExp(nm, "i").test(t)) flags.push(`<div class="flag warn">👤 No mention of <b>${nm[0].toUpperCase() + nm.slice(1)}</b> yet.</div>`); });
        const quoted = (t.match(/["“][^"”]{3,}["”]/g) || []).join("").length; if (quoted / t.length > .3) flags.push(`<div class="flag warn">🗣️ ${Math.round(100 * quoted / t.length)}% of this is quotation. Use more of your own words.</div>`);
        if (words > 700) flags.push(`<div class="flag warn">📄 Over 700 words is more than two handwritten pages. What can go?</div>`);
        if (!flags.length) flags.push(`<div class="flag good">✓ No rule problems spotted so far.</div>`);
        live.innerHTML = flags.join("");
      }
      btn.disabled = words < 80; btn.textContent = words < 80 ? `Write ${80 - words} more words to continue` : "Continue";
      if (words >= 80 && !unlocked) {
        unlocked = true; unlock.innerHTML = "";
        const c = h(`<div class="card"><h3>Check yourself</h3><p class="mute small">Tick what your answer really explains, not just mentions.</p></div>`);
        m.coach.points.forEach(p => c.append(h(`<label class="check"><input type="checkbox" ${p.re.test(t) ? "checked" : ""}><span>${esc(p.label)}</span></label>`)));
        const d = h(`<details class="card"><summary>Compare with a sample answer</summary><p class="mute small" style="margin:8px 0">One possible answer, not the only good one. Don't memorise it. See what you missed, then improve yours in your own words.</p><div class="model">${esc(m.model)}</div></details>`); d.append(listenBtn(m.model));
        unlock.append(c, d);
      } else if (words < 80 && !unlocked) unlock.innerHTML = `<p class="mute small">🔒 A self-check and a sample answer unlock at 80 words.</p>`;
    }
    ta.addEventListener("input", check); check();
  }
  function bForge(b) {
    line(b.c, "Last step. What is still unclear to you? Turn it into a question for Ariane's class. A good one names a page and a concept, and shows your own attempt.", "q");
    const ex = h(`<div class="card"><b>Examples</b></div>`); m.forgeSeeds.forEach(s => ex.append(h(`<div class="saved"><span>✨</span><span>${esc(s)}</span></div>`))); body.append(ex);
    const c = h(`<div class="card"></div>`); body.append(c);
    const btn = setDock("Finish mission", advance, !S.questions.some(q => q.m === mid));
    forgeBuilder(c, mid, () => { btn.disabled = false; toast("Saved to Questions for class"); });
    const skip = h(`<button class="hintb">Skip for now</button>`); skip.onclick = advance; body.append(skip);
  }
  function finish() {
    S.done[key] = true; delete S.pos[key]; save(); setKeys(null); quiet(); body.innerHTML = ""; segs.innerHTML = sc.beats.map(() => `<i class="d"></i>`).join(""); sheet.classList.remove("work"); sheet.classList.add("tall"); w.finale();
    body.append(h(`<h2>${si === 2 ? "Mission complete" : "Scene complete"}</h2>`));
    const mine = ALLNOTES.filter(n => n.m === mid && n.s === si && S.notes[n.id]);
    if (mine.length) { const p = h(`<div class="paper"><h3>For your margins</h3><p class="small" style="margin-bottom:6px">You may bring your annotated printed texts to the exam. Copy these in, then tick them off.</p></div>`); mine.forEach(n => p.append(noteEl(n, true))); body.append(p); }
    const lab = LAB[mid][si] || [];
    if (lab.length) { const c = h(`<div class="card lab"><h3>🔬 Lab notes: the real science</h3><p class="mute small">Bonus knowledge. In the exam you only use the two texts.</p></div>`); lab.forEach(n => c.append(h(`<div style="margin-top:12px"><b>${esc(n.title)}</b><span class="small">${esc(n.text)}</span><div class="c">📚 ${esc(n.cite)}</div></div>`))); body.append(c); }
    const cites = [...new Set([...READINGS, ...sc.beats.filter(b => b.cite).map(b => b.cite), ...lab.map(n => n.cite)])]; body.append(h(`<div class="refs"><b>Sources for this scene</b><ol>${cites.map(c => `<li>${esc(c)}</li>`).join("")}</ol>The figures are not portraits. Their lines paraphrase the readings; words in quotation marks are quoted from them.</div>`));
    const nx = si < 2 ? [mid, si + 1] : null; setDock(nx ? `Next: ${esc(STORY[nx[0]][nx[1]].title)} →` : "Back to start", () => go(nx ? sid(...nx) : "")); openSheet(true); body.scrollTop = 0;
  }
}

// ------------------------------------------------------------ question forge
function forgeBuilder(container, mission, onSave) {
  const st = { a: "Nussbaum", type: FORGE_TYPES[0].id, p: "", c: "", x: "" }; const wrap = h(`<div></div>`); container.append(wrap);
  function draw() {
    wrap.innerHTML = ""; const ft = FORGE_TYPES.find(f => f.id === st.type);
    const seg = h(`<div class="seg"></div>`); FORGE_TYPES.forEach(f => { const b = h(`<button class="${f.id === st.type ? "on" : ""}">${esc(f.label)}<small>${esc(f.hint)}</small></button>`); b.onclick = () => { st.type = f.id; draw(); }; seg.append(b); });
    const au = h(`<div class="seg" style="margin-top:10px"></div>`); ["Nussbaum", "Prinz"].forEach(a => { const b = h(`<button class="${a === st.a ? "on" : ""}">${a}</button>`); b.onclick = () => { st.a = a; st.c = ""; draw(); }; au.append(b); });
    const f1 = h(`<div class="field"><label for="fg-page">Page</label><input id="fg-page" placeholder="e.g. p. 191" value="${esc(st.p)}"></div>`);
    const f2 = h(`<div class="field"><label for="fg-concept">Concept</label><select id="fg-concept"><option value="">choose…</option>${CONCEPTS[st.a].map(c => `<option ${c === st.c ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></div>`);
    const xl = { clarify: "Your guess at what it means", example: "Your example (say, stage fright before a talk)", step: "…to which conclusion?", stuck: "…what it doesn't fit with" }[st.type];
    const f3 = h(`<div class="field"><label for="fg-own">${xl}</label><input id="fg-own" value="${esc(st.x)}" placeholder="in your own words"></div>`);
    const prev = h(`<div class="preview"></div>`), qual = h(`<div style="margin-top:8px"></div>`), sv = h(`<button class="btn wide" style="margin-top:10px">Save question</button>`);
    const upd = () => { st.p = f1.querySelector("input").value.trim(); st.c = f2.querySelector("select").value; st.x = f3.querySelector("input").value.trim(); prev.textContent = ft.tpl(st.a, st.p, st.c, st.x);
      const checks = [["Points to a page", /\d/.test(st.p)], ["Names a concept", !!st.c], ["Shows your own thinking", st.x.split(/\s+/).filter(Boolean).length >= 3]];
      qual.innerHTML = checks.map(([l, ok]) => `<div class="small" style="color:${ok ? "var(--ok)" : "var(--mute)"}">${ok ? "✓" : "○"} ${l}</div>`).join(""); sv.disabled = checks.filter(c => c[1]).length < 2; };
    [f1, f3].forEach(f => f.querySelector("input").addEventListener("input", upd)); f2.querySelector("select").onchange = upd;
    sv.onclick = () => { S.questions.push({ t: prev.textContent, m: mission || null, ts: Date.now() }); save(); st.x = ""; draw(); onSave(); };
    wrap.append(seg, au, f1, f2, f3, h(`<p class="small" style="margin:12px 0 6px;font-weight:700">Your question</p>`), prev, qual, sv); upd();
  }
  draw();
}

// ------------------------------------------------------------ kit pages
function Notes() {
  topbar("Margin notes", `${noteCount()} of ${ALLNOTES.length} collected`);
  $app.append(h(`<p class="mute small" style="margin-top:14px">In the exam you may use your printed texts with highlights and keywords in the margins, and nothing else. These notes are your keywords. Copy each one next to its page, then tick it off. Use one colour per author.</p>`));
  MISSIONS.forEach((m, i) => {
    const p = h(`<div class="paper"><h3>Question ${i + 1}: ${esc(TITLES[m.id])}</h3></div>`), mine = ALLNOTES.filter(n => n.m === m.id), got = mine.filter(n => S.notes[n.id]);
    got.forEach(n => p.append(noteEl(n, true)));
    if (got.length < mine.length) p.append(h(`<p class="small" style="margin:8px 0 0;opacity:.7">${mine.length - got.length} more to collect in this mission.</p>`));
    $app.append(p);
  });
}
function Words() {
  topbar("Word bank", "Hard words in plain English", false); const c = h(`<div class="card" style="margin-top:14px"></div>`);
  WORDS.forEach(([w, d]) => c.append(h(`<div class="word"><b>${esc(w)}</b><div class="small">${esc(d)}</div></div>`))); $app.append(c);
}
function Rules() {
  topbar("Exam rules", "What Ariane expects", false); const c = h(`<div class="card" style="margin-top:14px"></div>`);
  RULES.forEach(r => c.append(h(`<div class="row" style="align-items:flex-start;flex-wrap:nowrap;margin:10px 0"><div style="font-size:22px">${r.icon}</div><div><b>${esc(r.title)}</b><div class="mute small">${esc(r.text)}</div></div></div>`))); $app.append(c);
}
function Questions() {
  topbar("Questions for class", `${S.questions.length} saved`);
  const box = h(`<div class="card" style="margin-top:14px"></div>`);
  if (!S.questions.length) box.append(h(`<p class="mute">Nothing saved yet. Build one below, or at the end of a mission.</p>`));
  S.questions.forEach((q, i) => { const r = h(`<div class="saved"><span>💬</span><span>${esc(q.t)}</span><button class="x" aria-label="Delete">×</button></div>`); r.querySelector(".x").onclick = () => { S.questions.splice(i, 1); save(); render(); }; box.append(r); });
  if (S.questions.length) { const cp = h(`<button class="btn small" style="margin-top:8px">Copy all</button>`); cp.onclick = () => { const t = S.questions.map(q => "• " + q.t).join("\n"); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast("Copied"), () => toast("Couldn't copy here")); }; box.append(cp); }
  $app.append(box, h(`<h2>Build a new one</h2>`)); const c = h(`<div class="card"></div>`); $app.append(c); forgeBuilder(c, null, render);
}
function Review() {
  topbar("Second chances", "Questions you missed");
  const ids = Object.keys(S.miss); let i = 0; const body = h(`<div style="margin-top:14px"></div>`); $app.append(body);
  function show() {
    body.innerHTML = ""; keyHandler = null;
    if (i >= ids.length) { const left = Object.keys(S.miss).length; body.append(h(`<div class="card" style="text-align:center"><div style="font-size:40px">${ids.length ? "💪" : "✨"}</div><h3>${ids.length ? "Round done" : "Nothing to retry"}</h3><p class="mute small">${left ? left + " still open. Come back tomorrow: spacing helps memory." : "Questions you miss in a scene land here."}</p></div>`)); const b = h(`<button class="btn wide">Back</button>`); b.onclick = leave; body.append(b); return; }
    const [mid, si, bi] = ids[i].split(":"), b = STORY[mid][+si].beats[+bi], C = CHARS[b.c];
    body.append(h(`<p class="mute small">${i + 1} of ${ids.length} · ${esc(STORY[mid][+si].title)}</p>`), h(`<div class="bubble q" style="--tail:10%"><div class="who">${portrait(b.c, 30)}<span>${esc(C.name)}</span></div><div class="tx">${esc(b.q)}</div></div>`));
    const list = shuffle(b.o.map((x, k) => ({ x, k }))), box = h(`<div class="opts"></div>`);
    list.forEach((o, k) => { const el = h(`<button class="opt"><kbd>${k + 1}</kbd><span>${esc(o.x)}</span></button>`); el.onclick = () => { box.querySelectorAll(".opt").forEach(x => x.disabled = true); const ok = o.k === b.a; el.classList.add(ok ? "ok" : "bad"); if (!ok) [...box.children].forEach((x, j) => { if (list[j].k === b.a) x.classList.add("ok"); }); if (ok) { delete S.miss[ids[i]]; if (b.note) S.notes[ids[i]] = true; } save();
      body.append(h(`<div class="fb ${ok ? "" : "no"}">${esc(ok ? b.ok : (b.fb && b.fb[o.k]) || b.no)}</div>`)); const nb = h(`<button class="btn wide" style="margin-top:12px">Next</button>`); nb.onclick = () => { i++; show(); }; body.append(nb); nb.scrollIntoView({ behavior: "smooth", block: "nearest" }); }; box.append(el); });
    body.append(box);
  }
  show();
}
function Speed() {
  topbar("Speed round", "Who said it?");
  const who = { N: "Nussbaum", P: "Prinz", X: "a trap" }, deck = shuffle(WARMUP); let i = 0, score = 0, locked = false, card; const start = Date.now();
  $app.append(h(`<p class="mute small" style="margin-top:14px">Tap, or swipe: ← Nussbaum, → Prinz, ↑ trap. A trap is a sentence that would break an exam rule.</p>`));
  const stage = h(`<div class="swipe"></div>`), btns = h(`<div class="three"><button class="btn bN" data-a="N">← Nussbaum<small>judgment</small></button><button class="btn bX" data-a="X">↑ Trap<small>breaks a rule</small></button><button class="btn bP" data-a="P">Prinz →<small>body</small></button></div>`), fb = h(`<div></div>`);
  $app.append(stage, btns, fb);
  function show() { stage.innerHTML = ""; if (i >= deck.length) return end(); card = h(`<div class="scard"><span class="hintn">${i + 1} / ${deck.length}</span>${esc(deck[i].s)}</div>`); stage.append(card);
    let sx, sy, dx = 0, dy = 0, on = false;
    card.addEventListener("pointerdown", e => { on = true; sx = e.clientX; sy = e.clientY; card.style.transition = "none"; try { card.setPointerCapture(e.pointerId); } catch (_) {} });
    card.addEventListener("pointermove", e => { if (!on) return; dx = e.clientX - sx; dy = e.clientY - sy; card.style.transform = `translate(${dx}px,${Math.min(dy, 0)}px) rotate(${dx / 20}deg)`; });
    card.addEventListener("pointerup", () => { on = false; card.style.transition = ""; if (dx < -80) answer("N"); else if (dx > 80) answer("P"); else if (dy < -80) answer("X"); else card.style.transform = ""; dx = dy = 0; }); }
  function answer(a) { if (locked || i >= deck.length) return; locked = true; const it = deck[i], ok = a === it.a; if (ok) score++;
    card.style.transform = { N: "translateX(-120%) rotate(-12deg)", P: "translateX(120%) rotate(12deg)", X: "translateY(-120%)" }[a]; card.style.opacity = 0;
    fb.innerHTML = ""; fb.append(h(`<div class="fb ${ok ? "" : "no"}"><b>${ok ? "✓" : "✕ It's " + who[it.a] + "."}</b> ${esc(it.why)}</div>`)); setTimeout(() => { i++; locked = false; show(); }, ok ? 1000 : 2600); }
  btns.querySelectorAll("button").forEach(b => b.onclick = () => answer(b.dataset.a));
  keyHandler = e => { if (e.key === "ArrowLeft") answer("N"); if (e.key === "ArrowRight") answer("P"); if (e.key === "ArrowUp") answer("X"); };
  function end() { btns.remove(); fb.innerHTML = ""; if (S.warmBest == null || score > S.warmBest) S.warmBest = score; save(); stage.style.height = "auto";
    stage.append(h(`<div class="card" style="text-align:center"><div class="big">${score}/${deck.length}</div><p class="mute small">in ${Math.round((Date.now() - start) / 1000)} seconds · best ${S.warmBest}/${deck.length}</p></div>`)); const a = h(`<button class="btn wide">Play again</button>`); a.onclick = render; stage.append(a); }
  show();
}

route = location.hash.slice(1); render();

