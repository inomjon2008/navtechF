// navtech logosining 3D nusxasi: to'rtta bo'lak uchib kelib birikadi,
// sahifa pastga surilganda kamera katta diagonal bo'lakka kirib boradi.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Shape, ExtrudeGeometry, Mesh, MeshPhysicalMaterial,
  Color, Float32BufferAttribute, PMREMGenerator, BackSide, BoxGeometry, MeshBasicMaterial, DirectionalLight,
  LinearToneMapping, Vector3, MathUtils,
} from "three";

// Koordinatalar logo.png (416 x 416) dan olingan.
const PIECES = [
  { z: 0, from: [-7, 5, 3], d: "M25 38L150 38Q166 38 179 50L391 240Q405 253 405 272L405 360Q403 382 383 384Q372 384 362 375L16 70Q5 58 12 46Q17 38 25 38", a: [120, 40], b: [380, 380], ca: "#ff3a00", cb: "#ff7a00" },
  { z: 0, from: [6, 7, -2], d: "M294 11Q297 11 300 14L392 74Q405 84 405 102L405 250L300 158Q290 149 290 134L290 15Q290 11 294 11", a: [300, 20], b: [400, 250], ca: "#ff9a10", cb: "#ff4a00" },
  { z: 0, from: [-7, -5, -2], d: "M15 120L85 185Q107 207 107 240L107 411L26 347Q15 337 15 322L15 120", a: [20, 120], b: [100, 400], ca: "#ff3000", cb: "#ff9410" },
  { z: -0.14, from: [2, -8, 3], d: "M80 181L325 391Q326 395 322 395L230 395Q214 395 202 385L96 286L80 181", a: [110, 230], b: [300, 390], ca: "#d42600", cb: "#ff6a00" },
];
const S = 1 / 100;
const px = (x) => (x - 208) * S, py = (y) => (208 - y) * S;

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
  for (let i = 0; i < pos.count; i++) {
    const t = MathUtils.clamp(((pos.getX(i) - ax) * dx + (pos.getY(i) - ay) * dy) / l, 0, 1);
    c.copy(A).lerp(B, t);
    col.push(c.r, c.g, c.b);
  }
  geo.setAttribute("color", new Float32BufferAttribute(col, 3));
}

// Studiya yorug'ligi: qora xona va bir nechta yorug' panel.
function studio(renderer) {
  const room = new Scene();
  room.add(new Mesh(new BoxGeometry(20, 20, 20), new MeshBasicMaterial({ color: "#120602", side: BackSide })));
  const panel = (x, y, z, w, h, d, color, k) => {
    const m = new Mesh(new BoxGeometry(w, h, d), new MeshBasicMaterial({ color: new Color(color).multiplyScalar(k) }));
    m.position.set(x, y, z);
    room.add(m);
  };
  panel(0, 9, 2, 12, 0.2, 3, "#fff1e4", 9);
  panel(-9, 2, 3, 0.2, 10, 2, "#ffb073", 7);
  panel(9, -1, 4, 0.2, 8, 1.4, "#ffffff", 8);
  panel(0, 1, 9.5, 5, 0.5, 0.2, "#ffffff", 5);
  const gen = new PMREMGenerator(renderer);
  const env = gen.fromScene(room, 0.03).texture;
  gen.dispose();
  return env;
}

const ease = (t) => 1 - Math.pow(1 - t, 4);
const smooth = (a, b, t) => { const x = MathUtils.clamp((t - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };

export function start(canvas, { still = false } = {}) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.toneMapping = LinearToneMapping;
  renderer.toneMappingExposure = 1.12;
  const scene = new Scene();
  scene.environment = studio(renderer);
  const key = new DirectionalLight("#fff4ea", 2.1);
  key.position.set(-3, 5, 8);
  scene.add(key);
  const camera = new PerspectiveCamera(32, 1, 0.1, 60);
  const logo = new Group();
  scene.add(logo);
  const parts = PIECES.map((p, i) => {
    const geo = new ExtrudeGeometry(shapeOf(p.d), { depth: 0.5, bevelEnabled: true, bevelThickness: 0.045, bevelSize: 0.035, bevelOffset: -0.03, bevelSegments: 5, curveSegments: 20 });
    geo.translate(0, 0, -0.25);
    paint(geo, p);
    const m = new Mesh(geo, new MeshPhysicalMaterial({ vertexColors: true, roughness: 0.34, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.16, envMapIntensity: 0.95 }));
    m.userData = { from: new Vector3(...p.from), z: p.z, delay: i * 0.13 };
    logo.add(m);
    return m;
  });

  let w = 0, h = 0, wide = true, progress = 0, visible = true, raf = 0, t0 = performance.now(), burst = -10;
  const aim = { x: 0, y: 0 }, now = { x: 0, y: 0 }, spin = { v: 0, a: 0 };

  function resize() {
    const r = canvas.getBoundingClientRect();
    w = r.width; h = r.height; wide = w / h > 1;
    renderer.setPixelRatio(Math.min(devicePixelRatio, w < 700 ? 2 : 1.75));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (still) draw(performance.now());
  }

  function draw(ms) {
    const t = (ms - t0) / 1000;
    const p = progress, enter = smooth(0, 0.85, p);
    now.x += (aim.x - now.x) * 0.06; now.y += (aim.y - now.y) * 0.06;
    spin.a += spin.v; spin.v *= 0.94; if (Math.abs(spin.v) < 0.002) spin.a *= 0.94;
    for (const m of parts) {
      const k = still ? 1 : ease(MathUtils.clamp((t - 0.15 - m.userData.delay) / 1.25, 0, 1));
      const b = Math.max(0, 1 - (t - burst) / 1.5), out = (1 - k) + 0.13 * Math.sin(b * Math.PI) ;
      m.position.copy(m.userData.from).multiplyScalar(out);
      m.position.z += m.userData.z;
      m.rotation.set((1 - k) * 1.6, (1 - k) * -2.1, (1 - k) * 0.7);
    }
    const idle = still ? 0 : Math.sin(t * 0.55) * 0.1;
    logo.rotation.y = MathUtils.lerp(-0.5 + idle + now.x * 0.4, 0, enter) + spin.a;
    logo.rotation.x = MathUtils.lerp(0.16 + now.y * 0.22, 0, enter);
    // Keng ekranda logo o'ngda, telefonda tepada turadi.
    logo.position.set(MathUtils.lerp(wide ? Math.min(2.6, 1.25 * camera.aspect) : 0, 0, enter), MathUtils.lerp(wide ? 0.05 : 2.35, 0, enter), 0);
    const far = wide ? 9.6 : Math.max(12.5, 5.1 / camera.aspect * 1.85);
    camera.position.set(0, 0, MathUtils.lerp(far, 1.7, enter));
    renderer.render(scene, camera);
  }
  function loop(ms) { raf = 0; draw(ms); if (visible && !document.hidden) raf = requestAnimationFrame(loop); }
  const wake = () => { if (!still && !raf && visible && !document.hidden) raf = requestAnimationFrame(loop); };

  new ResizeObserver(resize).observe(canvas);
  resize();
  if (still) return { set() {} };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake(); }).observe(canvas);
  document.addEventListener("visibilitychange", wake);
  addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") { aim.x = e.clientX / innerWidth * 2 - 1; aim.y = e.clientY / innerHeight * 2 - 1; } }, { passive: true });
  let drag = null;
  canvas.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, moved: 0 }; });
  addEventListener("pointermove", (e) => { if (!drag) return; const d = e.clientX - drag.x; drag.x = e.clientX; drag.moved += Math.abs(d); spin.v = MathUtils.clamp(spin.v + d * 0.0022, -0.2, 0.2); }, { passive: true });
  addEventListener("pointerup", () => { if (drag && drag.moved < 6) burst = (performance.now() - t0) / 1000; drag = null; });
  addEventListener("pointercancel", () => { drag = null; });
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); canvas.dispatchEvent(new Event("fallback")); });
  wake();
  return { set(p) { progress = p; wake(); } };
}
