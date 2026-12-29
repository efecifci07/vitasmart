import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export const stationIds = ["bed", "monitor", "cabinet", "sink", "desk", "chairs", "scale"] as const;
export type StationId = (typeof stationIds)[number];
export type View = "angle" | "top";

type Options = {
  canvas: HTMLCanvasElement;
  reducedMotion: boolean;
  onPick: (id: StationId | null) => void;
  /** Her karede işaretçi düğmelerinin ekrandaki yerini bildirir. */
  onProject: (id: StationId, x: number, y: number) => void;
};

/** Stil rehberi renkleri ve birkaç nötr ton. */
const color = {
  brand: "#0d9488", dark: "#115e59", mint: "#ccfbf1", soft: "#f0fdfa", ink: "#0f172a", accent: "#f59e0b",
  white: "#ffffff", floor: "#d9efea", metal: "#a3b1bf", wood: "#d9b48a", skin: "#e3ab84", skin2: "#8d5a3b", glass: "#a8dcef",
};

/** İşaretçinin duracağı nokta (metre) ve seçim halkasının yarıçapı. */
const stations: Record<StationId, { at: [number, number, number]; ring: number }> = {
  bed: { at: [-1.7, 1.15, -1.3], ring: 1.2 },
  monitor: { at: [-0.45, 1.6, -2], ring: 0.5 },
  cabinet: { at: [0.95, 1.65, -2.25], ring: 0.8 },
  sink: { at: [2.6, 1.4, -2.2], ring: 0.65 },
  desk: { at: [1.5, 1.25, 0.35], ring: 1.15 },
  chairs: { at: [1.5, 1.15, 1.85], ring: 0.85 },
  scale: { at: [-2.85, 1.65, 0.75], ring: 0.55 },
};

const materials = new Map<string, THREE.MeshStandardMaterial>();
function mat(hex: string, roughness = 0.75) {
  const key = hex + roughness;
  if (!materials.has(key)) materials.set(key, new THREE.MeshStandardMaterial({ color: hex, roughness }));
  return materials.get(key)!;
}

type Vec = [number, number, number];

function add(parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, position: Vec, rotation: Vec = [0, 0, 0]) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...position);
  mesh.rotation.set(...rotation);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
const box = (parent: THREE.Object3D, size: Vec, hex: string, position: Vec, radius = 0.03, rotation?: Vec) =>
  add(parent, new RoundedBoxGeometry(...size, 3, Math.min(radius, Math.min(...size) / 2.01)), mat(hex), position, rotation);
const cylinder = (parent: THREE.Object3D, radius: number, height: number, hex: string, position: Vec, rotation?: Vec) =>
  add(parent, new THREE.CylinderGeometry(radius, radius, height, 24), mat(hex, 0.5), position, rotation);
const capsule = (parent: THREE.Object3D, radius: number, length: number, hex: string, position: Vec, rotation?: Vec) =>
  add(parent, new THREE.CapsuleGeometry(radius, length, 6, 16), mat(hex), position, rotation);
const sphere = (parent: THREE.Object3D, radius: number, hex: string, position: Vec) =>
  add(parent, new THREE.SphereGeometry(radius, 24, 16), mat(hex), position);

function buildShell(room: THREE.Group) {
  box(room, [7.2, 0.2, 5.6], color.dark, [0, -0.13, 0], 0.06);
  box(room, [6.9, 0.06, 5.3], color.floor, [0, 0, 0], 0.01);
  const grid = new THREE.GridHelper(6.6, 11, "#bfe0d9", "#bfe0d9");
  grid.scale.z = 5 / 6.6;
  grid.position.y = 0.033;
  room.add(grid);

  // Arka ve sol duvar tam, ön ve sağ taraf açık: içerisi kuş bakışı görünsün
  box(room, [7.2, 1.7, 0.14], color.soft, [0, 0.82, -2.73], 0.02);
  box(room, [0.14, 1.7, 5.6], color.soft, [-3.53, 0.82, 0], 0.02);
  box(room, [7.24, 0.07, 0.2], color.brand, [0, 1.7, -2.73]);
  box(room, [0.2, 0.07, 5.64], color.brand, [-3.53, 1.7, 0]);

  // Pencere, kapı ve duvar panosu
  box(room, [0.06, 0.95, 1.7], color.white, [-3.45, 0.98, -1.2]);
  box(room, [0.08, 0.8, 0.72], color.glass, [-3.44, 0.98, -1.6], 0.01);
  box(room, [0.08, 0.8, 0.72], color.glass, [-3.44, 0.98, -0.8], 0.01);
  box(room, [0.08, 1.55, 0.95], color.brand, [-3.45, 0.8, 2.05]);
  sphere(room, 0.045, color.accent, [-3.38, 0.78, 1.7]);
  box(room, [0.62, 0.62, 0.05], color.brand, [-2.85, 1.1, -2.64]);
  box(room, [0.36, 0.11, 0.05], color.white, [-2.85, 1.1, -2.61], 0.01);
  box(room, [0.11, 0.36, 0.05], color.white, [-2.85, 1.1, -2.61], 0.01);

  // Halı ve bitki
  add(room, new THREE.CylinderGeometry(1.65, 1.65, 0.02, 48), mat(color.mint), [1.5, 0.045, 0.9]).castShadow = false;
  const plant = new THREE.Group();
  plant.position.set(-2.95, 0, -2.2);
  add(plant, new THREE.CylinderGeometry(0.2, 0.14, 0.34, 20), mat(color.accent), [0, 0.2, 0]);
  for (let i = 0; i < 9; i++) {
    const leaf = add(plant, new THREE.SphereGeometry(0.2, 12, 8), mat(i % 2 ? color.brand : color.dark), [Math.sin(i * 2.4) * 0.17, 0.58 + (i % 3) * 0.13, Math.cos(i * 2.4) * 0.17], [0.5 * Math.cos(i), 0, 0.5 * Math.sin(i)]);
    leaf.scale.set(0.42, 1.15, 0.42);
  }
  room.add(plant);
}

function buildBed(g: THREE.Group) {
  g.position.set(-1.7, 0, -1.4);
  box(g, [0.86, 0.34, 1.9], color.dark, [0, 0.22, 0], 0.05);
  box(g, [0.96, 0.16, 2.1], color.brand, [0, 0.47, 0], 0.07);
  box(g, [0.62, 0.12, 0.38], color.white, [0, 0.6, -0.78], 0.06);
  box(g, [0.34, 0.14, 0.5], color.mint, [0.95, 0.07, 0.55], 0.04);

  // Uzanan hasta ve örtü
  sphere(g, 0.15, color.skin2, [0, 0.76, -0.74]);
  add(g, new THREE.SphereGeometry(0.158, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), mat(color.ink), [0, 0.76, -0.77], [-0.9, 0, 0]);
  const chest = capsule(g, 0.19, 0.36, color.glass, [0, 0.67, -0.27], [Math.PI / 2, 0, 0]);
  capsule(g, 0.06, 0.42, color.skin2, [-0.27, 0.62, -0.2], [Math.PI / 2, 0, 0]);
  capsule(g, 0.06, 0.42, color.skin2, [0.27, 0.62, -0.2], [Math.PI / 2, 0, 0]);
  box(g, [0.78, 0.22, 1.02], color.white, [0, 0.63, 0.42], 0.1);
  box(g, [0.8, 0.235, 0.12], color.mint, [0, 0.63, -0.06], 0.05);
  return chest;
}

function buildMonitor(g: THREE.Group) {
  g.position.set(-0.45, 0, -2.05);
  cylinder(g, 0.24, 0.05, color.metal, [0, 0.07, 0]);
  cylinder(g, 0.03, 1, color.metal, [0, 0.55, 0]);
  box(g, [0.34, 0.05, 0.28], color.white, [0, 0.62, 0.05]);
  const head = new THREE.Group();
  head.position.set(0, 1.16, 0.02);
  head.rotation.x = -0.35;
  box(head, [0.68, 0.48, 0.09], color.ink, [0, 0, 0], 0.04);

  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 176;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.4), new THREE.MeshBasicMaterial({ map: texture }));
  screen.position.z = 0.047;
  head.add(screen);
  g.add(head);

  const ctx = canvas.getContext("2d")!;
  const beat = (t: number) => {
    const p = ((t % 1) + 1) % 1;
    if (p < 0.08) return Math.sin((p / 0.08) * Math.PI) * 8;
    if (p < 0.16) return 0;
    if (p < 0.2) return -10;
    if (p < 0.26) return 46;
    if (p < 0.31) return -18;
    if (p < 0.5) return Math.sin(((p - 0.31) / 0.19) * Math.PI) * 11;
    return 0;
  };
  return (time: number) => {
    ctx.fillStyle = "#07111f";
    ctx.fillRect(0, 0, 256, 176);
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#2dd4bf";
    ctx.beginPath();
    for (let x = 0; x <= 170; x += 3) ctx.lineTo(x, 74 - beat(x / 85 + time));
    ctx.stroke();
    ctx.strokeStyle = color.accent;
    ctx.beginPath();
    for (let x = 0; x <= 170; x += 4) ctx.lineTo(x, 136 - Math.sin(x / 14 + time * 5) * 13);
    ctx.stroke();
    ctx.font = "bold 38px sans-serif";
    ctx.fillStyle = "#2dd4bf";
    ctx.fillText("72", 190, 78);
    ctx.fillStyle = color.accent;
    ctx.fillText("98", 190, 148);
    texture.needsUpdate = true;
  };
}

function buildCabinet(g: THREE.Group) {
  g.position.set(0.95, 0, -2.4);
  box(g, [1.35, 1.42, 0.46], color.white, [0, 0.74, 0], 0.04);
  for (const x of [-0.33, 0.33]) {
    box(g, [0.6, 0.72, 0.03], color.glass, [x, 1.02, 0.235], 0.01);
    box(g, [0.6, 0.5, 0.03], color.brand, [x, 0.34, 0.235], 0.02);
    box(g, [0.18, 0.03, 0.04], color.white, [x, 0.5, 0.26], 0.01);
  }
  [color.accent, color.brand, color.dark, color.accent, color.brand].forEach((hex, i) =>
    cylinder(g, 0.055, 0.16, hex, [-0.5 + i * 0.25, 1.53, 0.02]));
}

function buildSink(g: THREE.Group) {
  g.position.set(2.6, 0, -2.35);
  box(g, [1.1, 0.74, 0.56], color.brand, [0, 0.4, 0], 0.04);
  box(g, [1.18, 0.08, 0.64], color.white, [0, 0.8, 0.02], 0.03);
  cylinder(g, 0.21, 0.02, color.metal, [-0.12, 0.845, 0.04]);
  cylinder(g, 0.165, 0.025, color.glass, [-0.12, 0.848, 0.04]);
  cylinder(g, 0.022, 0.24, color.metal, [-0.12, 0.95, -0.2]);
  cylinder(g, 0.022, 0.2, color.metal, [-0.12, 1.06, -0.11], [Math.PI / 2, 0, 0]);
  cylinder(g, 0.055, 0.17, color.accent, [0.36, 0.93, 0.02]);
  box(g, [0.3, 0.2, 0.12], color.white, [0.36, 1.3, -0.24]);
  box(g, [0.5, 0.42, 0.03], color.glass, [-0.12, 1.4, -0.29], 0.02);
}

function buildDoctor(parent: THREE.Group) {
  const g = new THREE.Group();
  g.position.set(0, 0, -0.62);
  // Sandalye
  cylinder(g, 0.25, 0.04, color.ink, [0, 0.07, 0]);
  cylinder(g, 0.035, 0.36, color.metal, [0, 0.25, 0]);
  box(g, [0.5, 0.09, 0.48], color.ink, [0, 0.46, 0], 0.04);
  box(g, [0.46, 0.55, 0.08], color.ink, [0, 0.8, -0.25], 0.04);
  // Doktor
  const body = new THREE.Group();
  capsule(body, 0.2, 0.3, color.white, [0, 0.8, 0]);
  box(body, [0.1, 0.3, 0.02], color.glass, [0, 0.9, 0.195], 0.01);
  for (const x of [-1, 1]) {
    capsule(body, 0.065, 0.24, color.white, [x * 0.25, 0.86, 0.08], [0.6, 0, x * 0.12]);
    capsule(body, 0.055, 0.2, color.white, [x * 0.2, 0.76, 0.28], [1.45, 0, x * -0.25]);
    sphere(body, 0.06, color.skin, [x * 0.16, 0.77, 0.43]);
  }
  add(body, new THREE.TorusGeometry(0.13, 0.016, 8, 28), mat(color.ink), [0, 1.05, 0.04], [1.15, 0, 0]);
  const head = new THREE.Group();
  head.position.y = 1.26;
  sphere(head, 0.155, color.skin, [0, 0, 0]);
  add(head, new THREE.SphereGeometry(0.168, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.52), mat(color.ink), [0, 0.015, -0.018], [-0.35, 0, 0]);
  body.add(head);
  g.add(body);
  parent.add(g);
  return head;
}

function buildDesk(g: THREE.Group) {
  g.position.set(1.5, 0, 0.55);
  box(g, [2, 0.07, 0.86], color.wood, [0, 0.74, 0], 0.03);
  box(g, [0.46, 0.66, 0.72], color.white, [0.7, 0.37, 0], 0.03);
  box(g, [0.06, 0.68, 0.72], color.white, [-0.92, 0.37, 0], 0.02);
  box(g, [1.3, 0.4, 0.04], color.white, [-0.22, 0.5, 0.33], 0.02);
  // Bilgisayar, klavye, reçete, kupa
  box(g, [0.62, 0.4, 0.04], color.ink, [0.42, 1.06, 0.12], 0.02, [0, 0.25, 0]);
  cylinder(g, 0.025, 0.14, color.metal, [0.42, 0.83, 0.14]);
  cylinder(g, 0.12, 0.02, color.metal, [0.42, 0.785, 0.14]);
  box(g, [0.42, 0.02, 0.15], color.white, [0.05, 0.785, -0.2], 0.01);
  box(g, [0.28, 0.015, 0.38], color.white, [-0.55, 0.785, 0.02], 0.004, [0, 0.2, 0]);
  box(g, [0.18, 0.018, 0.025], color.brand, [-0.57, 0.796, -0.09], 0.004, [0, 0.2, 0]);
  cylinder(g, 0.05, 0.1, color.accent, [-0.85, 0.83, -0.25]);
  return buildDoctor(g);
}

function buildChairs(g: THREE.Group) {
  g.position.set(1.5, 0, 1.9);
  for (const x of [-0.45, 0.45]) {
    box(g, [0.56, 0.12, 0.52], color.brand, [x, 0.44, 0], 0.05);
    box(g, [0.56, 0.5, 0.1], color.brand, [x, 0.72, 0.25], 0.05, [0.12, 0, 0]);
    for (const [dx, dz] of [[-0.21, -0.19], [0.21, -0.19], [-0.21, 0.19], [0.21, 0.19]]) cylinder(g, 0.02, 0.38, color.ink, [x + dx, 0.22, dz]);
  }
}

function buildScale(g: THREE.Group) {
  g.position.set(-2.95, 0, 0.75);
  box(g, [0.5, 0.09, 0.5], color.ink, [0.08, 0.08, 0], 0.03);
  box(g, [0.4, 0.02, 0.4], color.metal, [0.1, 0.13, 0], 0.01);
  box(g, [0.07, 1.35, 0.12], color.white, [-0.2, 0.75, 0], 0.02);
  for (let i = 0; i < 8; i++) box(g, [0.015, 0.012, i % 2 ? 0.05 : 0.09], color.ink, [-0.16, 0.35 + i * 0.13, 0], 0.003);
  box(g, [0.34, 0.04, 0.1], color.accent, [-0.02, 1.22, 0], 0.015);
  box(g, [0.08, 0.16, 0.24], color.brand, [-0.17, 1.48, 0], 0.02);
}

/** Kurulumu parçalara böler; arada tarayıcı kullanıcıya yanıt verebilir. */
const pause = () => new Promise<void>((resolve) => setTimeout(resolve));

export async function createExamRoom({ canvas, reducedMotion, onPick, onProject }: Options) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  // Eşyalar yer değiştirmediği için gölgeler bir kez hesaplanır
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  const smallScreen = window.matchMedia("(max-width: 47.99rem)").matches;

  await pause();

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 80);
  scene.add(new THREE.HemisphereLight("#ffffff", "#b5d8d1", 2));
  const sun = new THREE.DirectionalLight("#fff4e0", 2.4);
  sun.position.set(3.5, 9, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(smallScreen ? 1024 : 1536);
  sun.shadow.radius = 4;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -5.5, right: 5.5, top: 5.5, bottom: -5.5, far: 22 });
  scene.add(sun);

  const room = new THREE.Group();
  scene.add(room);
  buildShell(room);
  await pause();

  const groups = {} as Record<StationId, THREE.Group>;
  for (const id of stationIds) {
    groups[id] = new THREE.Group();
    groups[id].userData.station = id;
    room.add(groups[id]);
  }
  const chest = buildBed(groups.bed);
  const drawScreen = buildMonitor(groups.monitor);
  await pause();
  buildCabinet(groups.cabinet);
  buildSink(groups.sink);
  await pause();
  const doctorHead = buildDesk(groups.desk);
  await pause();
  buildChairs(groups.chairs);
  buildScale(groups.scale);
  drawScreen(0);
  await pause();

  // Seçilen bölümün altında yanan halka
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.93, 1, 64),
    new THREE.MeshBasicMaterial({ color: color.accent, transparent: true, side: THREE.DoubleSide, depthWrite: false }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.07;
  ring.visible = false;
  room.add(ring);

  const controls = new OrbitControls(camera, canvas);
  controls.enableZoom = false; // Sayfa kaydırmasını engellemesin; yakınlaştırma düğmelerle
  controls.enablePan = false;
  controls.enableDamping = !reducedMotion;
  controls.minPolarAngle = 0;
  controls.maxPolarAngle = 1.2;
  controls.minAzimuthAngle = -0.35;
  controls.maxAzimuthAngle = 1.75;
  canvas.style.touchAction = "pan-y"; // Dikey parmak hareketi sayfayı kaydırır

  let fit = 13;
  let zoom = 1;
  let view: View = "angle";
  let selected: StationId | null = null;
  let dirty = true;
  /** Kameranın gideceği yer; kullanıcı sürüklemeye başlayınca iptal olur. */
  let goal: { target: THREE.Vector3; radius: number; phi: number; theta: number } | null = null;
  const spherical = new THREE.Spherical();
  const offset = new THREE.Vector3();

  function aim() {
    const target = selected ? new THREE.Vector3(...stations[selected].at).multiply(new THREE.Vector3(0.8, 0.4, 0.8)) : new THREE.Vector3(0, 0.2, 0);
    goal = {
      target,
      radius: fit * zoom * (selected ? 0.62 : view === "top" ? 1 : 1.17),
      phi: view === "top" ? 0.02 : 0.72,
      theta: view === "top" ? 0 : 0.5,
    };
    dirty = true;
  }

  function moveCamera(amount: number) {
    if (!goal) return;
    controls.target.lerp(goal.target, amount);
    spherical.setFromVector3(offset.copy(camera.position).sub(controls.target));
    spherical.radius += (goal.radius - spherical.radius) * amount;
    spherical.phi += (goal.phi - spherical.phi) * amount;
    spherical.theta += (goal.theta - spherical.theta) * amount;
    spherical.makeSafe();
    camera.position.copy(controls.target).add(offset.setFromSpherical(spherical));
    const close = Math.abs(goal.radius - spherical.radius) < 0.01 && controls.target.distanceTo(goal.target) < 0.01 && Math.abs(goal.phi - spherical.phi) < 0.002 && Math.abs(goal.theta - spherical.theta) < 0.002;
    if (close || amount === 1) goal = null;
    dirty = true;
  }

  controls.addEventListener("start", () => { goal = null; });
  controls.addEventListener("change", () => { dirty = true; });

  // Eşyaya tıklama: sürükleme ile karışmaması için küçük hareket sınırı var
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  function hit(event: PointerEvent): StationId | null {
    const rect = canvas.getBoundingClientRect();
    pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    let object: THREE.Object3D | null = raycaster.intersectObjects(Object.values(groups))[0]?.object ?? null;
    while (object && !object.userData.station) object = object.parent;
    return object?.userData.station ?? null;
  }
  let down = { x: 0, y: 0 };
  const onDown = (event: PointerEvent) => { down = { x: event.clientX, y: event.clientY }; };
  const onUp = (event: PointerEvent) => {
    if (Math.hypot(event.clientX - down.x, event.clientY - down.y) < 6) onPick(hit(event));
  };
  const onMove = (event: PointerEvent) => {
    if (event.pointerType === "mouse" && !event.buttons) canvas.style.cursor = hit(event) ? "pointer" : "grab";
  };
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointermove", onMove);

  let width = 1;
  let height = 1;
  function resize() {
    width = canvas.clientWidth || 1;
    height = canvas.clientHeight || 1;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, smallScreen ? 1.5 : 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    const vertical = THREE.MathUtils.degToRad(camera.fov / 2);
    const horizontal = Math.atan(Math.tan(vertical) * camera.aspect);
    fit = Math.max(3.05 / Math.sin(vertical), 4.15 / Math.sin(horizontal));
    aim();
  }

  const projected = new THREE.Vector3();
  const clock = new THREE.Timer();
  let lastDraw = 0;
  function frame(now: number) {
    // Kamera dururken saniyede 30 kare yeterli
    if (!dirty && !goal && now - lastDraw < 30) return;
    lastDraw = now;
    clock.update();
    const delta = Math.min(clock.getDelta(), 0.05);
    const time = clock.getElapsed();
    moveCamera(reducedMotion ? 1 : 1 - Math.exp(-delta * 3.8));
    controls.update();
    if (!reducedMotion) {
      drawScreen(time);
      chest.scale.setScalar(1 + Math.sin(time * 1.8) * 0.025);
      doctorHead.rotation.y = Math.sin(time * 0.6) * 0.3;
      if (ring.visible) (ring.material as THREE.MeshBasicMaterial).opacity = 0.7 + Math.sin(time * 4) * 0.3;
    } else if (!dirty) return;
    dirty = false;
    renderer.render(scene, camera);
    for (const id of stationIds) {
      projected.set(...stations[id].at).project(camera);
      onProject(id, ((projected.x + 1) / 2) * width, ((1 - projected.y) / 2) * height);
    }
  }

  // Yalnızca ekrandayken çizer
  const visibility = new IntersectionObserver(([entry]) => renderer.setAnimationLoop(entry.isIntersecting ? frame : null));
  const sizes = new ResizeObserver(resize);

  camera.position.set(0.5, 26, 9);
  resize();
  if (reducedMotion) moveCamera(1);

  // Shader'lar sayfayı kilitlemeden derlenir, çizim ondan sonra başlar
  await pause();
  await renderer.compileAsync(scene, camera);
  visibility.observe(canvas);
  sizes.observe(canvas);

  return {
    select(id: StationId | null) {
      selected = id;
      ring.visible = id !== null;
      if (id) {
        const { at, ring: radius } = stations[id];
        ring.position.set(at[0], 0.07, at[2]);
        ring.scale.setScalar(radius);
      }
      aim();
    },
    setView(next: View) {
      view = next;
      aim();
    },
    zoomBy(factor: number) {
      zoom = THREE.MathUtils.clamp(zoom * factor, 0.5, 1.25);
      aim();
    },
    dispose() {
      renderer.setAnimationLoop(null);
      visibility.disconnect();
      sizes.disconnect();
      controls.dispose();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointermove", onMove);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) object.geometry.dispose();
      });
      renderer.dispose();
    },
  };
}

export type ExamRoomScene = Awaited<ReturnType<typeof createExamRoom>>;
