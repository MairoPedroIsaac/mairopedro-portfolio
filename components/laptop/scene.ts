import {
  ACESFilmicToneMapping,
  BackSide,
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  Color,
  AdditiveBlending,
  DirectionalLight,
  Float32BufferAttribute,
  Group,
  LinearFilter,
  LinearMipmapLinearFilter,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  Texture,
  TextureLoader,
  WebGLRenderer,
} from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { clamp, mix, pose } from "./timeline";

export type LaptopScene = {
  /** Draw the story at t. Skips the work when nothing has moved. */
  frame: (t: number, dt: number) => void;
  dispose: () => void;
};

// Sizes, in scene units.
const W = 3.1; // width
const D = 2.12; // depth
const BASE = 0.1; // thickness of the bottom half
const LID = 0.05; // thickness of the screen half
const OPEN_ANGLE = (102 * Math.PI) / 180;
const FOV = 26;
const DISTANCE = 10;

/** Points round the edge of a rounded rectangle, with the direction each one faces. */
function outline(w: number, d: number, r: number, curve: number) {
  const points: { x: number; z: number; nx: number; nz: number }[] = [];
  const corners = [
    [w / 2 - r, d / 2 - r],
    [-w / 2 + r, d / 2 - r],
    [-w / 2 + r, -d / 2 + r],
    [w / 2 - r, -d / 2 + r],
  ];
  corners.forEach(([cx, cz], q) => {
    for (let i = 0; i <= curve; i++) {
      const a = (q + i / curve) * (Math.PI / 2);
      points.push({ x: cx + Math.cos(a) * r, z: cz + Math.sin(a) * r, nx: Math.cos(a), nz: Math.sin(a) });
    }
  });
  return points;
}

function build(position: number[], normal: number[], index: number[]) {
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(position, 3));
  g.setAttribute("normal", new Float32BufferAttribute(normal, 3));
  g.setIndex(index);
  return g;
}

/** A flat rounded sheet lying down, facing up. */
function sheet(w: number, d: number, r: number, y = 0, curve = 10) {
  const edge = outline(w, d, r, curve);
  const position = [0, y, 0];
  const normal = [0, 1, 0];
  const index: number[] = [];
  edge.forEach((p, i) => {
    position.push(p.x, y, p.z);
    normal.push(0, 1, 0);
    index.push(0, ((i + 1) % edge.length) + 1, i + 1);
  });
  return build(position, normal, index);
}

/** A flat slab with soft edges, lying down, centred on 0. */
function slab(w: number, d: number, t: number, r: number, bevel: number, curve = 10, steps = 3) {
  const edge = outline(w - bevel * 2, d - bevel * 2, r - bevel, curve);
  const position: number[] = [];
  const normal: number[] = [];
  const index: number[] = [];
  // Rings from the bottom edge, round the side, to the top edge
  const rings: [number, number][] = [];
  for (let i = 0; i <= steps; i++) rings.push([-Math.PI / 2 + (i / steps) * (Math.PI / 2), -1]);
  for (let i = 0; i <= steps; i++) rings.push([(i / steps) * (Math.PI / 2), 1]);
  rings.forEach(([a, side], k) => {
    const y = side * (t / 2 - bevel) + Math.sin(a) * bevel;
    edge.forEach((p, i) => {
      position.push(p.x + p.nx * Math.cos(a) * bevel, y, p.z + p.nz * Math.cos(a) * bevel);
      normal.push(p.nx * Math.cos(a), Math.sin(a), p.nz * Math.cos(a));
      if (k) {
        const n = edge.length;
        const j = (i + 1) % n;
        const low = (k - 1) * n;
        const high = k * n;
        index.push(low + i, high + i, low + j, high + i, high + j, low + j);
      }
    });
  });
  const upper = sheet(w - bevel * 2, d - bevel * 2, r - bevel, t / 2, curve);
  const lower = sheet(w - bevel * 2, d - bevel * 2, r - bevel, t / 2, curve).rotateX(Math.PI);
  const all = mergeGeometries([build(position, normal, index), upper, lower]);
  upper.dispose();
  lower.dispose();
  return all;
}

function drawing(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const c = canvas.getContext("2d");
  if (c) draw(c);
  const t = new CanvasTexture(canvas);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

type Key = { x: number; z: number; w: number; d: number; label: string };

function keyboard(width: number): { keys: Key[]; depth: number } {
  const rows: [string, number][][] = [
    ["esc", "F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10", "F11", "F12", ""].map((l) => [l, 1]),
    [..."`1234567890-=".split("").map((l): [string, number] => [l, 1]), ["delete", 1.5]],
    [["tab", 1.5], ..."QWERTYUIOP[]\\".split("").map((l): [string, number] => [l, 1])],
    [["caps", 1.75], ..."ASDFGHJKL;'".split("").map((l): [string, number] => [l, 1]), ["return", 1.75]],
    [["shift", 2.25], ..."ZXCVBNM,./".split("").map((l): [string, number] => [l, 1]), ["shift", 2.25]],
    [["fn", 1], ["ctrl", 1], ["alt", 1], ["cmd", 1.25], ["", 5], ["cmd", 1.25], ["alt", 1], ["\u2190", 1], ["\u2191\u2193", 1], ["\u2192", 1]],
  ];
  const gap = 0.03;
  const pitch = 0.188;
  const keys: Key[] = [];
  let z = 0;
  rows.forEach((row, r) => {
    const d = r === 0 ? 0.1 : pitch - gap;
    const unit = width / row.reduce((n, [, u]) => n + u, 0);
    let x = -width / 2;
    for (const [label, u] of row) {
      keys.push({ x: x + (u * unit) / 2, z: z + d / 2, w: u * unit - gap, d, label });
      x += u * unit;
    }
    z += d + gap;
  });
  return { keys, depth: z - gap };
}

/** Soft studio lights for the metal to reflect. Black, white and grey only. */
function studio(renderer: WebGLRenderer) {
  const room = new Scene();
  const walls = new Mesh(new BoxGeometry(20, 20, 20), new MeshBasicMaterial({ color: 0x3a3a3a, side: BackSide }));
  room.add(walls);
  const panel = (x: number, y: number, z: number, w: number, h: number, power: number) => {
    const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(power, power, power) }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    room.add(m);
  };
  panel(-2.5, 9, 2.5, 8, 5, 1.7);
  panel(-9, 3, 3, 5, 9, 3);
  panel(9, 2, -2, 3, 10, 5);
  panel(0, 4, 9, 9, 2, 1.4);
  panel(-3, 3.5, -9, 10, 4, 1.8);
  const pmrem = new PMREMGenerator(renderer);
  const target = pmrem.fromScene(room, 0.05);
  pmrem.dispose();
  room.traverse((o) => {
    if (o instanceof Mesh) {
      o.geometry.dispose();
      o.material.dispose();
    }
  });
  return target;
}

export async function createLaptop(holder: HTMLElement, screens: string[]): Promise<LaptopScene> {
  const phone = window.matchMedia("(pointer: coarse)").matches;
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;

  const scene = new Scene();
  const env = studio(renderer);
  scene.environment = env.texture;
  const key = new DirectionalLight(0xffffff, 0.45);
  key.position.set(-3, 6, 5);
  scene.add(key);
  const camera = new PerspectiveCamera(FOV, 1, 1, 30);
  camera.position.z = DISTANCE;

  const textures: Texture[] = [];
  const keep = <T extends Texture>(t: T) => {
    textures.push(t);
    return t;
  };

  // --- The laptop ---
  const metal = new MeshStandardMaterial({ color: 0xb9bbbe, metalness: 0.92, roughness: 0.36 });
  const dark = new MeshStandardMaterial({ color: 0x0b0b0c, metalness: 0.2, roughness: 0.62 });
  const keyCap = new MeshStandardMaterial({ color: 0x151517, metalness: 0.1, roughness: 0.55 });
  const glass = new MeshStandardMaterial({ color: 0x030303, metalness: 0, roughness: 0.16 });

  const spin = new Group(); // turns
  const laptop = new Group(); // keeps the laptop centred while it opens
  spin.add(laptop);
  scene.add(spin);

  laptop.add(new Mesh(slab(W, D, BASE, 0.14, 0.022), metal));
  const top = BASE / 2;

  const kbWidth = 2.62;
  const { keys, depth } = keyboard(kbWidth);
  const kbTop = -D / 2 + 0.24;
  const well = new Mesh(sheet(kbWidth + 0.05, depth + 0.08, 0.04), dark);
  well.position.set(0, top + 0.001, kbTop + depth / 2);
  laptop.add(well);

  const caps: BufferGeometry[] = keys.map((k) => {
    const g = slab(k.w, k.d, 0.022, 0.024, 0.006, 3, 1);
    g.translate(k.x, 0, k.z);
    return g;
  });
  const capMesh = new Mesh(mergeGeometries(caps), keyCap);
  caps.forEach((g) => g.dispose());
  capMesh.position.set(0, top + 0.008, kbTop);
  laptop.add(capMesh);

  const px = 560;
  const letters = keep(
    drawing(Math.round(kbWidth * px), Math.round(depth * px), (c) => {
      c.fillStyle = "#d8d8d8";
      c.textAlign = "center";
      c.textBaseline = "middle";
      for (const k of keys) {
        const size = k.label.length > 1 ? (k.d < 0.12 ? 19 : 22) : 36;
        c.font = `500 ${size}px system-ui, sans-serif`;
        c.fillText(k.label, (k.x + kbWidth / 2) * px, (k.z + 0.002) * px);
      }
    })
  );
  const letterMesh = new Mesh(new PlaneGeometry(kbWidth, depth), new MeshBasicMaterial({ map: letters, transparent: true, opacity: 0.75, depthWrite: false }));
  letterMesh.rotation.x = -Math.PI / 2;
  letterMesh.position.set(0, top + 0.0205, kbTop + depth / 2);
  laptop.add(letterMesh);

  const padDepth = 0.72;
  const padZ = D / 2 - 0.07 - padDepth / 2;
  const padEdge = new Mesh(sheet(1.215, padDepth + 0.015, 0.05), new MeshStandardMaterial({ color: 0x55575a, metalness: 0.8, roughness: 0.5 }));
  padEdge.position.set(0, top + 0.001, padZ);
  const pad = new Mesh(sheet(1.2, padDepth, 0.045), new MeshStandardMaterial({ color: 0xb2b4b7, metalness: 0.85, roughness: 0.3 }));
  pad.position.set(0, top + 0.002, padZ);
  laptop.add(padEdge, pad);

  // The small dip you open it with
  const notch = new Mesh(slab(0.5, 0.04, 0.03, 0.014, 0.006, 4, 1), new MeshStandardMaterial({ color: 0x6d6f72, metalness: 0.9, roughness: 0.45 }));
  notch.position.set(0, top - 0.012, D / 2 - 0.016);
  laptop.add(notch);

  // --- The lid, turning on its hinge ---
  const hinge = new Group();
  hinge.position.set(0, top + 0.004, -D / 2 + 0.03);
  laptop.add(hinge);
  const bar = new Mesh(slab(W * 0.8, 0.05, 0.05, 0.024, 0.012, 6, 2), dark);
  bar.position.set(0, 0.004, 0.004);
  hinge.add(bar);

  const lidDepth = D - 0.03;
  const lid = new Mesh(slab(W, lidDepth, LID, 0.14, 0.016), metal);
  lid.position.set(0, LID / 2 + 0.004, lidDepth / 2);
  hinge.add(lid);

  const front = new Mesh(sheet(W - 0.05, lidDepth - 0.05, 0.12), glass);
  front.rotation.x = Math.PI;
  front.position.set(0, 0.003, lidDepth / 2);
  hinge.add(front);

  const screenW = W - 0.17;
  const screenH = (screenW * 10) / 16;
  const uniforms = {
    a: { value: null as Texture | null },
    b: { value: null as Texture | null },
    slide: { value: 0 },
    light: { value: 0 },
  };
  const display = new Mesh(
    new PlaneGeometry(screenW, screenH),
    new ShaderMaterial({
      uniforms,
      vertexShader: "varying vec2 at; void main(){ at = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      // The next screen pushes the last one out to the left. They never blend.
      fragmentShader: `
        uniform sampler2D a; uniform sampler2D b; uniform float slide; uniform float light; varying vec2 at;
        void main() {
          float x = at.x + slide;
          vec4 one = texture2D(a, vec2(x, at.y));
          vec4 two = texture2D(b, vec2(x - 1.0, at.y));
          gl_FragColor = vec4((x < 1.0 ? one.rgb : two.rgb) * light, 1.0);
          #include <colorspace_fragment>
        }`,
    })
  );
  display.rotation.x = Math.PI / 2;
  display.position.set(0, 0.0015, lidDepth / 2 + 0.03);
  hinge.add(display);

  // The MP logo on the lid, in the same font as the site
  const family = getComputedStyle(document.documentElement).getPropertyValue("--font-heading").trim() || "sans-serif";
  await document.fonts.load(`800 100px ${family}`, "MP").catch(() => undefined);
  const logo = keep(
    drawing(256, 256, (c) => {
      c.fillStyle = "#101010";
      c.beginPath();
      c.roundRect(4, 4, 248, 248, 57);
      c.fill();
      c.fillStyle = c.strokeStyle = "#ececec";
      c.lineWidth = 7;
      c.lineJoin = "round";
      c.font = `800 139px ${family}`;
      c.textAlign = "center";
      c.textBaseline = "alphabetic";
      c.fillText("MP", 128, 177);
      c.strokeText("MP", 128, 177);
    })
  );
  const badge = new Mesh(new PlaneGeometry(0.42, 0.42), new MeshStandardMaterial({ map: logo, transparent: true, metalness: 0, roughness: 0.6, envMapIntensity: 0.45 }));
  badge.rotation.x = -Math.PI / 2;
  badge.position.set(0, LID + 0.006, lidDepth / 2);
  hinge.add(badge);

  // Light the screen throws on the keys, strongest near the hinge
  const spill = keep(
    drawing(8, 128, (c) => {
      const g = c.createLinearGradient(0, 0, 0, 128);
      g.addColorStop(0, "#4a4a4a");
      g.addColorStop(0.5, "#161616");
      g.addColorStop(1, "#000000");
      c.fillStyle = g;
      c.fillRect(0, 0, 8, 128);
    })
  );
  const glow = new MeshBasicMaterial({ map: spill, transparent: true, blending: AdditiveBlending, depthWrite: false, toneMapped: false });
  const glowMesh = new Mesh(new PlaneGeometry(W - 0.12, D * 0.8), glow);
  glowMesh.rotation.x = -Math.PI / 2;
  glowMesh.position.set(0, top + 0.023, -D * 0.08);
  laptop.add(glowMesh);

  // Soft shadow underneath
  const shade = keep(
    drawing(256, 256, (c) => {
      const g = c.createRadialGradient(128, 128, 10, 128, 128, 128);
      g.addColorStop(0, "rgba(0,0,0,0.55)");
      g.addColorStop(0.55, "rgba(0,0,0,0.22)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = g;
      c.fillRect(0, 0, 256, 256);
    })
  );
  const shadow = new Mesh(new PlaneGeometry(W * 1.5, D * 1.6), new MeshBasicMaterial({ map: shade, transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.16;
  laptop.add(shadow);

  const inside = [well, capMesh, letterMesh, padEdge, pad, front, display];

  // --- The screens: the first one now, the rest right after ---
  let dirty = true;
  const loader = new TextureLoader();
  const pictures: (Texture | null)[] = screens.map(() => null);
  let gone = false;
  const fetchScreen = async (i: number) => {
    const t = await loader.loadAsync(screens[i]);
    if (gone) return t.dispose();
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    t.minFilter = LinearMipmapLinearFilter;
    t.magFilter = LinearFilter;
    renderer.initTexture(keep(t));
    pictures[i] = t;
    dirty = true;
  };

  // --- Size ---
  let width = 0;
  let height = 0;
  let ratio = Math.min(window.devicePixelRatio || 1, phone ? 2 : 1.75);
  const resize = () => {
    width = holder.clientWidth;
    height = holder.clientHeight;
    if (!width || !height) return;
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    dirty = true;
  };

  // --- Drag sideways to turn it. It settles back so the screen stays readable. ---
  let turn = 0;
  let speed = 0;
  let from: number | null = null;
  const down = (e: PointerEvent) => {
    if (e.button !== 0) return;
    from = e.clientX;
    speed = 0;
    holder.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    if (from === null) return;
    turn += ((e.clientX - from) / Math.min(width, 900)) * Math.PI * 1.3;
    from = e.clientX;
    dirty = true;
  };
  const up = () => {
    from = null;
  };
  holder.addEventListener("pointerdown", down);
  holder.addEventListener("pointermove", move);
  holder.addEventListener("pointerup", up);
  holder.addEventListener("pointercancel", up);

  const place = (t: number) => {
    const p = pose(t);
    const wide = width >= 768 && width >= height;
    const unitsPerPixel = (2 * DISTANCE * Math.tan((FOV * Math.PI) / 360)) / height;

    const openWidth = wide ? Math.min(width * 0.47, height * 0.7) : Math.min(width * 0.84, height * 0.41);
    const size = openWidth * mix(wide ? 0.9 : 0.86, 1, p.open);
    const x = wide ? mix(0.5, 0.645, p.aside) : 0.5;
    // Sizes and heights here match --laptop-w and --laptop-y in globals.css, so the big name sits just behind the lid.
    const phoneY = 0.41 + clamp((740 - height) * 0.35, 0, 40) / height;
    const y = wide ? mix(0.55, 0.6, p.open) : mix(phoneY + 0.05, phoneY, p.open);

    spin.scale.setScalar((size * unitsPerPixel) / W);
    spin.position.set((x - 0.5) * width * unitsPerPixel, (0.5 - y) * height * unitsPerPixel, 0);

    const resting = mix(p.late ? 0.5 : -0.5, wide ? -0.2 : -0.1, p.open);
    spin.rotation.set(mix(0.78, 0.2, p.open), resting + p.swing + turn, 0);
    laptop.position.y = -p.open * 0.88;
    laptop.position.z = p.open * 0.3;

    hinge.rotation.x = -OPEN_ANGLE * p.open;
    const lit = clamp((p.open - 0.35) / 0.4);
    const i = Math.min(Math.floor(p.screen), screens.length - 1);
    const next = Math.min(i + 1, screens.length - 1);
    uniforms.a.value = pictures[i];
    uniforms.b.value = pictures[next];
    uniforms.slide.value = p.screen - i;
    uniforms.light.value = pictures[i] ? lit : 0;
    // Nothing inside is drawn while the lid is shut
    for (const m of inside) m.visible = p.open > 0.002;
    glow.opacity = lit * 0.8;
    glowMesh.visible = lit > 0;
  };

  // If the device struggles, draw fewer pixels instead of dropping frames.
  let slow = 0;
  let count = 0;
  let lastT = -1;
  let drewLast = false;
  const frame = (t: number, dt: number) => {
    if (from === null && (turn || speed)) {
      const home = Math.round(turn / (Math.PI * 2)) * Math.PI * 2;
      speed += ((home - turn) * 22 - speed * 8) * dt;
      turn += speed * dt;
      if (Math.abs(turn - home) < 0.001 && Math.abs(speed) < 0.001) turn = speed = 0;
      dirty = true;
    }
    if (!width || (!dirty && t === lastT)) {
      drewLast = false;
      return;
    }
    if (drewLast) {
      slow += dt;
      if (++count === 45) {
        if (slow / count > 1 / 40 && ratio > 1) {
          ratio = Math.max(1, ratio * 0.8);
          resize();
        }
        slow = count = 0;
      }
    }
    place(t);
    renderer.render(scene, camera);
    lastT = t;
    dirty = false;
    drewLast = true;
  };

  const dispose = () => {
    gone = true;
    watch.disconnect();
    holder.removeEventListener("pointerdown", down);
    holder.removeEventListener("pointermove", move);
    holder.removeEventListener("pointerup", up);
    holder.removeEventListener("pointercancel", up);
    scene.traverse((o) => {
      if (o instanceof Mesh) {
        o.geometry.dispose();
        o.material.dispose();
      }
    });
    textures.forEach((t) => t.dispose());
    env.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };

  const watch = new ResizeObserver(resize);
  resize();
  await fetchScreen(0);
  holder.appendChild(renderer.domElement);
  watch.observe(holder);
  screens.slice(1).forEach((_, i) => fetchScreen(i + 1).catch(() => undefined));

  return { frame, dispose };
}
