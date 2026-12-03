// مشهد الأوضة الـ 3D (three.js) — بيتحمّل على المتصفح بس
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export type SceneLook = { fabric: string; sheetHex: string; pillow: string; wall: string; wood: string };
export type View = "front" | "top" | "side";

const W = 1.9;
const L = 2.1;

function drape(s: number, half: number, r: number): [number, number] {
  const a = Math.abs(s), sg = Math.sign(s) || 1;
  if (a <= half) return [s, 0];
  const e = a - half, arc = (Math.PI / 2) * r;
  if (e < arc) { const t = e / r; return [sg * (half + r * Math.sin(t)), -r * (1 - Math.cos(t))]; }
  return [sg * (half + r), -r - (e - arc)];
}

function quiltGeometry() {
  const drop = 0.48, r = 0.09, qw = W + 0.04, ql = 1.55;
  const spanX = qw + 2 * ((Math.PI / 2) * r + drop), spanZ = ql + ((Math.PI / 2) * r + drop);
  const g = new THREE.PlaneGeometry(spanX, spanZ, 140, 120);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const sx = p.getX(i), sz = p.getY(i) + spanZ / 2 - ql / 2;
    const [x, yx] = drape(sx, qw / 2, r);
    const [z, yz] = sz < ql / 2 ? [sz, 0] : drape(sz, ql / 2, r);
    const y = Math.min(yx, yz) + Math.max(yx, yz) * 0.15;
    const top = y > -0.01 ? 1 : 0;
    const puff = top * 0.03 * Math.cos((x / qw) * Math.PI) * Math.cos((z / ql) * Math.PI * 0.5);
    const wr = 0.012 * Math.sin(x * 9 + z * 3) * Math.sin(z * 7) + (1 - top) * 0.008 * Math.sin(z * 11 + x * 2);
    p.setXYZ(i, x, y + puff + wr, z);
  }
  g.computeVertexNormals();
  return g;
}

function pillowGeometry(w: number, d: number, h: number) {
  const g = new THREE.SphereGeometry(1, 40, 20);
  const p = g.attributes.position;
  const sq = (v: number) => Math.sign(v) * Math.pow(Math.abs(v), 0.55);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    p.setXYZ(i, (sq(x) * w) / 2, ((y * h) / 2) * (1 - 0.35 * x * x), (sq(z) * d) / 2);
  }
  g.computeVertexNormals();
  return g;
}

export function createRoomScene(canvas: HTMLCanvasElement, onReady?: () => void) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
  const controls = new OrbitControls(camera, canvas);
  controls.target.set(0, 0.5, -0.1);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.maxPolarAngle = 1.45;
  controls.minDistance = 2.4;
  controls.maxDistance = 7;
  controls.autoRotate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  controls.autoRotateSpeed = 0.5;
  const stopAuto = () => (controls.autoRotate = false);
  canvas.addEventListener("pointerdown", stopAuto);

  // lights
  scene.add(new THREE.HemisphereLight("#fff6e6", "#b89a6e", 1.1));
  const sun = new THREE.DirectionalLight("#fff1d6", 2.3);
  sun.position.set(3, 5, 3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 });
  sun.shadow.bias = -0.0005;
  scene.add(sun);
  const fill = new THREE.DirectionalLight("#ffe2b0", 0.6);
  fill.position.set(-4, 2, 2);
  scene.add(fill);

  // room
  const add = <T extends THREE.Object3D>(o: T, cast = false, receive = false) => { o.castShadow = cast; o.receiveShadow = receive; scene.add(o); return o; };
  const floor = add(new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshStandardMaterial({ color: "#d9c3a0", roughness: 0.8 })), false, true);
  floor.rotation.x = -Math.PI / 2;
  const wallMat = new THREE.MeshStandardMaterial({ color: "#f3ead9", roughness: 1 });
  add(new THREE.Mesh(new THREE.PlaneGeometry(30, 10), wallMat), false, true).position.set(0, 5, -1.55);
  const gold = new THREE.MeshStandardMaterial({ color: "#c99632", metalness: 0.8, roughness: 0.35 });
  add(new THREE.Mesh(new RoundedBoxGeometry(3.6, 0.02, 2.4, 2, 0.08), new THREE.MeshStandardMaterial({ color: "#efe3cc", roughness: 1 })), false, true).position.set(0, 0.01, 0.9);
  const curtainMat = new THREE.MeshStandardMaterial({ color: "#f6efe2", roughness: 1, side: THREE.DoubleSide });
  for (const x of [-3.1, 3.1]) {
    const g = new THREE.PlaneGeometry(0.9, 3.4, 40, 1);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, 0.05 * Math.sin(p.getX(i) * 22));
    g.computeVertexNormals();
    add(new THREE.Mesh(g, curtainMat)).position.set(x, 1.7, -1.48);
  }

  // bed
  const woodMat = new THREE.MeshStandardMaterial({ color: "#e9dcc4", roughness: 0.9 });
  add(new THREE.Mesh(new RoundedBoxGeometry(W + 0.12, 0.32, L + 0.1, 3, 0.04), woodMat), true, true).position.set(0, 0.2, 0);
  add(new THREE.Mesh(new RoundedBoxGeometry(W + 0.3, 1.35, 0.16, 6, 0.07), woodMat), true).position.set(0, 0.95, -L / 2 - 0.06);
  add(new THREE.Mesh(new THREE.BoxGeometry(W + 0.32, 0.02, 0.17), gold)).position.set(0, 1.63, -L / 2 - 0.06);
  const tuft = new THREE.MeshStandardMaterial({ color: "#000", transparent: true, opacity: 0.12 });
  const tuftGeo = new THREE.SphereGeometry(0.018, 8, 6);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) {
    const x = -0.9 + c * 0.3 + (r % 2) * 0.15;
    if (x < 1) add(new THREE.Mesh(tuftGeo, tuft)).position.set(x, 0.95 + r * 0.25, -L / 2 + 0.03);
  }
  const sheetMat = new THREE.MeshStandardMaterial({ color: "#fbf9f4", roughness: 0.95 });
  add(new THREE.Mesh(new RoundedBoxGeometry(W, 0.24, L, 4, 0.06), sheetMat), true).position.set(0, 0.48, 0);

  const quiltMat = new THREE.MeshPhysicalMaterial({ bumpScale: 0.7, roughness: 0.78, sheen: 0.35, sheenRoughness: 0.5, sheenColor: new THREE.Color("#fff"), side: THREE.DoubleSide });
  add(new THREE.Mesh(quiltGeometry(), quiltMat), true, true).position.set(0, 0.615, 0.25);
  add(new THREE.Mesh(new RoundedBoxGeometry(W + 0.06, 0.06, 0.26, 4, 0.03), quiltMat), true).position.set(0, 0.64, -0.5);

  const fronts: THREE.Mesh<THREE.BufferGeometry, THREE.Material>[] = [];
  const backGeo = pillowGeometry(0.8, 0.5, 0.2), frontGeo = pillowGeometry(0.72, 0.46, 0.17);
  for (const x of [-0.45, 0.45]) {
    const b = add(new THREE.Mesh(backGeo, sheetMat), true);
    b.position.set(x, 0.72, -0.82); b.rotation.x = -0.9;
    const f = add(new THREE.Mesh<THREE.BufferGeometry, THREE.Material>(frontGeo, quiltMat), true);
    f.position.set(x, 0.7, -0.6); f.rotation.x = -0.75;
    fronts.push(f);
  }
  const cushion = add(new THREE.Mesh<THREE.BufferGeometry, THREE.Material>(pillowGeometry(0.38, 0.38, 0.13), quiltMat), true);
  cushion.position.set(0, 0.72, -0.38); cushion.rotation.x = -0.6;

  // nightstands + lamps
  const shadeMat = new THREE.MeshStandardMaterial({ color: "#fff4dc", emissive: "#ffd98a", emissiveIntensity: 0.6, side: THREE.DoubleSide });
  for (const x of [-1.55, 1.55]) {
    add(new THREE.Mesh(new RoundedBoxGeometry(0.55, 0.55, 0.45, 3, 0.03), woodMat), true, true).position.set(x, 0.275, -0.85);
    add(new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.015, 0.015), gold)).position.set(x, 0.38, -0.62);
    add(new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.05, 0.4, 16), gold)).position.set(x, 0.75, -0.88);
    add(new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.17, 0.2, 32, 1, true), shadeMat)).position.set(x, 1.0, -0.88);
    const pl = new THREE.PointLight("#ffcf7a", 1.2, 3, 1.6);
    pl.position.set(x, 0.95, -0.85);
    scene.add(pl);
  }

  // textures
  const loader = new THREE.TextureLoader();
  const cache = new Map<string, THREE.Texture>();
  const fabric = (id: string) => {
    let t = cache.get(id);
    if (!t) {
      t = loader.load(`/3d/fabric/${id}.jpg`, () => onReady?.());
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(1.3, 1.3);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      cache.set(id, t);
    }
    return t;
  };

  function setLook(l: SceneLook) {
    const t = fabric(l.fabric);
    quiltMat.map = t; quiltMat.bumpMap = t; quiltMat.needsUpdate = true;
    sheetMat.color.set(l.sheetHex);
    for (const f of fronts) f.material = l.pillow === "sheet" ? sheetMat : quiltMat;
    cushion.material = l.pillow === "same" ? quiltMat : sheetMat;
    wallMat.color.set(l.wall);
    woodMat.color.set(l.wood);
    scene.background = new THREE.Color(l.wall);
    scene.fog = new THREE.Fog(l.wall, 9, 18);
  }

  function setView(v: View) {
    controls.autoRotate = false;
    const dist = camera.position.distanceTo(controls.target);
    const [az, el] = v === "top" ? [0.35, 1.2] : v === "side" ? [1.25, 0.3] : [0.6, 0.42];
    camera.position.set(Math.sin(az) * Math.cos(el) * dist, controls.target.y + Math.sin(el) * dist, Math.cos(az) * Math.cos(el) * dist);
  }

  function resize() {
    const r = canvas.getBoundingClientRect();
    if (!r.width) return;
    renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / r.height;
    camera.updateProjectionMatrix();
  }
  {
    const r = canvas.getBoundingClientRect();
    const dist = r.width < 500 ? 5.2 : 5.7;
    const az = 0.6, el = 0.42;
    camera.position.set(Math.sin(az) * Math.cos(el) * dist, 0.5 + Math.sin(el) * dist, Math.cos(az) * Math.cos(el) * dist);
  }
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  // render only while visible
  let visible = true;
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
  io.observe(canvas);
  renderer.setAnimationLoop(() => {
    if (!visible) return;
    controls.update();
    renderer.render(scene, camera);
  });

  return {
    setLook,
    setView,
    spin: () => (controls.autoRotate = !controls.autoRotate),
    snapshot: () => { renderer.render(scene, camera); return canvas.toDataURL("image/jpeg", 0.92); },
    dispose() {
      renderer.setAnimationLoop(null);
      ro.disconnect(); io.disconnect();
      canvas.removeEventListener("pointerdown", stopAuto);
      controls.dispose();
      cache.forEach((t) => t.dispose());
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
        }
      });
      renderer.dispose();
    },
  };
}

export type RoomScene = ReturnType<typeof createRoomScene>;
