// Building kit: textured materials, walls with openings, furniture, light.
// Everything static is merged by material at the end, so a room costs a few draw calls.
import * as T from "../lib/three.js";

const texLoader = new T.TextureLoader(), texCache = new Map();
export function tex(name, srgb = true) {
  if (texCache.has(name)) return texCache.get(name);
  const t = texLoader.load(`tex/${name}.webp`); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = T.SRGBColorSpace;
  texCache.set(name, t); return t;
}
export function preload(names) { return Promise.all(names.flatMap(n => [n, n + "_n"]).map(n => new Promise(r => { const t = tex(n, !n.endsWith("_n")); if (t.image) r(); else { const i = setInterval(() => { if (t.image) { clearInterval(i); r(); } }, 30); setTimeout(() => { clearInterval(i); r(); }, 8000); } }))); }
export function canvasTex(w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }
export const rnd = seed => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

export class Kit {
  constructor({ phone } = {}) { this.phone = phone; this.group = new T.Group(); this.live = new T.Group(); this.group.add(this.live); this.blocks = []; this.rounds = []; this.mats = new Map(); this.static = []; this.ticks = []; this.owned = []; this.things = []; }

  // size: how many metres one texture tile covers
  mat(name, o = {}) {
    const key = name + JSON.stringify(o); if (this.mats.has(key)) return this.mats.get(key);
    const { color = 0xffffff, size = 1, rough = .8, metal = 0, bump = 1, emissive, glow = 1, side, opacity } = o;
    const m = new T.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
    if (name) { m.map = tex(name); m.normalMap = tex(name + "_n", false); m.normalScale.setScalar(bump); }
    if (emissive !== undefined) { m.emissive = new T.Color(emissive); m.emissiveIntensity = glow; }
    if (side) m.side = T.DoubleSide; if (opacity) { m.transparent = true; m.opacity = opacity; m.depthWrite = false; }
    m.userData.size = size; this.mats.set(key, m); return m;
  }
  // geometry in world position; texture coordinates follow real size
  put(geo, mat, x = 0, y = 0, z = 0, { ry = 0, rx = 0, rz = 0, shadow = true, uv = "world", live = false } = {}) {
    if (geo.index) geo = geo.toNonIndexed();
    if (uv === "world" && mat.map) {
      const s = mat.userData.size || 1, p = geo.attributes.position, n = geo.attributes.normal, u = geo.attributes.uv;
      for (let i = 0; i < p.count; i++) {
        const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
        if (ay > ax && ay > az) u.setXY(i, p.getX(i) / s, p.getZ(i) / s); else if (ax > az) u.setXY(i, p.getZ(i) / s, p.getY(i) / s); else u.setXY(i, p.getX(i) / s, p.getY(i) / s);
      }
    }
    const m = new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(1, 1, 1));
    if (this.frame) m.premultiply(this.frame);
    if (live) { const o = new T.Mesh(geo, mat); o.applyMatrix4(m); o.castShadow = shadow; o.receiveShadow = true; this.live.add(o); return o; }
    geo.applyMatrix4(m); this.static.push({ geo, mat, shadow }); return geo;
  }
  // build furniture in its own coordinates, then place it
  at(x, y, z, ry, fn) { const old = this.frame, m = new T.Matrix4().makeRotationY(ry || 0).setPosition(x, y, z); this.frame = old ? old.clone().multiply(m) : m; fn(); this.frame = old; }
  box(w, h, d, mat, x, y, z, o = {}) { const r = o.r ?? .012; return this.put(r && Math.min(w, h, d) > r * 2.5 && !this.phone ? new T.RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d), mat, x, y, z, o); }
  cyl(r1, r2, h, mat, x, y, z, o = {}) { return this.put(new T.CylinderGeometry(r1, r2, h, o.seg || (this.phone ? 18 : 28), 1, o.open), mat, x, y, z, o); }
  ball(r, mat, x, y, z, o = {}) { return this.put(new T.SphereGeometry(r, this.phone ? 16 : 28, this.phone ? 12 : 20), mat, x, y, z, o); }
  lathe(pts, mat, x, y, z, o = {}) { return this.put(new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), this.phone ? 20 : 36), mat, x, y, z, { uv: "own", ...o }); }
  plane(w, h, mat, x, y, z, o = {}) { return this.put(new T.PlaneGeometry(w, h), mat, x, y, z, { shadow: false, uv: "own", ...o }); }

  block(x, z, w, d) { this.blocks.push([x - w / 2, z - d / 2, x + w / 2, z + d / 2]); }
  round(x, z, r) { this.rounds.push([x, z, r]); }

  floor(w, d, mat, x = 0, z = 0) { this.put(new T.PlaneGeometry(w, d), mat, x, 0, z, { rx: -Math.PI / 2, shadow: false }); const g = this.static[this.static.length - 1].geo, s = mat.userData.size || 1, p = g.attributes.position; for (let i = 0; i < p.count; i++) g.attributes.uv.setXY(i, p.getX(i) / s, p.getZ(i) / s); }
  // wall from (x0,z0) to (x1,z1); holes: {u: centre along the wall, w, y0, y1, arch}
  wall(x0, z0, x1, z1, h, mat, holes = [], t = .24) {
    const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(-(z1 - z0), x1 - x0), s = new T.Shape(); s.moveTo(0, 0); s.lineTo(L, 0); s.lineTo(L, h); s.lineTo(0, h); s.closePath();
    for (const o of holes) {
      const p = new T.Path(), l = o.u - o.w / 2, r = o.u + o.w / 2;
      p.moveTo(l, o.y0); p.lineTo(r, o.y0);
      if (o.arch) { p.lineTo(r, o.y1 - o.w / 2); p.absarc(o.u, o.y1 - o.w / 2, o.w / 2, 0, Math.PI, false); } else { p.lineTo(r, o.y1); p.lineTo(l, o.y1); }
      p.closePath(); s.holes.push(p);
    }
    const g = new T.ExtrudeGeometry(s, { depth: t, bevelEnabled: false, curveSegments: 14 }); g.translate(0, 0, -t / 2);
    this.at(x0, 0, z0, a, () => this.put(g, mat, 0, 0, 0));
  }
  // soft dark edges where surfaces meet, painted instead of computed so phones get them too
  shade(w, d, x, z, { y = .006, ry = 0, o = .5 } = {}) {
    this.shadeMat ||= new T.MeshBasicMaterial({ transparent: true, depthWrite: false, color: 0x120c08, map: canvasTex(128, 128, (c, W) => { const g = c.createImageData(W, W); for (let i = 0; i < W * W; i++) { const u = Math.abs((i % W) / W * 2 - 1), v = Math.abs(Math.floor(i / W) / W * 2 - 1); const e = q => Math.min(1, Math.max(0, (1 - q) / .3)), a = e(u) * e(v); g.data[i * 4] = g.data[i * 4 + 1] = g.data[i * 4 + 2] = 255; g.data[i * 4 + 3] = 255 * a * a * (3 - 2 * a) * .62; } c.putImageData(g, 0, 0); }), polygonOffset: true, polygonOffsetFactor: -2 });
    this.plane(w * 1.35, d * 1.35, this.shadeMat, x, y, z, { rx: -Math.PI / 2, ry: 0, rz: ry });
  }
  edges(w, d, x = 0, z = 0, k = .7) {
    this.edgeMat ||= new T.MeshBasicMaterial({ transparent: true, depthWrite: false, color: 0x140d08, map: canvasTex(4, 64, (c, W, H) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(.55, "rgba(255,255,255,.10)"); g.addColorStop(1, "rgba(255,255,255,.42)"); c.fillStyle = g; c.fillRect(0, 0, W, H); }), polygonOffset: true, polygonOffsetFactor: -1 });
    const m = this.edgeMat, R = -Math.PI / 2, y = .004;
    for (const [px, pz, len, rz] of [[x, z + d / 2 - k / 2, w, 0], [x, z - d / 2 + k / 2, w, Math.PI], [x + w / 2 - k / 2, z, d, Math.PI / 2], [x - w / 2 + k / 2, z, d, -Math.PI / 2]]) this.plane(len, k, m, px, y, pz, { rx: R, rz });
    for (const [px, pz, len, ry] of [[x, z - d / 2 + .13, w, 0], [x, z + d / 2 - .13, w, Math.PI], [x - w / 2 + .13, z, d, Math.PI / 2], [x + w / 2 - .13, z, d, -Math.PI / 2]]) this.plane(len, k, m, px, k / 2, pz, { ry });
  }
  // picture on a wall or screen, always lit a little
  image(w, h, t, x, y, z, { ry = 0, frame, glow = 0, live } = {}) {
    const m = new T.MeshStandardMaterial({ map: t, roughness: .75 }); if (glow) { m.emissive.set(0xffffff); m.emissiveMap = t; m.emissiveIntensity = glow; } this.owned.push(m, t);
    this.at(x, y, z, ry, () => { if (frame) { const f = .055; this.box(w + f * 2, f, .05, frame, 0, h / 2 + f / 2, 0); this.box(w + f * 2, f, .05, frame, 0, -h / 2 - f / 2, 0); this.box(f, h, .05, frame, -w / 2 - f / 2, 0, 0); this.box(f, h, .05, frame, w / 2 + f / 2, 0, 0); } this.plane(w, h, m, 0, 0, .012, { live }); });
    return m;
  }
  glass(w, h, x, y, z, ry = 0) { this.glassMat ||= new T.MeshStandardMaterial({ color: 0xdfeefa, roughness: .05, metalness: 0, transparent: true, opacity: .12, depthWrite: false, side: T.DoubleSide }); this.plane(w, h, this.glassMat, x, y, z, { ry }); }
  // painted view outside a window; unlit so it stays bright
  view(w, h, t, x, y, z, ry = 0, k = 1) { const m = new T.MeshBasicMaterial({ map: t, color: new T.Color(k, k, k), fog: false }); this.owned.push(m, t); this.plane(w, h, m, x, y, z, { ry }); return m; }
  // sunlight hanging in the air
  shaft(x, y, z, w, len, rx, ry, o = .12, color = 0xffe7c0) {
    const t = this.shaftTex ||= canvasTex(64, 128, (c, W, H) => { const g = c.createImageData(W, H); for (let i = 0; i < W * H; i++) { const u = (i % W) / W, v = Math.floor(i / W) / H; g.data.set([255, 255, 255, 255 * Math.sin(Math.PI * u) ** 1.4 * (1 - v) ** 1.3 * Math.min(1, v * 9)], i * 4); } c.putImageData(g, 0, 0); });
    const m = new T.MeshBasicMaterial({ map: t, color, transparent: true, opacity: o, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false }); this.owned.push(m);
    const g = new T.PlaneGeometry(w, len); g.translate(0, -len / 2, 0); const p = new T.Mesh(g, m); p.position.set(x, y, z); p.rotation.set(rx, ry, 0, "YXZ"); this.live.add(p); this.tick(t => m.opacity = o * (.85 + .15 * Math.sin(t * .5 + x))); return p;
  }
  dust(n, [w, h, d], [x, y, z], { color = 0xfff0d0, size = .012, o = .6, drift = 1 } = {}) {
    if (this.phone) n = n / 2 | 0; const p = new Float32Array(n * 3), r = rnd(77); for (let i = 0; i < n; i++) p.set([x + (r() - .5) * w, y + (r() - .5) * h, z + (r() - .5) * d], i * 3);
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(p, 3)); const u = { t: { value: 0 } };
    const m = new T.PointsMaterial({ color, size, transparent: true, opacity: o, depthWrite: false, blending: T.AdditiveBlending }); m.onBeforeCompile = s => { s.uniforms.t = u.t; s.vertexShader = "uniform float t;\n" + s.vertexShader.replace("#include <begin_vertex>", `vec3 transformed=position+vec3(sin(t*.21*${drift.toFixed(1)}+position.y*9.),sin(t*.17+position.x*7.),cos(t*.19+position.z*8.))*.16*${drift.toFixed(1)};`).replace("#include <logdepthbuf_vertex>", "gl_PointSize=min(gl_PointSize,3.5);\n#include <logdepthbuf_vertex>"); };
    const q = new T.Points(g, m); this.live.add(q); this.owned.push(m, g); this.tick(t => u.t.value = t);
  }
  tick(fn) { this.ticks.push(fn); }
  add(o) { this.live.add(o); return o; }
  lamp(color, k, x, y, z, dist = 7) { const l = new T.PointLight(color, k, dist, 1.8); l.position.set(x, y, z); this.live.add(l); return l; }
  sun(color, k, from, to, half = 7) {
    const l = new T.DirectionalLight(color, k); l.position.set(...from); l.target.position.set(...to); l.castShadow = true; const s = l.shadow, c = s.camera; s.mapSize.setScalar(this.phone ? 1024 : 2048); c.left = c.bottom = -half; c.right = c.top = half; c.near = .5; c.far = 60; s.bias = -.0004; s.normalBias = .025; s.radius = 3; this.live.add(l, l.target); return l;
  }

  // ---- furniture
  chair(x, z, ry, wood, seat) { this.at(x, 0, z, ry, () => { for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) this.box(.04, b < 0 ? .92 : .44, .04, wood, a * .2, b < 0 ? .46 : .22, b * .19); this.box(.46, .05, .44, seat || wood, 0, .46, 0); for (const y of [.62, .74, .87]) this.box(.4, .06, .02, wood, 0, y, -.19); this.shade(.5, .5, 0, 0); }); this.block(x, z, .5, .5); }
  bookcase(x, z, ry, w, h, wood, seed = 3, d = .34) {
    const r = rnd(seed), cols = [0x6b2a26, 0x26415f, 0x5f5428, 0x2a5a41, 0x4b2a58, 0x7a5a3a, 0x3a3633, 0x86705a, 0x8a3b26];
    this.at(x, 0, z, ry, () => {
      this.box(.05, h, d, wood, -w / 2, h / 2, 0); this.box(.05, h, d, wood, w / 2, h / 2, 0); this.box(w, h, .03, wood, 0, h / 2, -d / 2 + .02); this.box(w + .1, .08, d + .05, wood, 0, h, 0); this.box(w, .1, d, wood, 0, .05, 0);
      const n = Math.floor((h - .15) / .36);
      for (let i = 0; i < n; i++) { const y = .1 + i * (h - .15) / n; if (i) this.box(w, .025, d, wood, 0, y, 0, { r: 0 }); let u = -w / 2 + .05; while (u < w / 2 - .09) { const b = .022 + r() * .035, bh = .2 + r() * .1; if (r() < .07) { u += .07 + r() * .1; continue; } const lean = r() < .06 ? .12 : 0; this.put(new T.BoxGeometry(b, bh, d * .68), this.mat("", { color: cols[r() * cols.length | 0], rough: .7 }), u + b / 2, y + .015 + bh / 2, .02 + r() * .02, { rz: lean, shadow: false }); u += b + .003 + lean * .1; } }
      this.shade(w, d + .1, 0, 0);
    }); const s = Math.abs(Math.sin(ry)) > .7; this.block(x, z, s ? d + .1 : w, s ? w : d + .1);
  }
  table(x, z, ry, w, d, h, top, leg) { this.at(x, 0, z, ry, () => { this.box(w, .045, d, top, 0, h, 0); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) this.box(.06, h, .06, leg || top, a * (w / 2 - .07), h / 2, b * (d / 2 - .07)); this.box(w - .16, .08, .03, leg || top, 0, h - .07, d / 2 - .08); this.box(w - .16, .08, .03, leg || top, 0, h - .07, -d / 2 + .08); this.shade(w, d, 0, 0); }); const s = Math.abs(Math.sin(ry)) > .7; this.block(x, z, s ? d : w, s ? w : d); }
  sofa(x, z, ry, w, mat, foot) { this.at(x, 0, z, ry, () => { const o = { r: .07 }; this.box(w, .22, .86, mat, 0, .3, 0, o); this.box(w, .52, .2, mat, 0, .62, -.36, o); this.box(.2, .42, .86, mat, -w / 2 + .1, .46, 0, o); this.box(.2, .42, .86, mat, w / 2 - .1, .46, 0, o); const n = Math.round((w - .4) / .7), cw = (w - .42) / n; for (let i = 0; i < n; i++) this.box(cw - .02, .16, .62, mat, -w / 2 + .21 + cw * (i + .5), .46, .06, o); for (const a of [-1, 1]) for (const b of [-1, 1]) this.cyl(.025, .02, .18, foot, a * (w / 2 - .1), .09, b * .34); this.shade(w, .9, 0, 0); }); const s = Math.abs(Math.sin(ry)) > .7; this.block(x, z, s ? .9 : w, s ? w : .9); }
  plant(x, z, h = 1.1, pot) { const r = rnd(x * 91 + z * 13 + 500 | 1), leaf = this.mat("", { color: 0x3f6b35, rough: .65, side: 1 }), leaf2 = this.mat("", { color: 0x5c8a44, rough: .65, side: 1 }); this.lathe([[0, 0], [.13, 0], [.18, .32], [.19, .34], [.16, .34], [.15, .3], [0, .3]], pot || this.mat("", { color: 0xc9bfae, rough: .7 }), x, 0, z); for (let i = 0; i < 34; i++) { const a = i * 2.4, t = .5 + r() * .9, L = h * (.35 + r() * .5); const g = new T.PlaneGeometry(.09 + r() * .06, L, 2, 5), p = g.attributes.position; for (let k = 0; k < p.count; k++) { const v = p.getY(k) / L + .5, u = p.getX(k); p.setXYZ(k, u * Math.sin(Math.PI * Math.min(1, v * .96 + .06)), Math.sin(v * t * 1.3) / 1.2 * L, v * v * L * t * .75 + Math.abs(u) * .3); } g.computeVertexNormals(); this.put(g, i % 2 ? leaf : leaf2, x, .28 + r() * .08, z, { ry: a, uv: "own" }); } this.shade(.5, .5, x, z); this.round(x, z, .25); }
  // olive or shade tree: twisting trunk and clouds of small leaves
  tree(x, z, h, c1, c2, seed = 5, live) {
    const r = rnd(seed), bark = this.mat("panel", { color: 0xa8998a, size: .7 }), P = []; let px = x, pz = z;
    for (let i = 0; i < 5; i++) { const y = i * h * .1, nx = px + (r() - .5) * .22, nz = pz + (r() - .5) * .22; const a = new T.Vector3(px, y, pz), b = new T.Vector3(nx, y + h * .1 + .03, nz), g = new T.CylinderGeometry(.16 - i * .017, .185 - i * .018, a.distanceTo(b), 10); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), b.clone().sub(a).normalize())); this.put(g, bark, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); px = nx; pz = nz; }
    for (let i = 0; i < 9; i++) { const a = i * 2.4, d = (.3 + r() * .7) * h * .27, y = h * (.56 + r() * .36); P.push([px + Math.cos(a) * d, y, pz + Math.sin(a) * d, h * (.13 + r() * .08)]); }
    const n = this.phone ? 700 : 1900, g = new T.PlaneGeometry(.17, .075), m = new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: .75 }), I = new T.InstancedMesh(g, m, n), o = new T.Object3D(), c = new T.Color(), A = new T.Color(c1), B = new T.Color(c2);
    for (let i = 0; i < n; i++) { const q = P[i % P.length], u = r() * 6.283, v = Math.acos(2 * r() - 1), R = q[3] * (.55 + .45 * r()) * 1.5; o.position.set(q[0] + Math.sin(v) * Math.cos(u) * R, q[1] + Math.cos(v) * R * .72, q[2] + Math.sin(v) * Math.sin(u) * R); o.rotation.set(r() * 3, r() * 6, r() * 3); o.scale.setScalar(.7 + r() * .8); o.updateMatrix(); I.setMatrixAt(i, o.matrix); I.setColorAt(i, c.copy(A).lerp(B, r() * .6 + (Math.cos(v) + 1) * .2)); }
    const u = { t: { value: 0 } }; m.onBeforeCompile = s => { s.uniforms.t = u.t; s.vertexShader = "uniform float t;\n" + s.vertexShader.replace("#include <project_vertex>", `vec4 mvPosition=vec4(transformed,1.);
#ifdef USE_INSTANCING
 mvPosition=instanceMatrix*mvPosition; mvPosition.xyz+=vec3(sin(t*1.1+mvPosition.y*2.+mvPosition.x),sin(t*1.7+mvPosition.x*3.)*.5,cos(t*.9+mvPosition.z*2.))*.022;
#endif
 mvPosition=modelViewMatrix*mvPosition; gl_Position=projectionMatrix*mvPosition;`); };
    I.castShadow = true; I.receiveShadow = true; I.frustumCulled = false; this.live.add(I); this.owned.push(g, m); this.tick(t => u.t.value = t); this.round(x, z, .35); this.shade(1.6, 1.6, x, z);
  }
  // blades that sway
  grass(n, inside, seed = 9, cols = [0x5d7a2e, 0xa3a957], hgt = .26) {
    if (this.phone) n = n * .4 | 0; const r = rnd(seed), g = new T.PlaneGeometry(.022, hgt, 1, 3); g.translate(0, hgt / 2, 0); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = p.getY(i) / hgt; p.setX(i, p.getX(i) * (1 - v * .9)); p.setZ(i, v * v * .07); } g.computeVertexNormals();
    const m = new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: .8 }), I = new T.InstancedMesh(g, m, n), o = new T.Object3D(), c = new T.Color(), A = new T.Color(cols[0]), B = new T.Color(cols[1]); for (let i = 0; i < n; i++) { const [x, z] = inside(r); o.position.set(x, 0, z); o.rotation.set(0, r() * 6.3, 0); o.scale.set(1, .5 + r() * .9, 1); o.updateMatrix(); I.setMatrixAt(i, o.matrix); I.setColorAt(i, c.copy(A).lerp(B, r())); }
    const u = { t: { value: 0 } }; m.onBeforeCompile = s => { s.uniforms.t = u.t; s.vertexShader = "uniform float t;\n" + s.vertexShader.replace("#include <begin_vertex>", "vec3 transformed=position; float gv=position.y*4.; transformed.x+=sin(t*1.6+instanceMatrix[3].x*1.7+instanceMatrix[3].z)*.05*gv*gv*.5;"); };
    I.receiveShadow = true; I.frustumCulled = false; this.live.add(I); this.owned.push(g, m); this.tick(t => u.t.value = t);
  }
  flame(x, y, z, s = 1) {
    const u = { t: { value: 0 } }, m = new T.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, vertexShader: "varying vec2 v; void main(){ v=uv; vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.); vec2 k=vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz)); vec4 up=viewMatrix*vec4(0.,1.,0.,0.); c.xyz+=vec3(position.x*k.x,0.,0.)+up.xyz*position.y*k.y; gl_Position=projectionMatrix*c; }",
      fragmentShader: "uniform float t; varying vec2 v; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);} void main(){ vec2 p=v; float w=(n(vec2(p.x*3.,p.y*2.5-t*1.9))-.5)*.5*p.y+(n(vec2(p.x*7.,p.y*5.-t*3.1))-.5)*.2*p.y; float x=(p.x-.5+w)*2.; float r=mix(.62,.02,pow(p.y,.8))*smoothstep(0.,.14,p.y+.05); float a=smoothstep(r,r*.25,abs(x))*smoothstep(1.,.5,p.y); vec3 c=mix(vec3(1.,.25,.04),vec3(1.,.86,.45),smoothstep(.2,.95,a*(1.15-p.y))); gl_FragColor=vec4(c*a*1.5,a);\n#include <colorspace_fragment>\n}" });
    const g = new T.PlaneGeometry(1, 1); g.translate(0, .5, 0); const f = new T.Mesh(g, m); f.position.set(x, y, z); f.scale.set(.5 * s, .8 * s, 1); this.live.add(f); this.owned.push(g, m); const o = Math.random() * 9; this.tick(t => u.t.value = t + o); return f;
  }
  // one row of people-free wainscot
  panels(x0, z0, x1, z1, h, mat) { const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(-(z1 - z0), x1 - x0), n = Math.max(1, Math.round(L / .75)); this.at(x0, 0, z0, a, () => { this.box(L, h, .04, mat, L / 2, h / 2, .14, { r: 0 }); this.box(L, .07, .09, mat, L / 2, h, .16); this.box(L, .14, .07, mat, L / 2, .07, .16); for (let i = 0; i < n; i++) { const w = L / n; this.box(w - .16, h - .42, .02, mat, w * (i + .5), h / 2 + .03, .17); } }); }

  finish() {
    const by = new Map(); for (const s of this.static) { const k = s.mat.uuid + s.shadow; (by.get(k) || by.set(k, []).get(k)).push(s); }
    for (const list of by.values()) { const geos = list.map(s => { const g = s.geo; for (const k of Object.keys(g.attributes)) if (!["position", "normal", "uv"].includes(k)) g.deleteAttribute(k); g.clearGroups?.(); return g; }); const g = T.mergeGeometries(geos); if (!g) { console.error("merge failed", list[0].mat.name); continue; } geos.forEach(x => x.dispose()); const m = new T.Mesh(g, list[0].mat); m.castShadow = list[0].shadow && !list[0].mat.transparent; m.receiveShadow = true; if (list[0].mat.transparent) m.renderOrder = 1; this.group.add(m); }
    this.static = []; return this.group;
  }
  dispose() { this.group.removeFromParent(); this.group.traverse(o => { o.geometry?.dispose(); if (o.isInstancedMesh) o.dispose(); if (o.isLight) o.shadow?.map?.dispose(); }); this.mats.forEach(m => m.dispose()); this.owned.forEach(o => o.dispose()); }
}
