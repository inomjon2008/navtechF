// navtech logosi: haqiqiy 3D. To‘rt bo‘lak surganda ajraladi, har biri bitta xizmat, oxirida birikadi.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Shape, ExtrudeGeometry, Mesh, MeshPhysicalMaterial, Color, Float32BufferAttribute,
  PMREMGenerator, BackSide, BoxGeometry, MeshBasicMaterial, DirectionalLight, LinearToneMapping, MathUtils,
} from "three";

// Koordinatalar logo.png (416 x 416) dan
const PIECES = [
  { z: 0, d: "M25 38L150 38Q166 38 179 50L391 240Q405 253 405 272L405 360Q403 382 383 384Q372 384 362 375L16 70Q5 58 12 46Q17 38 25 38", a: [120, 40], b: [380, 380], ca: "#ff3d00", cb: "#ff8000", from: [-7, 5, 3] },
  { z: 0, d: "M294 11Q297 11 300 14L392 74Q405 84 405 102L405 250L300 158Q290 149 290 134L290 15Q290 11 294 11", a: [300, 20], b: [400, 250], ca: "#ff9a10", cb: "#ff4a00", from: [6, 7, -2] },
  { z: 0, d: "M15 120L85 185Q107 207 107 240L107 411L26 347Q15 337 15 322L15 120", a: [20, 120], b: [100, 400], ca: "#ff3600", cb: "#ff9410", from: [-7, -5, -2] },
  { z: -0.16, d: "M80 181L325 391Q326 395 322 395L230 395Q214 395 202 385L96 286L80 181", a: [110, 230], b: [300, 390], ca: "#dc2c00", cb: "#ff6a00", from: [2, -8, 3] },
];
const px = (x) => (x - 208) / 100, py = (y) => (208 - y) / 100;
const { lerp, clamp } = MathUtils;
const smooth = (a, b, t) => { const x = clamp((t - a) / (b - a), 0, 1); return x * x * x * (x * (x * 6 - 15) + 10); };

function shapeOf(d) {
  const s = new Shape();
  for (const [, c, args] of d.matchAll(/([MLQ])([^MLQ]+)/g)) {
    const n = args.trim().split(/[\s,]+/).map(Number);
    if (c === "M") s.moveTo(px(n[0]), py(n[1]));
    if (c === "L") s.lineTo(px(n[0]), py(n[1]));
    if (c === "Q") s.quadraticCurveTo(px(n[0]), py(n[1]), px(n[2]), py(n[3]));
  }
  return s;
}
function paint(geo, p) {
  const pos = geo.attributes.position, col = [], A = new Color(p.ca), B = new Color(p.cb), c = new Color();
  const ax = px(p.a[0]), ay = py(p.a[1]), dx = px(p.b[0]) - ax, dy = py(p.b[1]) - ay, l = dx * dx + dy * dy;
  for (let i = 0; i < pos.count; i++) { c.copy(A).lerp(B, clamp(((pos.getX(i) - ax) * dx + (pos.getY(i) - ay) * dy) / l, 0, 1)); col.push(c.r, c.g, c.b); }
  geo.setAttribute("color", new Float32BufferAttribute(col, 3));
}
// Oq studiya: katta yumshoq yorug‘lik va chetlarda to‘q chiziqlar
function studio(renderer) {
  const room = new Scene();
  room.add(new Mesh(new BoxGeometry(24, 24, 24), new MeshBasicMaterial({ color: "#8d8580", side: BackSide })));
  const panel = (x, y, z, w, h, d, color, k) => { const m = new Mesh(new BoxGeometry(w, h, d), new MeshBasicMaterial({ color: new Color(color).multiplyScalar(k) })); m.position.set(x, y, z); room.add(m); };
  panel(0, 11, 2, 16, .2, 7, "#fff", 7);
  panel(-11, 2, 4, .2, 12, 4, "#fff", 6);
  panel(11, 1, 5, .2, 12, 2, "#fff", 9);
  panel(3, 3, 11.5, 7, 1.2, .2, "#fff", 5);
  panel(-5, -3, 11.5, 2, 9, .2, "#1a1a1a", 1);
  panel(0, -11, 0, 20, .2, 20, "#ffd9c4", 1);
  const gen = new PMREMGenerator(renderer), env = gen.fromScene(room, .035).texture;
  gen.dispose();
  return env;
}

export function start(canvas, { still = false } = {}) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.toneMapping = LinearToneMapping;
  renderer.toneMappingExposure = 1;
  const scene = new Scene(), camera = new PerspectiveCamera(30, 1, .1, 80), logo = new Group();
  scene.environment = studio(renderer);
  const key = new DirectionalLight("#fff4ea", 2);
  key.position.set(-4, 6, 8);
  scene.add(key, logo);
  const parts = PIECES.map((p, i) => {
    const geo = new ExtrudeGeometry(shapeOf(p.d), { depth: .62, bevelEnabled: true, bevelThickness: .06, bevelSize: .05, bevelOffset: -.045, bevelSegments: 8, curveSegments: 28 });
    geo.translate(0, 0, -.31);
    paint(geo, p);
    geo.computeBoundingBox();
    const b = geo.boundingBox, cx = (b.min.x + b.max.x) / 2, cy = (b.min.y + b.max.y) / 2;
    geo.translate(-cx, -cy, 0);
    const m = new Mesh(geo, new MeshPhysicalMaterial({ vertexColors: true, roughness: .38, metalness: .08, clearcoat: .9, clearcoatRoughness: .1, envMapIntensity: .5 }));
    m.userData = { home: [cx, cy, p.z], from: p.from, delay: i * .13, big: 2.5 / Math.max(b.max.x - b.min.x, b.max.y - b.min.y) };
    logo.add(m);
    return m;
  });

  let wide = true, progress = 0, visible = true, raf = 0, w = 0, h = 0;
  const t0 = performance.now(), aim = { x: 0, y: 0 }, now = { x: 0, y: 0 };
  let eased = 0;

  // Logo matn tagida qolgan bo‘sh joyga sig‘adi, matn ustiga chiqmaydi
  let past = [0, 0];
  function joy(k, max, rx, ry) {
    const birlik = (2 * camera.position.z * Math.tan(MathUtils.degToRad(15))) / (h || 1), top = past[k] + 22, bosh = Math.max(120, h * .965 - top);
    const s = Math.min(max, (bosh * birlik) / 4.35, (w * .86 * birlik) / 4.1);
    return [(h / 2 - top - bosh / 2) * birlik, 0, rx, ry, s];
  }
  // Har bosqichdagi holat. 0: bosh sahifa, 1-4: bo‘laklar, 5: yig‘ilgan tizim
  function group(s) {
    if (s === 0) return [0, ...joy(0, .8, .1, -.46)];
    if (s === 5) return [0, ...joy(1, .9, .02, 0)];
    return [0, 0, 0, 0, 0, 1];
  }
  function pose(i, s) {
    const u = parts[i].userData;
    if (s === 0 || s === 5) return [...u.home, 0, 0, 0, 1];
    const k = s - 1;
    if (i === k) return wide ? [1.95, 0, .6, .22, -.62, .1, u.big * 1.28] : [0, -1.35, .4, .22, -.62, .1, u.big * 1.06];
    const side = i < k ? 1 : -1; // o‘tganlar tepaga, kelayotganlar pastdan
    return wide ? [2.6 + (i - k) * .5, side * 5.6, -1.5, side * 1.1, side * -1.2, .6, u.big] : [(i - k) * .4, side * 8 - 1, -1.5, side * 1.1, side * -1.2, .6, u.big];
  }

  function resize() {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    w = r.width; h = r.height; wide = w / h > .95;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = wide ? Math.max(10.4, 13.6 / camera.aspect) : Math.max(15.5, 8.4 / camera.aspect);
    camera.updateProjectionMatrix();
    draw(performance.now());
  }
  function draw(ms) {
    const t = (ms - t0) / 1000;
    now.x += (aim.x - now.x) * .06; now.y += (aim.y - now.y) * .06;
    eased = still ? progress : eased + (progress - eased) * .14;
    const q = clamp(eased, 0, 1) * 5, s = Math.min(4, Math.floor(q)), f = smooth(.22, .98, q - s);
    const A = group(s), B = group(s + 1), g = A.map((a, i) => lerp(a, B[i], f));
    const idle = still ? 0 : Math.sin(t * .6);
    logo.position.set(g[0], g[1] + idle * .035, g[2]);
    logo.rotation.set(g[3] + now.y * .14, g[4] + now.x * .26 + idle * .05, 0);
    logo.scale.setScalar(g[5]);
    parts.forEach((m, i) => {
      const a = pose(i, s), b = pose(i, s + 1), v = a.map((x, j) => lerp(x, b[j], f)), u = m.userData;
      const k = still ? 0 : Math.pow(1 - clamp((t - .1 - u.delay) / 1.5, 0, 1), 4); // birinchi ochilishda uchib keladi
      const solo = i === Math.round(q) - 1 && q > .5 && q < 4.5 ? 1 : 0;
      m.position.set(v[0] + u.from[0] * k, v[1] + u.from[1] * k, v[2] + u.from[2] * k);
      m.rotation.set(v[3] + k * 1.6, v[4] - k * 2.1 + (still ? 0 : solo * Math.sin(t * .5) * .16), v[5] + k * .7);
      m.scale.setScalar(v[6]);
    });
    renderer.render(scene, camera);
  }
  const loop = (ms) => { raf = 0; draw(ms); wake(); };
  const wake = () => { if (!still && !raf && visible && !document.hidden) raf = requestAnimationFrame(loop); };
  const ro = new ResizeObserver(resize), io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake(); });
  const move = (e) => { if (e.pointerType === "mouse") { aim.x = e.clientX / innerWidth * 2 - 1; aim.y = e.clientY / innerHeight * 2 - 1; } };
  ro.observe(canvas); io.observe(canvas);
  addEventListener("pointermove", move, { passive: true });
  document.addEventListener("visibilitychange", wake);
  resize(); wake();
  return {
    joy(a) { past = a; if (still) draw(0); },
    set(p) { progress = p; still ? draw(0) : wake(); },
    stop() { cancelAnimationFrame(raf); visible = false; ro.disconnect(); io.disconnect(); removeEventListener("pointermove", move); document.removeEventListener("visibilitychange", wake); renderer.dispose(); },
  };
}
