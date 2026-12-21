// A person in the world: motion-captured body clips, blended by weight, with a
// procedural layer on top for everything that has to react to the moment:
// where they look, blinking, breathing, nodding, moods and lip movement.
import * as T from "../lib/three.js";

const { MathUtils: MU } = T;
const V = () => new T.Vector3(), Q = () => new T.Quaternion();
const UP = new T.Vector3(0, 1, 0), v1 = V(), v2 = V(), v3 = V(), q1 = Q(), q2 = Q(), q3 = Q();
// frame-rate independent smoothing: k is how fast (per second) a follows b
export const damp = (a, b, k, dt) => b + (a - b) * Math.exp(-k * dt);
export const dampAngle = (a, b, k, dt) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * (1 - Math.exp(-k * dt));
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

const FEMALE = new Set(["nussbaum", "critic", "s1", "s3", "nurse"]);
const loader = new T.GLTFLoader().setMeshoptDecoder(T.MeshoptDecoder);
const cache = new Map();
const once = (key, fn) => { if (!cache.has(key)) cache.set(key, fn().catch(e => { cache.delete(key); throw e; })); return cache.get(key); };
export const loadModel = url => once(url, () => loader.loadAsync(url));

async function loadClips(sex) {
  return once("clips-" + sex, async () => {
    const g = await loader.loadAsync(`anims/anims-${sex}.glb`), out = {};
    for (const c of g.animations) {
      // the object moves itself along the ground, so take that part out of the hips
      for (const t of c.tracks) if (t.name.endsWith(".position")) {
        const x0 = t.values[0], z0 = t.values[2], n = t.times.length, x1 = t.values[(n - 1) * 3], z1 = t.values[(n - 1) * 3 + 2], end = t.times[n - 1];
        const travel = (c.userData.rootMotion || "none") !== "none";
        const val = new Float32Array(t.values);
        for (let i = 0; i < n; i++) { const u = travel ? t.times[i] / end : 0; val[i * 3] -= x0 + (x1 - x0) * u; val[i * 3 + 2] -= z0 + (z1 - z0) * u; }
        t.values = val;
      }
      out[c.name] = c;
    }
    return out;
  });
}

// Face shapes per mood. Small values: real faces move little.
const MOODS = {
  idle: { MouthSmile: .14, BrowInnerUp: .06 },
  talk: { BrowOuterUp: .16, BrowInnerUp: .1, MouthSmile: .2 },
  happy: { MouthSmile: .55, CheekSquint: .4, EyeSquint: .22, BrowOuterUp: .2 },
  sad: { BrowInnerUp: .7, MouthFrown: .4, EyeSquint: .15, MouthPress: .15 },
  think: { BrowDown: .3, EyeSquint: .2, MouthPress: .2 },
  curious: { BrowOuterUp: .35, BrowInnerUp: .4, MouthSmile: .3, CheekSquint: .12 },
};
// letters to mouth shapes
const VIS = { a: "10_aa", e: "11_E", i: "12_I", o: "13_O", u: "14_U", y: "12_I", b: "01_PP", p: "01_PP", m: "01_PP", f: "02_FF", v: "02_FF", t: "04_DD", d: "04_DD", l: "08_nn", n: "08_nn", k: "05_KK", g: "05_KK", c: "05_KK", q: "05_KK", h: "05_KK", s: "07_SS", z: "07_SS", x: "07_SS", j: "06_CH", r: "09_RR", w: "14_U" };
const OPEN = { "10_aa": .75, "11_E": .55, "12_I": .5, "13_O": .75, "14_U": .7, "01_PP": .85 };

export class Actor {
  static async load(id, { phone = false } = {}) {
    const sex = FEMALE.has(id) ? "female" : "male";
    const [g, clips] = await Promise.all([loadModel(`chars/${id}${phone ? ".m" : ""}.glb`), loadClips(sex)]);
    return new Actor(id, T.cloneSkinned(g.scene), clips, sex);
  }
  constructor(id, model, clips, sex) {
    this.id = id; this.sex = sex; this.root = new T.Group(); this.root.name = id; this.root.add(model); this.model = model;
    this.bones = {}; this.morphs = {}; this.values = {};
    model.updateWorldMatrix(true, true);
    model.traverse(o => {
      if (o.name.startsWith("Bip01")) this.bones[o.name.replace("Bip01_", "")] = o;
      if (!o.isMesh) return;
      o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false;
      const m = o.material = o.material.clone();
      m.envMapIntensity = .8;
      if (/opacity/.test(m.name)) { m.alphaTest = .32; m.transparent = false; m.side = T.DoubleSide; m.alphaToCoverage = true; }
      if (/glasses/.test(m.name)) { m.depthWrite = false; o.castShadow = false; }
      for (const k in o.morphTargetDictionary || {}) (this.morphs[k] ||= []).push([o, o.morphTargetDictionary[k]]);
    });
    if (id === "rueckert") this.cravat();
    // which local axis of head and eyes points forward (the bind pose faces +Z)
    const fwd = b => b && new T.Vector3(0, 0, 1).applyQuaternion(b.getWorldQuaternion(Q()).invert());
    this.fwd = { Head: fwd(this.bones.Head), LEye: fwd(this.bones.LEye), REye: fwd(this.bones.REye) };
    this.eyeRest = { LEye: this.bones.LEye?.quaternion.clone(), REye: this.bones.REye?.quaternion.clone() };
    this.jawRest = null;

    this.mixer = new T.AnimationMixer(model); this.act = {};
    for (const n in clips) { const a = this.mixer.clipAction(clips[n]); a.setEffectiveWeight(0); if (n === "wave") a.setLoop(T.LoopOnce).clampWhenFinished = true; this.act[n] = a; }
    this.walkSpeed = clips.walk.userData.speed || 1.1;
    this.w = {}; this.pose = "idle"; this.oneShot = null;
    this.seed = Math.random() * 100; this.t = this.seed;
    for (const n of ["idle", "talk", "listen", "idle_look_around", "phone_text", "sit_chair_idle", "newspaper"]) if (this.act[n]) this.act[n].time = Math.random() * clips[n].duration;
    this.speed = 0; this.yaw = 0; this.targetYaw = null; this.turnRate = 0; this.path = null;
    this.mood = "idle"; this.lookAt = null; this.look = { yaw: 0, pitch: 0, w: 0 }; this.sac = { x: 0, y: 0, t: 1 };
    this.blinkT = 1 + Math.random() * 3; this.blink = 0; this.gest = null; this.speech = null; this.mouth = {}; this.lean = 0; this.slump = 0; this.bodyScale = 1;
    this.height = sex === "female" ? 1.66 : 1.78;
  }
  // the poet wears the dark cravat of his time
  cravat() {
    const m = new T.MeshStandardMaterial({ color: 0x2b2631, roughness: .7 }), n = this.bones.Neck, c = n.getWorldPosition(V()), g = new T.CylinderGeometry(.066, .08, .13, 40, 12, true), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), f = 1 + .035 * Math.sin(p.getY(i) * 190 + Math.sin(a * 2) * 1.4); p.setX(i, p.getX(i) * f); p.setZ(i, p.getZ(i) * f * 1.02); } g.computeVertexNormals();
    const put = (geo, x, y, z, rx = 0, rz = 0, s = [1, 1, 1]) => { const o = new T.Mesh(geo, m); o.position.set(x, c.y + y, c.z + z); o.rotation.set(rx, 0, rz); o.scale.set(...s); o.castShadow = o.receiveShadow = true; this.model.add(o); o.updateWorldMatrix(true, false); (y < .02 ? this.bones.Spine2 : n).attach(o); };
    m.side = T.DoubleSide; put(g, 0, .034, .024, .2); put(new T.SphereGeometry(.05, 24, 16), 0, -.036, .062, .5, 0, [1.05, .95, .62]); put(new T.SphereGeometry(.017, 18, 12), 0, -.004, .106, 0, 0, [1.35, .8, .6]);
  }
  get position() { return this.root.position; }
  place(x, z, yaw = 0) { this.root.position.set(x, this.root.position.y, z); this.yaw = yaw; this.targetYaw = null; this.root.rotation.y = yaw; this.path = null; return this; }
  headPos(out = V()) { return this.bones.Head.getWorldPosition(out).add(v3.set(0, .07, 0)); }
  face(p) { this.targetYaw = Math.atan2(p.x - this.position.x, p.z - this.position.z); }

  // Walk along points [x, z]; resolves on arrival.
  walkTo(points, { speed = 1.15, face } = {}) {
    if (this.path) this.path.done(false);
    return new Promise(res => { this.path = { pts: points.map(p => new T.Vector3(p[0], 0, p[1])), i: 0, speed, done: ok => { this.path = null; if (ok && face) this.face(face); res(ok); } }; });
  }
  wave() { this.play("wave"); }
  play(n) { const a = this.act[n]; if (!a) return; a.reset().play(); this.oneShot = { n, end: a.getClip().duration - .45, t: 0 }; }
  nod(times = 2) { this.gest = { k: "nod", t: 0, n: times }; }
  shake(times = 2) { this.gest = { k: "shake", t: 0, n: times }; }

  // Move the lips along a text. rate: letters per second.
  speak(text, rate = 14.5) {
    const seq = []; let t = 0; const s = text.toLowerCase().replace(/\([^)]*\)/g, " ");
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (/[.!?:;,]/.test(c)) { t += c === "," ? .16 : .34; seq.push([t, null]); continue; }
      if (c === s[i - 1]) continue;
      const v = VIS[c]; const d = (/[aeiou]/.test(c) ? 1.35 : .8) / rate;
      seq.push([t, v || null]); t += c === " " ? .5 / rate : d;
    }
    this.speech = { seq, t: 0, i: 0, end: t }; this.pose = "talk"; return t;
  }
  hush() { this.speech = null; if (this.pose === "talk") this.pose = "listen"; }
  get speaking() { return !!this.speech; }

  setMorph(k, v) { const m = this.morphs[k]; if (m) for (const [o, i] of m) o.morphTargetInfluences[i] = v; }

  update(dt) {
    this.t += dt; const { act } = this;
    this.move(dt);
    // --- body clips: choose target weights, ease towards them, keep the sum at 1
    const goal = {}, moving = MU.smoothstep(this.speed, .06, .75);
    let base = this.pose;
    if (base === "idle") { const c = (this.t % 23) / 23; base = c > .8 ? "idle_look_around" : "idle"; }
    if (this.pose === "sit") base = "sit_chair_idle";
    if (this.pose === "talk" && !this.speech) base = "listen";
    if (this.oneShot) { this.oneShot.t += dt; if (this.oneShot.t > this.oneShot.end || moving > .5) this.oneShot = null; else base = this.oneShot.n; }
    // small steps while turning on the spot, so the feet don't slide
    const step = moving < .3 && this.pose !== "sit" ? Math.min(.55, Math.abs(this.turnRate) * .32) : 0;
    const walk = Math.max(moving, step);
    goal.walk = walk; goal[base] = (goal[base] || 0) + 1 - walk;
    let sum = 0;
    for (const n in act) { const k = n === "walk" ? 9 : 3.6; const w = this.w[n] = damp(this.w[n] ?? (goal[n] || 0), goal[n] || 0, k, dt); if (w < .004 && !goal[n]) this.w[n] = 0; sum += this.w[n]; }
    for (const n in act) { const a = act[n], w = this.w[n] / (sum || 1); if (w > 0) { if (!a.isRunning() && n !== "wave") a.play(); a.enabled = true; a.setEffectiveWeight(w); } else { a.setEffectiveWeight(0); a.enabled = false; } }
    act.walk.setEffectiveTimeScale(Math.max(moving > .1 ? this.speed / this.walkSpeed : .85, .55));
    this.mixer.update(dt);
    this.layer(dt);
    this.facial(dt);
  }

  move(dt) {
    let want = 0;
    if (this.path) {
      const p = this.path, tgt = p.pts[p.i], last = p.i === p.pts.length - 1;
      v1.subVectors(tgt, this.position).setY(0); const d = v1.length();
      if (d < (last ? .07 : .4)) { if (last) p.done(true); else p.i++; }
      else {
        const ang = Math.atan2(v1.x, v1.z), off = Math.abs(wrap(ang - this.yaw));
        this.targetYaw = ang; want = p.speed * MU.clamp(1.25 - off, .0, 1) * (last ? MU.clamp(d / .7, .28, 1) : 1);
      }
    } else if (this.drive) { want = this.drive.speed; if (want > .02) this.targetYaw = this.drive.yaw; }
    this.speed = damp(this.speed, want, want > this.speed ? 5 : 8, dt); if (this.speed < .01) this.speed = 0;
    const y0 = this.yaw;
    if (this.targetYaw !== null) {
      const diff = wrap(this.targetYaw - this.yaw), max = this.speed > .3 ? 7 : 3.1;
      const rate = MU.clamp(diff * (this.speed > .3 ? 9 : 4.2), -max, max);
      this.yaw += Math.abs(rate * dt) > Math.abs(diff) ? diff : rate * dt; if (Math.abs(diff) < .01 && !this.path) this.targetYaw = null;
    }
    this.turnRate = damp(this.turnRate, dt ? wrap(this.yaw - y0) / dt : 0, 10, dt);
    this.root.rotation.y = this.yaw;
    const sp = this.speed * dt; v1.set(Math.sin(this.yaw) * sp, 0, Math.cos(this.yaw) * sp);
    if (this.collide && !this.path) this.collide(this.position, v1); else this.position.add(v1);
  }

  // rotate a bone about a world axis on top of the clip
  add(bone, axis, angle) {
    if (!bone || Math.abs(angle) < 1e-4) return;
    bone.parent.getWorldQuaternion(q1); q2.setFromAxisAngle(axis, angle);
    q3.copy(q1).invert().multiply(q2).multiply(q1); bone.quaternion.premultiply(q3); bone.updateWorldMatrix(false, false);
  }
  layer(dt) {
    const B = this.bones, right = v2.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw)).clone(), ahead = new T.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw));
    this.root.updateWorldMatrix(true, false); B.Pelvis.updateWorldMatrix(true, false);
    for (const n of ["Spine", "Spine1", "Spine2", "Neck", "Head"]) B[n]?.updateWorldMatrix(false, false);
    // breathing, posture for sad moments, leaning into turns
    const br = Math.sin(this.t * 1.55) * .009; this.slump = damp(this.slump, this.mood === "sad" ? 1 : 0, 1.6, dt); this.lean = damp(this.lean, MU.clamp(this.turnRate * this.speed * .035, -.09, .09), 6, dt);
    this.add(B.Spine, ahead, -this.lean); this.add(B.Spine1, right, br + this.slump * .05); this.add(B.Spine2, right, br * 1.4 + this.slump * .07);
    // gaze: chest, neck and head share the turn, eyes lead
    let yaw = 0, pitch = 0, w = 0; const head = B.Head; head.getWorldQuaternion(q1);
    const f = v1.copy(this.fwd.Head).applyQuaternion(q1), hy = Math.atan2(f.x, f.z), hp = Math.asin(MU.clamp(f.y, -1, 1));
    if (this.lookAt) {
      const p = this.lookAt.isVector3 ? this.lookAt : this.lookAt.headPos(v3.clone()); head.getWorldPosition(v2); v2.subVectors(p, v2);
      const ty = Math.atan2(v2.x, v2.z), tp = Math.atan2(v2.y - .07, Math.hypot(v2.x, v2.z)), body = wrap(ty - this.yaw);
      if (Math.abs(body) < 2.1) { w = 1; const lim = MU.clamp(body, -1.15, 1.15); yaw = wrap(this.yaw + lim - hy); pitch = MU.clamp(tp, -.45, .5) - hp; }
    }
    const L = this.look; L.w = damp(L.w, w, 3, dt); L.yaw = damp(L.yaw, yaw, 5.5, dt); L.pitch = damp(L.pitch, pitch, 5.5, dt);
    const share = this.speech ? .72 : .86, dy = L.yaw * L.w * share, dp = -L.pitch * L.w * share * .8 + this.slump * .1;
    let gy = 0, gp = 0;
    if (this.gest) { const g = this.gest; g.t += dt; const dur = g.n * .46, u = g.t / dur; if (u >= 1) this.gest = null; else { const env = Math.sin(Math.PI * u) ** .7, s = Math.sin(u * g.n * Math.PI * 2); if (g.k === "nod") gp = (s * .5 + .5) * .24 * env; else gy = s * .23 * env; } }
    // tiny drift: nobody holds the head perfectly still
    gy += Math.sin(this.t * .61) * .016 + Math.sin(this.t * 1.37 + 2) * .009; gp += Math.sin(this.t * .83 + 1) * .011;
    this.add(B.Spine2, UP, dy * .16); B.Neck.updateWorldMatrix(false, false); this.add(B.Neck, UP, dy * .34 + gy * .3); this.add(B.Neck, right, dp * .35 + gp * .35); head.updateWorldMatrix(false, false);
    this.add(head, UP, dy * .5 + gy * .7); this.add(head, right, dp * .65 + gp * .65);
    // eyes with small jumps
    const S = this.sac; S.t -= dt; if (S.t < 0) { S.t = .5 + Math.random() * 2.4; const r = Math.random() < .25 ? .16 : .035; S.x = (Math.random() - .5) * r * 2; S.y = (Math.random() - .5) * r; }
    const ey = MU.clamp(L.yaw * L.w * .3, -.35, .35) + S.x, ep = MU.clamp(-L.pitch * L.w * .3, -.2, .2) + S.y;
    for (const e of ["LEye", "REye"]) if (B[e]) { B[e].quaternion.copy(this.eyeRest[e]); B[e].updateWorldMatrix(false, false); this.add(B[e], UP, ey); this.add(B[e], right, ep); }
  }
  facial(dt) {
    const goal = {}, m = MOODS[this.mood] || MOODS.idle; for (const k in m) goal[k] = m[k];
    if (this.speech) { goal.MouthSmile = (goal.MouthSmile || 0) * .55; goal.BrowOuterUp = (goal.BrowOuterUp || 0) + Math.max(0, Math.sin(this.t * 1.9) * Math.sin(this.t * .7)) * .35; }
    for (const k of ["MouthSmile", "CheekSquint", "EyeSquint", "BrowOuterUp", "BrowInnerUp", "BrowDown", "MouthFrown", "MouthPress", "EyeWide"]) this.values[k] = damp(this.values[k] || 0, goal[k] || 0, 4.5, dt);
    for (const name in this.morphs) if (name.startsWith("AK_")) { const k = name.slice(6).replace(/(Left|Right)$/, ""); if (k in this.values) this.setMorph(name, this.values[k] * (/Left$/.test(name) ? 1 : .93)); }
    this.blinkT -= dt; if (this.blinkT < 0) { this.blink = 1; this.blinkT = Math.random() < .16 ? .28 : 2 + Math.random() * 3.8; }
    this.blink = Math.max(0, this.blink - dt / .19); const lid = this.blink > 0 ? Math.sin(Math.PI * Math.min(1, this.blink)) ** .8 : 0;
    this.setMorph("AK_09_EyeBlinkLeft", Math.max(lid, this.slump * .16)); this.setMorph("AK_10_EyeBlinkRight", Math.max(lid, this.slump * .16));
    // lips
    let cur = null; const s = this.speech;
    if (s) { s.t += dt; while (s.i < s.seq.length - 1 && s.seq[s.i + 1][0] <= s.t) s.i++; cur = s.seq[s.i]?.[1]; if (s.t > s.end) this.hush(); }
    for (const v of new Set(Object.values(VIS))) { const g = v === cur ? (OPEN[v] || .5) : 0; const x = this.mouth[v] = damp(this.mouth[v] || 0, g, g ? 24 : 15, dt); if (x > .001 || this.mouthOn) this.setMorph("AA_VI_" + v, x); }
    this.mouthOn = !!s;
  }
  dispose() { this.mixer.stopAllAction(); this.model.traverse(o => { if (o.isMesh) { o.material.dispose(); o.skeleton?.dispose(); } }); this.root.removeFromParent(); }
}

// The Adversary View: a gust of wind that is almost a person. Same interface as Actor.
export class Wind {
  constructor(id = "adversary") {
    this.id = id; this.root = new T.Group(); this.root.name = id; this.t = 0; this.speed = 0; this.yaw = 0; this.path = null; this.mood = "idle"; this.talk = 0; this.height = 1.9; this.speech = null; this.pose = "idle";
    const N = 2600, p = new Float32Array(N * 3), a = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { p[i * 3] = 0; a[i * 3] = Math.random(); a[i * 3 + 1] = Math.random(); a[i * 3 + 2] = Math.random(); }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(p, 3)); g.setAttribute("a", new T.BufferAttribute(a, 3));
    this.uni = { t: { value: 0 }, e: { value: 0 }, px: { value: 1 } };
    const prof = `float prof(float h){ float legs=mix(.10,.26,smoothstep(0.,.45,h)); float torso=mix(legs,.34,smoothstep(.45,.72,h)); float neck=mix(torso,.10,smoothstep(.76,.84,h)); return h>.84? .17*sqrt(max(0.,1.-pow((h-.92)/.085,2.)))+.02 : neck; }`;
    const mat = new T.ShaderMaterial({ uniforms: this.uni, transparent: true, depthWrite: false, vertexShader: `attribute vec3 a; uniform float t,e,px; varying float o; ${prof}
      void main(){ float h=fract(a.x+t*(.05+.05*a.z)); float r=prof(h)*(.82+.4*a.z+e*.25*sin(t*9.+h*20.)); float th=a.y*6.283+t*(2.6+2.*a.z)*(1.4-h*.5)+h*7.; vec3 q=vec3(cos(th)*r,h*1.95+.05,sin(th)*r*.8); q.x+=sin(t*1.3+h*3.)*.07*h; q.z+=cos(t*1.1+h*2.6)*.05*h;
      vec4 m=modelViewMatrix*vec4(q,1.); gl_Position=projectionMatrix*m; gl_PointSize=px*(1.6+3.*a.z)*3.2/-m.z; o=(.25+.6*a.z)*smoothstep(0.,.08,h)*smoothstep(1.,.95,h); }`,
      fragmentShader: `varying float o; void main(){ float d=length(gl_PointCoord-.5); if(d>.5)discard; gl_FragColor=vec4(.93,.97,1.,o*smoothstep(.5,.1,d)*.62);
#include <colorspace_fragment>
      }` });
    this.pts = new T.Points(g, mat); this.pts.frustumCulled = false; this.root.add(this.pts);
    // streaks that wrap the body
    const rib = [], verts = 46; this.ribs = [];
    for (let k = 0; k < 9; k++) {
      const rg = new T.PlaneGeometry(1, 1, verts, 1); rg.deleteAttribute("normal");
      const m = new T.ShaderMaterial({ uniforms: { ...this.uni, k: { value: k } }, transparent: true, depthWrite: false, side: T.DoubleSide, vertexShader: `uniform float t,e,k; varying vec2 u; ${prof}
        void main(){ u=uv; float h=fract(k*.137+t*.07*(1.+fract(k*.37)))*.95+uv.x*.16; h=min(h,.99); float th=uv.x*4.2+t*(2.2+fract(k*.61)*1.6)+k*2.4; float r=prof(h)*1.12+.05+e*.05; vec3 q=vec3(cos(th)*r,h*1.95+(uv.y-.5)*.045,sin(th)*r*.85); q.x+=sin(t*1.3+h*3.)*.07*h; gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.); }`,
        fragmentShader: `varying vec2 u; void main(){ float o=sin(u.x*3.1416)*sin(u.y*3.1416); gl_FragColor=vec4(.96,.98,1.,o*.42);
#include <colorspace_fragment>
        }` });
      const r = new T.Mesh(rg, m); r.frustumCulled = false; this.root.add(r); this.ribs.push(r);
    }
    // eyes: two soft lights
    const eg = new T.SphereGeometry(.022, 12, 10), em = new T.MeshBasicMaterial({ color: 0x24405e }); this.eyes = [-1, 1].map(s => { const e = new T.Mesh(eg, em); e.position.set(s * .058, 1.8, .15); this.root.add(e); return e; });
    // leaves caught in the gust
    this.leaves = new T.InstancedMesh(new T.PlaneGeometry(.07, .045), new T.MeshStandardMaterial({ color: 0xffffff, side: T.DoubleSide, roughness: .8 }), 16); this.leaves.frustumCulled = false; const c = new T.Color();
    for (let i = 0; i < 16; i++) this.leaves.setColorAt(i, c.setHSL(.05 + Math.random() * .07, .65, .4 + Math.random() * .15)); this.root.add(this.leaves); this.bones = {};
  }
  get position() { return this.root.position; }
  get speaking() { return !!this.speech; }
  place(x, z, yaw = 0) { this.root.position.set(x, this.root.position.y, z); this.yaw = yaw; this.root.rotation.y = yaw; return this; }
  headPos(out = V()) { return out.copy(this.position).add(v3.set(0, 1.78, 0)); }
  face(p) { this.targetYaw = Math.atan2(p.x - this.position.x, p.z - this.position.z); }
  walkTo(points, { speed = 1.3, face } = {}) { return new Promise(res => { this.path = { pts: points, i: 0, speed, done: () => { this.path = null; if (face) this.face(face); res(true); } }; }); }
  wave() { this.gust = 1; } nod() { this.gust = .7; } shake() { this.gust = 1; } play() {}
  speak(text, rate = 14.5) { const end = text.length / rate; this.speech = { t: 0, end }; return end; }
  hush() { this.speech = null; }
  update(dt) {
    this.t += dt; this.gust = Math.max(0, (this.gust || 0) - dt * .8);
    if (this.speech) { this.speech.t += dt; if (this.speech.t > this.speech.end) this.hush(); }
    this.talk = damp(this.talk, (this.speech ? .55 + .45 * Math.sin(this.t * 7) * Math.sin(this.t * 3.1) : 0) + this.gust, 7, dt); this.uni.e.value = this.talk; this.uni.t.value = this.t;
    if (this.path) { const p = this.path, [x, z] = p.pts[p.i]; const dx = x - this.position.x, dz = z - this.position.z, d = Math.hypot(dx, dz); this.targetYaw = Math.atan2(dx, dz); if (d < .12) { if (++p.i >= p.pts.length) p.done(); } else { const s = Math.min(d, p.speed * dt * Math.min(1, .3 + d)); this.position.x += dx / d * s; this.position.z += dz / d * s; } }
    if (this.targetYaw != null) this.yaw = dampAngle(this.yaw, this.targetYaw, 4, dt); this.root.rotation.y = this.yaw;
    const sway = Math.sin(this.t * 1.3 + 2.7) * .065, blink = (this.t % 3.7) < .12 ? .1 : 1; this.eyes.forEach((e, i) => { e.position.set((i ? 1 : -1) * .058 + sway, 1.79, .16); e.scale.set(1, blink * (1.25 + this.talk * .3), 1); });
    const o = new T.Object3D(); for (let i = 0; i < 16; i++) { const h = (i / 16 + this.t * (.06 + i % 5 * .012)) % 1, th = i * 2.4 + this.t * (2 + i % 3 * .5), r = .5 + .22 * Math.sin(i * 7 + this.t) + this.talk * .15; o.position.set(Math.cos(th) * r, h * 2 + .05, Math.sin(th) * r); o.rotation.set(this.t * 3 + i, th, i + this.t * 2); o.scale.setScalar(Math.sin(h * Math.PI)); o.updateMatrix(); this.leaves.setMatrixAt(i, o.matrix); } this.leaves.instanceMatrix.needsUpdate = true;
  }
  dispose() { this.root.removeFromParent(); this.root.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); }
}
