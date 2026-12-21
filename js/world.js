// The walkable world: builds a place, moves people through it, runs the camera and reads the controls.
// It knows nothing about questions; ui.js tells it who speaks and where the conversation goes next.
import * as T from "../lib/three.js";
import { Actor, Wind, damp, dampAngle } from "./actor.js";
import { Kit, preload, canvasTex } from "./kit.js";
import { PLACES } from "./places.js";

const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), clamp = T.MathUtils.clamp, smooth = u => u * u * u * (u * (u * 6 - 15) + 10);
const TEX = { lecture: ["plaster", "panel", "oak"], plane: ["carpet", "fabric"], hospital: ["plaster", "tile", "fabric", "oak"], stoa: ["stone", "marble", "plaster", "grass", "panel"], office: ["plaster", "oak", "panel", "fabric", "rug"], tent: ["sand", "fabric", "panel", "rug", "stone"], study: ["plaster", "panel", "dark", "fabric", "marble", "brick", "rug"], lab: ["plaster"], gallery: ["plaster", "oak"] };
const R = .27; // how close people get to walls and furniture

// ---- finding a way around the furniture: A* on a grid, then straightened
class Nav {
  constructor(p, kit) {
    this.room = p.room; this.blocks = kit.blocks; this.rounds = kit.rounds; this.s = .2;
    const [x0, z0, x1, z1] = p.room; this.w = Math.ceil((x1 - x0) / this.s) + 1; this.h = Math.ceil((z1 - z0) / this.s) + 1; this.g = new Uint8Array(this.w * this.h);
    for (let j = 0; j < this.h; j++) for (let i = 0; i < this.w; i++) this.g[j * this.w + i] = this.free(x0 + i * this.s, z0 + j * this.s) ? 1 : 0;
  }
  free(x, z, r = R) {
    const [x0, z0, x1, z1] = this.room; if (x < x0 || z < z0 || x > x1 || z > z1) return false;
    for (const b of this.blocks) { const dx = Math.max(b[0] - x, 0, x - b[2]), dz = Math.max(b[1] - z, 0, z - b[3]); if (dx * dx + dz * dz < r * r) return false; }
    for (const c of this.rounds) if (Math.hypot(x - c[0], z - c[1]) < c[2] + r * .8) return false;
    return true;
  }
  clear(a, b) { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(d / .08); for (let i = 1; i < n; i++) if (!this.free(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, R * .92)) return false; return true; }
  cell(x, z) { // nearest free grid point
    const i0 = clamp(Math.round((x - this.room[0]) / this.s), 0, this.w - 1), j0 = clamp(Math.round((z - this.room[1]) / this.s), 0, this.h - 1); let best = -1, bd = 1e9;
    for (let r = 0; r < 24; r++) { for (let j = Math.max(0, j0 - r); j <= Math.min(this.h - 1, j0 + r); j++) for (let i = Math.max(0, i0 - r); i <= Math.min(this.w - 1, i0 + r); i++) if (this.g[j * this.w + i]) { const d = (i - i0) ** 2 + (j - j0) ** 2; if (d < bd) { bd = d; best = j * this.w + i; } } if (best >= 0 && r * r >= bd) break; }
    return best;
  }
  xy(c) { return [this.room[0] + (c % this.w) * this.s, this.room[1] + (c / this.w | 0) * this.s]; }
  path(from, to) {
    if (!this.free(...to)) to = this.xy(this.cell(...to)); if (this.clear(from, to)) return [to];
    const a = this.cell(...from), b = this.cell(...to), G = new Map([[a, 0]]), came = new Map(), open = [[0, a]], bx = b % this.w, by = b / this.w | 0; let ok = false;
    while (open.length) {
      let k = 0; for (let i = 1; i < open.length; i++) if (open[i][0] < open[k][0]) k = i; const c = open[k][1]; open[k] = open[open.length - 1]; open.pop(); if (c === b) { ok = true; break; }
      const cx = c % this.w, cy = c / this.w | 0;
      for (let dy = -1; dy < 2; dy++) for (let dx = -1; dx < 2; dx++) { if (!dx && !dy) continue; const x = cx + dx, y = cy + dy, n = y * this.w + x; if (x < 0 || y < 0 || x >= this.w || y >= this.h || !this.g[n] || !this.g[cy * this.w + x] || !this.g[y * this.w + cx]) continue; const g = G.get(c) + Math.hypot(dx, dy); if (g < (G.get(n) ?? 1e9)) { G.set(n, g); came.set(n, c); open.push([g + Math.hypot(x - bx, y - by), n]); } }
    }
    if (!ok) return [to];
    const P = [to]; for (let c = b; c !== a; c = came.get(c)) P.unshift(this.xy(c)); const out = []; let at = from;
    for (let i = 0; i < P.length;) { let j = P.length - 1; while (j > i && !this.clear(at, P[j])) j--; out.push(P[j]); at = P[j]; i = j + 1; }
    return out;
  }
}

export class World {
  constructor(canvas, { phone, reduced, post = !phone } = {}) {
    this.canvas = canvas; this.phone = phone; this.reduced = reduced; this.wantPost = post;
    const r = this.r = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    r.toneMapping = T.ACESFilmicToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap;
    this.scene = new T.Scene(); this.cam = new T.PerspectiveCamera(50, 1, .06, 160); this.ratio = Math.min(devicePixelRatio || 1, phone ? 1.75 : 2);
    this.t = 0; this.inset = { l: 0, t: 0, r: 0, b: 0 }; this.free = { l: 0, t: 0, r: 0, b: 0 }; this.mode = "walk"; this.cast = {}; this.extras = []; this.stick = { x: 0, y: 0 }; this.keys = new Set(); this.queue = [];
    this.orbit = { yaw: 0, pitch: .2, dist: 2.7, drag: 0 }; this.shot = { from: null, u: 1, dur: 1 }; this.cp = V(); this.ct = V(); this.fov = 50; this.running = false; this.load = 0; this.slow = 0;
    this.ring = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, o: { value: 0 } }, vertexShader: "varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: "uniform float t,o; varying vec2 v; void main(){ float d=length(v), p=fract(t*.55); float a=smoothstep(.06,.0,abs(d-.62))+smoothstep(.12,.0,abs(d-.62*p-.1))*(1.-p)*.8+smoothstep(.62,.0,d)*.16; gl_FragColor=vec4(1.,.8,.32,a*o*smoothstep(1.,.8,d));\n#include <colorspace_fragment>\n}" }));
    this.ring.rotation.x = -Math.PI / 2; this.ring.renderOrder = 3; this.scene.add(this.ring); this.dot = this.ring.clone(); this.dot.material = this.ring.material.clone(); this.dot.scale.setScalar(.55); this.scene.add(this.dot);
    this.key = new T.PointLight(0xfff0de, 0, 4.2, 1.6); this.scene.add(this.key);
    this.resize(); addEventListener("resize", () => this.resize()); this.controls();
    canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); this.onLost?.(); });
    document.addEventListener("visibilitychange", () => this.last = 0);
  }
  resize() {
    const w = innerWidth, h = innerHeight; this.W = w; this.H = h; this.r.setPixelRatio(this.ratio); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.composer?.setPixelRatio(this.ratio); this.composer?.setSize(w, h);
  }
  async post() {
    if (!this.wantPost || this.composer) return;
    const P = await import("../lib/post.js"), c = new P.EffectComposer(this.r, new T.WebGLRenderTarget(this.W, this.H, { type: T.HalfFloatType, samples: 0 })); c.setPixelRatio(this.ratio); c.setSize(this.W, this.H);
    const ao = new P.N8AOPass(this.scene, this.cam, this.W, this.H); ao.configuration.aoRadius = .55; ao.configuration.distanceFalloff = .6; ao.configuration.intensity = 2.1; ao.configuration.halfRes = true; ao.configuration.gammaCorrection = false; ao.setQualityMode("Medium");
    c.addPass(ao); c.addPass(new P.UnrealBloomPass(new T.Vector2(this.W / 2, this.H / 2), .16, .7, 1)); c.addPass(new P.OutputPass()); c.addPass(new P.SMAAPass()); this.composer = c;
  }

  // ---- opening a place
  async open(name, castIds, avatar, beat = 0, progress = () => {}) {
    this.close(); const token = this.token = {}; this.name = name; let done = 0; const opt = { phone: this.phone };
    const steps = castIds.length + 5, tick = p => p.then(v => { progress(++done / steps); return v; });
    const people = Promise.all([avatar, ...castIds].map(id => tick(id === "adversary" ? Promise.resolve(new Wind()) : Actor.load(id, opt))));
    const env = fetch(`env/${name}.bin`).then(x => { if (!x.ok) throw new Error("light " + x.status); return x.arrayBuffer(); }); const [, actors, , light] = await Promise.all([tick(preload(TEX[name])), people, tick(this.post()), tick(env)]); if (token !== this.token) return false;
    const k = this.kit = new Kit(opt), p = this.place = PLACES[name](k); k.finish(); this.scene.add(k.group); this.nav = new Nav(p, k);
    this.hemi = new T.HemisphereLight(p.hemi[0], p.hemi[1], p.hemi[2]); this.scene.add(this.hemi); this.scene.background = new T.Color(p.back ?? 0x889099); this.scene.fog = p.fog ? new T.Fog(...p.fog) : null; this.r.toneMappingExposure = p.exposure;
    // the light of the finished room, captured beforehand (env/*.bin: 128x64 half floats), falls on the people in it
    const pm = new T.PMREMGenerator(this.r), sky = new T.DataTexture(new Uint16Array(light), 128, 64, T.RGBAFormat, T.HalfFloatType, T.EquirectangularReflectionMapping, T.RepeatWrapping, T.ClampToEdgeWrapping, T.LinearFilter, T.LinearFilter); sky.needsUpdate = true; this.env = pm.fromEquirectangular(sky); pm.dispose(); sky.dispose();
    this.scene.environment = this.env.texture; this.scene.environmentIntensity = p.env;
    this.me = actors[0]; this.scene.add(this.me.root); castIds.forEach((id, i) => { this.cast[id] = actors[i + 1]; this.scene.add(actors[i + 1].root); if (actors[i + 1].uni) actors[i + 1].uni.px.value = this.r.getPixelRatio() * this.H / 390; });
    this.stop = this.stopOf(beat); const st = p.stops[this.stop], sp = this.stop ? p.stops[this.stop - 1].you : p.spawn; this.me.place(sp[0], sp[1], sp[2] ?? Math.atan2(st.you[0] - sp[0], st.you[1] - sp[1]));
    this.me.collide = (pos, d) => { const near = (x, z) => Object.values(this.cast).every(a => { const n = Math.hypot(a.position.x - x, a.position.z - z); return n > .5 || n > Math.hypot(a.position.x - pos.x, a.position.z - pos.z); }); const ok = (x, z) => this.nav.free(x, z) && near(x, z); if (ok(pos.x + d.x, pos.z + d.z)) pos.add(d); else if (ok(pos.x + d.x, pos.z)) pos.x += d.x; else if (ok(pos.x, pos.z + d.z)) pos.z += d.z; };
    for (const id in st.spots) { const [x, z] = st.spots[id], a = this.cast[id]; a?.place(x, z, Math.atan2(st.you[0] - x, st.you[1] - z)); if (a) a.lookAt = this.me; }
    this.orbit.yaw = this.me.yaw; this.orbit.pitch = .16; this.mode = "walk"; this.speaker = null; this.goal = null; this.ambient(token, avatar); if (p.hologram) this.hologram(token, p.hologram);
    // opening shot: glide in from across the room
    this.shot = { from: null, u: 1, dur: 1 }; this.camera(0, true);
    if (!this.reduced) { const c = p.cam, a = V(clamp(this.me.position.x + (this.me.position.x > (p.room[0] + p.room[2]) / 2 ? -3.4 : 3.4), c[0], c[2]), Math.min(c[4] - .3, 2.7), clamp(this.me.position.z - 1.5, c[1], c[3])); this.shot = { from: { p: a, t: V(st.you[0], 1.2, st.you[1]).lerp(this.me.position.clone().setY(1.3), .25), f: this.fov * 1.12 }, u: 0, dur: 2.8 }; }
    // build the shaders in the background while the title picture is up, for the target they will draw to
    this.r.setRenderTarget(this.composer ? this.composer.readBuffer : null); const ready = this.r.compileAsync(this.scene, this.cam); this.r.setRenderTarget(null); await ready; if (token !== this.token) return false; progress(++done / steps);
    this.update(0); this.draw(); await new Promise(f => setTimeout(f, 60)); if (token !== this.token) return false; progress(1); return true;
  }
  close() {
    this.token = null; for (const a of [this.me, ...Object.values(this.cast), ...this.extras.map(e => e.a)]) a?.dispose(); this.me = null; this.cast = {}; this.extras = []; this.kit?.dispose(); this.kit = null; this.hemi?.removeFromParent(); this.env?.dispose(); this.env = null; this.scene.environment = null; this.goal = null; this.speaker = null; this.queue = [];
  }
  // people who are just there
  async ambient(token, avatar) {
    const list = [...(this.place.extra || [])]; (this.place.seats || []).forEach(([x, z], i) => list.push({ id: ["s2", "s1", "s4"].filter(s => s !== avatar)[i], at: [x, z, Math.PI], pose: "sit" }));
    for (const e of list) { const id = e.id === avatar ? "s2" : e.id, a = await Actor.load(id, { phone: true }).catch(() => null); if (!a) continue; if (token !== this.token) return a.dispose(); if (e.at) a.place(...e.at); else a.place(...e.path[0]); a.pose = e.pose || "idle"; this.scene.add(a.root); this.extras.push({ ...e, a, i: 0 }); }
  }
  async hologram(token, at) {
    const a = await Actor.load("s2", { phone: true }).catch(() => null); if (!a) return; if (token !== this.token) return a.dispose();
    const u = { t: { value: 0 } }; a.place(at[0], at[2], 0); a.root.position.y = at[1];
    a.model.traverse(o => { if (!o.isMesh) return; const m = new T.MeshBasicMaterial({ transparent: true }); m.onBeforeCompile = s => { s.uniforms.t = u.t;
      s.vertexShader = "varying vec3 hN,hP,hW;\n" + s.vertexShader.replace("#include <fog_vertex>", "#include <fog_vertex>\n hN=transformedNormal; hP=mvPosition.xyz; hW=(modelMatrix*vec4(transformed,1.)).xyz;");
      s.fragmentShader = "uniform float t; varying vec3 hN,hP,hW;\n" + s.fragmentShader.replace("#include <opaque_fragment>", `float f=pow(1.-abs(dot(normalize(hN),normalize(hP))),1.7); float sc=.75+.25*sin(hW.y*230.-t*5.); vec2 q=vec2(hW.x-${at[0].toFixed(2)},hW.y-${at[1].toFixed(2)}); float beat=pow(max(0.,sin(t*7.5)),6.)*.6+.6; vec3 c=mix(vec3(.02,.30,.36),vec3(.35,.95,.92),f)*sc; c+=vec3(1.,.28,.3)*exp(-dot(q-vec2(.04,1.33),q-vec2(.04,1.33))*95.)*beat; c+=vec3(1.,.6,.15)*exp(-dot(q-vec2(0.,1.1),q-vec2(0.,1.1))*80.)*(.45+.25*sin(t*1.7)); c+=vec3(.6,.5,1.)*exp(-dot(q-vec2(0.,1.68),q-vec2(0.,1.68))*70.)*(.35+.3*sin(t*2.3)); diffuseColor=vec4(c,.42+.5*f); outgoingLight=c;
#include <opaque_fragment>`); }; o.material.dispose(); o.material = m; o.castShadow = false; });
    this.scene.add(a.root); this.extras.push({ a, i: 0, spin: true, holo: u });
  }

  // ---- the flow: which stop, walking over, talking
  stopOf(beat) { let s = 0; this.place.stops.forEach((x, i) => { if (beat >= x.from) s = i; }); return s; }
  // lead the conversation to a stop. Resolves when the student has arrived.
  goTo(i) {
    const st = this.place.stops[i], fresh = i === this.stop; this.stop = i; this.mode = "walk"; this.quiet(); let n = 0; this.drag = false; this.stick = { x: 0, y: 0 };
    if (!fresh) this.cut(1.1);
    for (const id in st.spots) { const a = this.cast[id], [x, z] = st.spots[id]; if (!a) continue; const d = Math.hypot(a.position.x - x, a.position.z - z), look = V(st.you[0], 0, st.you[1]); a.mood = "idle"; a.pose = "idle";
      if (d > .3) { a.lookAt = null; this.later(.25 + .45 * n++, () => a.walkTo(this.nav.path([a.position.x, a.position.z], [x, z]), { speed: 1.36 + i % 2 * .05, face: look }).then(ok => { if (ok && a === this.cast[id]) a.lookAt = this.me; })); } else a.lookAt = this.me; }
    const lead = Object.keys(st.spots)[0]; this.goal = { you: st.you, lead, spots: st.spots };
    if (fresh) this.later(1.5, () => { if (this.goal && this.mode === "walk") { this.cast[lead]?.wave(); if (this.cast[lead]) this.cast[lead].mood = "happy"; } });
    return new Promise(res => this.goal.res = res);
  }
  later(s, fn) { this.queue.push({ at: this.t + s, fn }); }
  auto() { if (this.goal) this.me.walkTo(this.nav.path([this.me.position.x, this.me.position.z], this.goal.you), { speed: 1.65 }); }
  arrive() {
    const g = this.goal; this.goal = null; this.mode = "talk"; this.speaker = g.lead; this.stick = { x: 0, y: 0 }; this.keys.clear(); this.me.drive = null; const s = g.spots[g.lead], look = V(s[0], 0, s[1]);
    if (Math.hypot(this.me.position.x - g.you[0], this.me.position.z - g.you[1]) > .12) this.me.walkTo(this.nav.path([this.me.position.x, this.me.position.z], g.you), { speed: 1.2, face: look }); else this.me.face(look);
    this.me.pose = "listen"; for (const id in this.cast) if (!this.cast[id].path) this.cast[id].face(V(g.you[0], 0, g.you[1])); this.side = this.pickSide(g.lead); this.cut(1.5); g.res();
  }
  cut(dur) { this.shot = this.reduced ? { from: null, u: 1, dur: 1 } : { from: { p: this.cp.clone(), t: this.ct.clone(), f: this.fov }, u: 0, dur }; }
  // stand on the side where nobody blocks the view
  pickSide(id) {
    const S = this.spotOf(id), Y = this.place.stops[this.stop].you, base = Math.atan2(Y[0] - S[0], Y[1] - S[1]); let best = 0, bs = -1e9;
    for (const a of [.24, -.24, .5, -.5, .8, -.8]) { const d = 1.6, c = [S[0] + Math.sin(base + a) * d, S[1] + Math.cos(base + a) * d]; let s = -Math.abs(a); const cb = this.place.cam; if (c[0] < cb[0] + .1 || c[0] > cb[2] - .1 || c[1] < cb[1] + .1 || c[1] > cb[3] - .1) s -= 3; for (const o in this.cast) { if (o === id) continue; const q = this.spotOf(o), u = clamp(((q[0] - c[0]) * (S[0] - c[0]) + (q[1] - c[1]) * (S[1] - c[1])) / (d * d), 0, 1), n = Math.hypot(c[0] + (S[0] - c[0]) * u - q[0], c[1] + (S[1] - c[1]) * u - q[1]); if (n < .6) s -= (.6 - n) * 8; } if (s > bs) { bs = s; best = a; } }
    return best;
  }
  spotOf(id) { return this.place.stops[this.stop].spots[id] || [this.cast[id].position.x, this.cast[id].position.z]; }
  // id speaks: lips, gestures, everyone turns to them, the camera finds them
  say(id, text, mood = "talk", rate) {
    const a = this.cast[id]; if (!a) return 0; for (const o in this.cast) if (o !== id) { const b = this.cast[o]; b.hush(); b.pose = "listen"; b.lookAt = a; if (b.mood !== "idle") b.mood = "idle"; }
    if (this.speaker !== id) { this.speaker = id; this.side = this.pickSide(id); this.cut(1.35); this.me.face(a.position); } this.me.lookAt = a; a.mood = mood; if (!a.path) a.face(this.me.position); return a.speak(text, rate);
  }
  react(id, ok) { const a = this.cast[id]; if (!a) return; a.mood = ok ? "happy" : "sad"; ok ? a.nod(2) : a.shake(2); if (ok) this.me.nod(1); for (const o in this.cast) if (o !== id && ok) this.later(.35, () => this.cast[o]?.nod(1)); }
  quiet() { for (const o in this.cast) this.cast[o].hush(); }
  finale() { this.quiet(); for (const o in this.cast) { this.cast[o].mood = "happy"; this.cast[o].lookAt = this.me; } this.cast[this.speaker]?.wave(); this.mode = "wide"; this.cut(1.8); }

  // ---- controls: thumb stick, tap to walk, drag to look, keys
  controls() {
    const c = this.canvas, P = new Map(); c.style.touchAction = "none"; const walking = () => this.mode === "walk" && this.me;
    c.addEventListener("pointerdown", e => { if (!walking()) return; try { c.setPointerCapture(e.pointerId); } catch (_) {} const touch = e.pointerType !== "mouse", stick = touch && e.clientY > this.H * .5 && e.clientX < this.W * .62 && ![...P.values()].some(p => p.stick); P.set(e.pointerId, { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, t: performance.now(), stick, moved: false }); });
    c.addEventListener("pointermove", e => {
      const p = P.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; if (!p.moved && Math.hypot(dx, dy) < 9) return; if (!walking()) { P.delete(e.pointerId); this.onStick?.(null); return; } p.moved = true;
      if (p.stick) { const l = Math.hypot(dx, dy), m = 52, s = Math.min(1, l / m); if (l > m * 1.5) { p.x += dx / l * (l - m * 1.5); p.y += dy / l * (l - m * 1.5); } this.stick = { x: dx / l * s, y: dy / l * s }; if (this.me.path) this.me.path.done(false); this.onStick?.({ x: p.x, y: p.y, dx: dx / l * s * m, dy: dy / l * s * m }); }
      else { this.orbit.yaw -= (e.clientX - p.lx) * .0062; this.orbit.pitch = clamp(this.orbit.pitch + (e.clientY - p.ly) * .0042, -.18, .75); this.orbit.drag = 1.6; } p.lx = e.clientX; p.ly = e.clientY;
    });
    const up = e => { const p = P.get(e.pointerId); if (!p) return; P.delete(e.pointerId); if (p.stick) { this.stick = { x: 0, y: 0 }; this.onStick?.(null); } if (!p.moved && performance.now() - p.t < 500 && walking() && e.type === "pointerup") this.tap(e.clientX, e.clientY); };
    c.addEventListener("pointerup", up); c.addEventListener("pointercancel", up);
    const K = { w: "u", arrowup: "u", s: "d", arrowdown: "d", a: "l", arrowleft: "l", d: "r", arrowright: "r" };
    addEventListener("keydown", e => { if (/TEXTAREA|INPUT|SELECT/.test(e.target.tagName) || e.ctrlKey || e.metaKey) return; const k = K[e.key.toLowerCase()]; if (k && walking()) { this.keys.add(k); e.preventDefault(); if (this.me.path) this.me.path.done(false); } });
    addEventListener("keyup", e => { const k = K[e.key.toLowerCase()]; if (k) this.keys.delete(k); }); addEventListener("blur", () => this.keys.clear());
  }
  tap(px, py) {
    const ray = new T.Raycaster(); ray.setFromCamera(new T.Vector2(px / this.W * 2 - 1, 1 - py / this.H * 2), this.cam); const o = ray.ray.origin, d = ray.ray.direction;
    // someone was tapped?
    if (this.goal) for (const id in this.cast) { const a = this.cast[id], c = a.position.clone().setY(1), s = new T.Vector3(); ray.ray.closestPointToPoint(c, s); if (Math.hypot(s.x - c.x, s.z - c.z) < .38 && s.y > 0 && s.y < 2) return this.auto(); }
    if (d.y > -.02) return; const u = Math.min(-o.y / d.y, 14), x = o.x + d.x * u, z = o.z + d.z * u, path = this.nav.path([this.me.position.x, this.me.position.z], [x, z]), e = path[path.length - 1];
    this.dot.position.set(e[0], .03, e[1]); this.dotO = 1; this.me.walkTo(path, { speed: 1.6 });
  }

  // ---- every frame
  update(dt) {
    if (!this.me) return; this.t += dt; const t = this.t, me = this.me; for (const q of this.queue.filter(q => q.at <= t)) { this.queue.splice(this.queue.indexOf(q), 1); q.fn(); }
    if (this.mode === "walk") {
      let x = this.stick.x, y = this.stick.y; const K = this.keys; if (K.size) { x = K.has("r") - K.has("l"); y = K.has("d") - K.has("u"); const l = Math.hypot(x, y) || 1; x /= l; y /= l; }
      const m = Math.hypot(x, y); me.drive = m > .12 && !me.path ? { speed: .5 + 1.2 * m, yaw: this.orbit.yaw + Math.atan2(-x, -y) } : { speed: 0, yaw: 0 }; me.pose = "idle";
      const g = this.goal; if (g) { const you = Math.hypot(me.position.x - g.you[0], me.position.z - g.you[1]), L = this.cast[g.lead]; me.lookAt = L; const ls = g.spots[g.lead], ld = Math.hypot(me.position.x - ls[0], me.position.z - ls[1]); const there = Math.hypot(L.position.x - ls[0], L.position.z - ls[1]) < .5; if (there && (you < .55 || (ld < 1.5 && you < 1.7))) this.arrive(); }
    }
    me.update(dt); for (const id in this.cast) { const a = this.cast[id]; if (a.speaking) a.lookAt = this.mode === "talk" ? this.cam.position : me; else if (id === this.speaker && this.mode === "talk") a.lookAt = this.cam.position; a.update(dt); }
    for (const e of this.extras) { const a = e.a; if (e.path) { if (!a.path) { e.i = (e.i + 1) % e.path.length; a.walkTo(this.nav.path([a.position.x, a.position.z], e.path[e.i]), { speed: e.speed }); } const f = V(Math.sin(a.yaw), 0, Math.cos(a.yaw)); const block = [me, ...Object.values(this.cast)].some(o => { const d = o.position.clone().sub(a.position); return d.length() < 1 && d.dot(f) > 0; }); if (a.path) a.path.speed = block ? 0 : e.speed; } if (e.spin) { a.yaw += dt * .35; e.holo.t.value = t; } a.update(dt); if (e.path && !e.spin) a.lookAt = me.position.distanceTo(a.position) < 2.6 ? me : null; }
    for (const f of this.kit.ticks) f(t);
    const g = this.goal, rm = this.ring.material.uniforms; rm.t.value = t; rm.o.value = damp(rm.o.value, g ? .95 : 0, 5, dt); if (g) this.ring.position.set(g.you[0], .028, g.you[1]); this.dotO = damp(this.dotO || 0, me.path && this.mode === "walk" ? .8 : 0, 4, dt); this.dot.material.uniforms.o.value = this.dotO; this.dot.material.uniforms.t.value = t;
    this.camera(dt);
  }
  camera(dt, snap) {
    const me = this.me, p = this.place, c = p.cam, O = this.orbit, port = this.W < this.H; for (const k in this.inset) this.inset[k] = snap ? this.free[k] : damp(this.inset[k], this.free[k], 5, dt);
    const I = this.inset, fw = Math.max(80, this.W - I.l - I.r), fh = Math.max(80, this.H - I.t - I.b), pos = V(), tgt = V(); let fov;
    if (this.mode === "talk" && this.cast[this.speaker]) {
      const a = this.cast[this.speaker], s = a.position, h = a.headPos(V()).y, Y = p.stops[this.stop].you, yaw = Math.atan2(Y[0] - s.x, Y[1] - s.z) + (this.side || 0), d = 1.62 + Math.sin(this.t * .11) * .05 * (this.reduced ? 0 : 1);
      this.hy = snap || !this.hy ? h : damp(this.hy, h, 1.2, dt); pos.set(s.x + Math.sin(yaw) * d, this.hy + .02, s.z + Math.cos(yaw) * d); pos.x = clamp(pos.x, c[0], c[2]); pos.z = clamp(pos.z, c[1], c[3]); tgt.set(s.x, this.hy, s.z);
      const real = Math.hypot(pos.x - s.x, pos.z - s.z), need = Math.max(port ? .72 : .92, .6 * fh / fw), full = need * this.H / fh; fov = 2 * Math.atan(full / 2 / real) * 57.3; fov = clamp(fov, 22, 84); tgt.y = this.hy - .5 * need + .24;
      pos.y = this.hy - .02; // eyes level, frame shifted down so the head sits in the upper third
    } else if (this.mode === "wide") {
      const all = Object.values(this.cast), m = V(); all.forEach(a => m.add(a.position)); m.multiplyScalar(1 / all.length); const Y = p.stops[this.stop].you, yaw = Math.atan2(Y[0] - m.x, Y[1] - m.z) + Math.sin(this.t * .08) * .14 * (this.reduced ? 0 : 1); pos.set(clamp(m.x + Math.sin(yaw) * 3.3, c[0], c[2]), 1.75, clamp(m.z + Math.cos(yaw) * 3.3, c[1], c[3])); tgt.set(m.x, 1.25, m.z); fov = clamp((port ? 44 : 40) * this.H / fh, 30, 86);
    } else {
      O.drag = Math.max(0, O.drag - dt); if (me.speed > .25 && !O.drag) { const df = Math.atan2(Math.sin(me.yaw - O.yaw), Math.cos(me.yaw - O.yaw)); const k = me.path ? 2.1 : Math.abs(df) > 2.3 ? 0 : 1.15; O.yaw = dampAngle(O.yaw, me.yaw, k, dt); O.pitch = damp(O.pitch, .16, .8, dt); }
      const H = V(me.position.x, 1.42, me.position.z); this.follow = !this.follow || snap ? H : this.follow.lerp(H, 1 - Math.exp(-9 * dt)); const D = port ? 3.0 : 2.7, f = this.follow; pos.set(f.x - Math.sin(O.yaw) * Math.cos(O.pitch) * D, f.y + .12 + Math.sin(O.pitch) * D, f.z - Math.cos(O.yaw) * Math.cos(O.pitch) * D); pos.x = clamp(pos.x, c[0], c[2]); pos.z = clamp(pos.z, c[1], c[3]); pos.y = clamp(pos.y, .5, c[4]);
      const near = Math.hypot(pos.x - f.x, pos.z - f.z); if (near < 1.1) pos.y = Math.min(c[4], pos.y + (1.1 - near) * .45); tgt.set(f.x + Math.sin(O.yaw) * .8, f.y + .05, f.z + Math.cos(O.yaw) * .8); fov = port ? 62 : 50;
    }
    this.keyO = damp(this.keyO || 0, this.mode === "walk" ? .25 : 1, 2.5, dt); this.key.intensity = this.keyO * (p.key ?? 2.2);
    const S = this.shot; if (S.u < 1 && S.from) { S.u = Math.min(1, S.u + dt / S.dur); const e = smooth(S.u); pos.lerpVectors(S.from.p, pos, e); tgt.lerpVectors(S.from.t, tgt, e); fov = S.from.f + (fov - S.from.f) * e; }
    this.cp.copy(pos); this.ct.copy(tgt); this.fov = fov; const cam = this.cam; cam.position.copy(pos); if (!this.reduced) cam.position.add(V(Math.sin(this.t * .7) * .006, Math.sin(this.t * .9 + 1) * .006, 0)); cam.lookAt(tgt); this.key.position.set(.75, .5, .15).applyQuaternion(cam.quaternion).add(cam.position);
    if (Math.abs(cam.fov - fov) > .001 || this._w !== this.W || this._h !== this.H) { cam.fov = fov; this._w = this.W; this._h = this.H; }
    cam.setViewOffset(this.W, this.H, (I.r - I.l) / 2, (I.b - I.t) / 2, this.W, this.H);
    me.root.visible = Math.hypot(cam.position.x - me.position.x, cam.position.z - me.position.z) > .62 || cam.position.y > 2.3;
  }
  // screen position of someone's head, for the name tag
  where(id) { const a = this.cast[id]; if (!a) return null; const v = a.headPos(V()); v.y += .3; v.project(this.cam); const back = v.z > 1; return { x: (v.x + 1) / 2 * this.W, y: (1 - v.y) / 2 * this.H, back }; }
  draw() { if (!this.me) return; this.composer && this.wantPost ? this.composer.render() : this.r.render(this.scene, this.cam); }
  start() {
    if (this.running) return; this.running = true; const loop = now => { if (!this.running) return; requestAnimationFrame(loop); if (document.hidden) return; const raw = this.last ? (now - this.last) / 1000 : 1 / 60; this.last = now; this.update(Math.min(raw, .05)); this.draw(); this.onFrame?.(); this.adapt(raw); }; requestAnimationFrame(loop);
  }
  // keep it fluid: when frames are slow, drop effects first, then sharpness, then shadow detail
  adapt(raw) {
    if (raw > .5 || !this.me) return; this.avg = this.avg ? this.avg * .97 + raw * .03 : raw; this.slow = this.avg > 1 / 42 ? this.slow + raw : 0; if (this.slow < 2.2) return; this.slow = 0; this.avg = 1 / 60;
    if (this.composer && this.wantPost) { this.wantPost = false; this.composer.dispose?.(); this.composer = null; } else if (this.ratio > .95) { this.ratio = Math.max(.9, this.ratio * .82); this.resize(); } else if (this.r.shadowMap.autoUpdate) { this.r.shadowMap.autoUpdate = false; this.r.shadowMap.needsUpdate = true; this.kit.tick(() => { if ((this.sk = (this.sk || 0) + 1) % 3 === 0) this.r.shadowMap.needsUpdate = true; }); }
  }
}
export { canvasTex };
