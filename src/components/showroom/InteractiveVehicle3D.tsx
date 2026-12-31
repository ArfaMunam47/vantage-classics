import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RectAreaLightUniformsLib } from "three/addons/lights/RectAreaLightUniformsLib.js";
import type {
  ExteriorFinishOption,
  InteriorLeatherOption,
  InteriorTrimOption,
  DetailOption,
  WheelStyleOption,
} from "@/lib/vehicleCatalog";

export type CameraAngleId = "three-quarter" | "front" | "side" | "rear" | "interior";

export interface Vehicle3DConfig {
  readonly paint: ExteriorFinishOption;
  readonly wheel: WheelStyleOption;
  readonly trim: DetailOption;
  readonly mirror: DetailOption;
  readonly bumper: "chrome" | "body" | "deleted";
  readonly headlight: {
    readonly id: "halogen" | "xenon";
    readonly lensColor: string;
    readonly emissive: string;
    readonly intensity: number;
  };
  readonly leather: InteriorLeatherOption;
  readonly interiorTrim: InteriorTrimOption;
}

interface InteractiveVehicle3DProps {
  modelUrl: string;
  config: Vehicle3DConfig;
  cameraAngle: CameraAngleId;
  resetSignal: number;
  onUserInteract?: () => void;
  onLoadError?: () => void;
}

interface CameraPreset {
  readonly pos: readonly [number, number, number];
  readonly target: readonly [number, number, number];
  readonly minDist: number;
  readonly maxDist: number;
}

function buildPresetsForSize(size: THREE.Vector3): Record<CameraAngleId, CameraPreset> {
  const length = Math.max(size.z, 3.8);
  const height = Math.max(size.y, 1.2);
  const width = Math.max(size.x, 1.6);
  const span = Math.max(length, width * 2.2);
  const midY = height * 0.44;
  return {
    "three-quarter": {
      pos: [span * 0.72, height * 0.94, span * 0.74],
      target: [0, midY, span * 0.015],
      minDist: span * 0.46,
      maxDist: span * 2.2,
    },
    front: {
      pos: [0.0, height * 0.72, span * 0.98],
      target: [0, midY + height * 0.04, 0.0],
      minDist: span * 0.48,
      maxDist: span * 2.2,
    },
    side: {
      pos: [span * 1.12, height * 0.68, 0.0],
      target: [0, midY + height * 0.03, 0.0],
      minDist: span * 0.56,
      maxDist: span * 2.3,
    },
    rear: {
      pos: [0.0, height * 0.78, -span * 1.0],
      target: [0, midY + height * 0.05, 0.0],
      minDist: span * 0.48,
      maxDist: span * 2.2,
    },
    interior: {
      pos: [-width * 0.16, height * 0.84, -length * 0.1],
      target: [width * 0.12, height * 0.68, length * 0.18],
      minDist: 0.45,
      maxDist: span * 1.9,
    },
  };
}

const DEFAULT_SIZE = new THREE.Vector3(1.84, 1.32, 4.72);
const DEFAULT_PRESETS = buildPresetsForSize(DEFAULT_SIZE);

const PAINT_MESH_NAMES = new Set([
  "Body_Top",
  "Body_Back",
  "Body_Bottom",
  "Door",
  "Hood",
  "Trunk",
  "Filler",
]);

const BUMPER_MESH_NAMES = new Set([
  "Front Bumper_Down",
  "Front Bumper_Top",
  "Rear Bumper_Down",
  "Rear Bumper_Top",
]);

const TRIM_MESH_NAMES = new Set(["Grill", "Handle", "Wipers", "Glass_Gaskets", "Luggage_Lock"]);

const WHEEL_RIM_NAMES = new Set([
  "Wheel_Rim_Back_L",
  "Wheel_Rim_Back_R",
  "Wheel_Rim_Front_L",
  "Wheel_Rim_Front_R",
]);

const BOLT_NAMES = new Set([
  "Bolt_Wheel_Back_L",
  "Bolt_Wheel_Back_R",
  "Bolt_Wheel_Front_L",
  "Bolt_Wheel_Front_R",
]);

const TIRE_NAMES = new Set(["Tire_Back_L", "Tire_Back_R", "Tire_Front_L", "Tire_Front_R"]);

const _targetColor = new THREE.Color();
const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _box = new THREE.Box3();
const _center = new THREE.Vector3();
const _size = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    if (!gl) return true;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  ctx.clearRect(0, 0, w, h);

  // Broad soft studio ambient occlusion pool beneath chassis
  const outer = ctx.createRadialGradient(w / 2, h / 2, 18, w / 2, h / 2, w * 0.48);
  outer.addColorStop(0, "rgba(24, 20, 16, 0.34)");
  outer.addColorStop(0.45, "rgba(24, 20, 16, 0.16)");
  outer.addColorStop(0.75, "rgba(24, 20, 16, 0.05)");
  outer.addColorStop(1, "rgba(24, 20, 16, 0)");
  ctx.save();
  ctx.scale(1, 0.52);
  ctx.translate(0, h * 0.48);
  ctx.fillStyle = outer;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();

  // Subtle tighter tire contact pads
  const pads: Array<[number, number]> = [
    [w * 0.24, h * 0.3],
    [w * 0.76, h * 0.3],
    [w * 0.24, h * 0.7],
    [w * 0.76, h * 0.7],
  ];
  for (const [px, py] of pads) {
    const g = ctx.createRadialGradient(px, py, 3, px, py, 44);
    g.addColorStop(0, "rgba(18, 16, 14, 0.42)");
    g.addColorStop(0.55, "rgba(18, 16, 14, 0.16)");
    g.addColorStop(1, "rgba(18, 16, 14, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(px, py, 44, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Build procedural spoke/hub insert centered at origin with outward normal along +X. */
function buildWheelInsert(
  design: WheelStyleOption["design"],
  radius: number,
  spokeMat: THREE.Material,
  rimMat: THREE.Material,
): THREE.Group {
  const g = new THREE.Group();
  const r = radius * 0.78;

  // Inner hub cap
  const hubGeo = new THREE.CylinderGeometry(r * 0.22, r * 0.26, 0.04, 20);
  hubGeo.rotateZ(Math.PI / 2);
  const hub = new THREE.Mesh(hubGeo, rimMat);
  hub.position.x = 0.015;
  g.add(hub);

  if (design === "wire") {
    const spokeGeo = new THREE.CylinderGeometry(0.0042, 0.0042, r * 0.92, 6);
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI * 2) / 16;
      const s = new THREE.Mesh(spokeGeo, spokeMat);
      s.position.set(0.01, Math.cos(a) * r * 0.46, Math.sin(a) * r * 0.46);
      s.rotation.x = a + 0.16;
      g.add(s);

      const s2 = new THREE.Mesh(spokeGeo, spokeMat);
      s2.position.set(0.024, Math.cos(a) * r * 0.46, Math.sin(a) * r * 0.46);
      s2.rotation.x = a - 0.16;
      g.add(s2);
    }
    // Two-eared knock-off spinner
    const spinnerGeo = new THREE.BoxGeometry(0.018, r * 0.56, 0.028);
    const spinner = new THREE.Mesh(spinnerGeo, rimMat);
    spinner.position.x = 0.036;
    g.add(spinner);
  } else if (design === "five-spoke") {
    const spokeGeo = new THREE.BoxGeometry(0.026, r * 0.78, 0.055);
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5;
      const s = new THREE.Mesh(spokeGeo, spokeMat);
      s.position.set(0.018, Math.cos(a) * r * 0.42, Math.sin(a) * r * 0.42);
      s.rotation.x = a;
      g.add(s);
    }
  } else if (design === "multi-spoke") {
    const spokeGeo = new THREE.BoxGeometry(0.02, r * 0.85, 0.022);
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      const s = new THREE.Mesh(spokeGeo, spokeMat);
      s.position.set(0.018, Math.cos(a) * r * 0.45, Math.sin(a) * r * 0.45);
      s.rotation.x = a;
      g.add(s);
    }
  } else if (design === "chrome") {
    const dishGeo = new THREE.CylinderGeometry(r * 0.82, r * 0.88, 0.026, 32);
    dishGeo.rotateZ(Math.PI / 2);
    const dish = new THREE.Mesh(dishGeo, rimMat);
    dish.position.x = 0.012;
    g.add(dish);
    const ringGeo = new THREE.TorusGeometry(r * 0.7, 0.01, 10, 32);
    ringGeo.rotateY(Math.PI / 2);
    const ring = new THREE.Mesh(ringGeo, spokeMat);
    ring.position.x = 0.028;
    g.add(ring);
  } else {
    // dark graphite 7-spoke
    const spokeGeo = new THREE.BoxGeometry(0.024, r * 0.82, 0.036);
    for (let i = 0; i < 7; i++) {
      const a = (i * Math.PI * 2) / 7;
      const s = new THREE.Mesh(spokeGeo, spokeMat);
      s.position.set(0.018, Math.cos(a) * r * 0.44, Math.sin(a) * r * 0.44);
      s.rotation.x = a;
      g.add(s);
    }
  }

  return g;
}

function disposeObjectTree(root: THREE.Object3D) {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.isMesh) {
      if (mesh.geometry) geometries.add(mesh.geometry);
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const m of mats) {
        if (m) materials.add(m);
      }
    }
  });
  geometries.forEach((g) => g.dispose());
  materials.forEach((m) => m.dispose());
}

export function InteractiveVehicle3D({
  modelUrl,
  config,
  cameraAngle,
  resetSignal,
  onUserInteract,
  onLoadError,
}: InteractiveVehicle3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const configRef = useRef(config);
  const angleRef = useRef(cameraAngle);
  const onUserInteractRef = useRef(onUserInteract);
  const onLoadErrorRef = useRef(onLoadError);
  const applyConfigRef = useRef<((cfg: Vehicle3DConfig) => void) | null>(null);
  const startTransitionRef = useRef<((angle: CameraAngleId) => void) | null>(null);

  const [loadProgress, setLoadProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);

  configRef.current = config;
  angleRef.current = cameraAngle;
  onUserInteractRef.current = onUserInteract;
  onLoadErrorRef.current = onLoadError;

  // Apply live customization updates without tearing down WebGL context
  useEffect(() => {
    applyConfigRef.current?.(config);
  }, [config]);

  // Trigger damped camera glide when preset or reset changes
  useEffect(() => {
    startTransitionRef.current?.(cameraAngle);
  }, [cameraAngle, resetSignal]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = container.clientWidth || 800;
    const height = container.clientHeight || 600;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#000000");
    scene.fog = new THREE.Fog("#000000", 14, 30);

    let cameraPresets = DEFAULT_PRESETS;
    const camera = new THREE.PerspectiveCamera(33, width / height, 0.08, 60);
    const initialPreset = cameraPresets[angleRef.current];
    camera.position.set(...initialPreset.pos);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: "high-performance",
      alpha: false,
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Studio IBL environment
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    // Sculpted obsidian studio lighting matching Vantage Classics dark gallery
    const hemi = new THREE.HemisphereLight(0xeef1f7, 0x1a1c22, 0.72);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff5e4, 2.35);
    keyLight.position.set(5.5, 8.2, 5.2);
    keyLight.castShadow = !isSoftwareGl;
    if (!isSoftwareGl) {
      keyLight.shadow.mapSize.set(2048, 2048);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 22;
      keyLight.shadow.camera.left = -4.5;
      keyLight.shadow.camera.right = 4.5;
      keyLight.shadow.camera.top = 4.5;
      keyLight.shadow.camera.bottom = -4.5;
      keyLight.shadow.bias = -0.0004;
      keyLight.shadow.normalBias = 0.025;
      keyLight.shadow.radius = 4;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xeef3fa, 0.85);
    rimLight.position.set(-5.5, 4.0, -5.0);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const topSoftbox = new THREE.RectAreaLight(0xffffff, 2.2, 5.8, 2.6);
      topSoftbox.position.set(0, 4.2, 0.2);
      topSoftbox.lookAt(0, 0.5, 0);
      scene.add(topSoftbox);

      const sideSoftbox = new THREE.RectAreaLight(0xfdf9f2, 1.4, 4.8, 1.8);
      sideSoftbox.position.set(4.8, 1.9, 1.2);
      sideSoftbox.lookAt(0, 0.7, 0);
      scene.add(sideSoftbox);
    }

    // Soft diffused silver-grey floor pool fading seamlessly into pure black
    const floorPoolCanvas = document.createElement("canvas");
    floorPoolCanvas.width = 512;
    floorPoolCanvas.height = 512;
    const fpCtx = floorPoolCanvas.getContext("2d")!;
    const fpGrad = fpCtx.createRadialGradient(256, 256, 18, 256, 256, 250);
    fpGrad.addColorStop(0, "rgba(186, 196, 214, 0.16)");
    fpGrad.addColorStop(0.46, "rgba(110, 120, 138, 0.06)");
    fpGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    fpCtx.fillStyle = fpGrad;
    fpCtx.fillRect(0, 0, 512, 512);
    const floorPoolTex = new THREE.CanvasTexture(floorPoolCanvas);
    floorPoolTex.colorSpace = THREE.SRGBColorSpace;
    const floorPoolGeo = new THREE.PlaneGeometry(14, 14);
    const floorPoolMat = new THREE.MeshBasicMaterial({
      map: floorPoolTex,
      transparent: true,
      depthWrite: false,
    });
    const floorPool = new THREE.Mesh(floorPoolGeo, floorPoolMat);
    floorPool.rotation.x = -Math.PI / 2;
    floorPool.position.y = -0.002;
    scene.add(floorPool);

    // Seamless shadow-catching floor blended invisibly into #000000
    const shadowFloorGeo = new THREE.PlaneGeometry(36, 36);
    const shadowFloorMat = new THREE.ShadowMaterial({ opacity: 0.65, color: 0x000000 });
    const shadowFloor = new THREE.Mesh(shadowFloorGeo, shadowFloorMat);
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.y = 0;
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    // Soft radial contact shadow beneath tires (y = 0.003 to prevent Z-fighting)
    const contactTex = createContactShadowTexture();
    const contactGeo = new THREE.PlaneGeometry(5.6, 2.75);
    const contactMat = new THREE.MeshBasicMaterial({
      map: contactTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.92,
    });
    const contactShadow = new THREE.Mesh(contactGeo, contactMat);
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.rotation.z = Math.PI / 2;
    contactShadow.position.y = 0.003;
    scene.add(contactShadow);

    // Manual orbit controls — strictly zero auto-rotation
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...initialPreset.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.065;
    controls.autoRotate = false;
    controls.enablePan = false;
    controls.enableRotate = true;
    controls.enableZoom = true;
    controls.minDistance = initialPreset.minDist;
    controls.maxDistance = initialPreset.maxDist;
    controls.minPolarAngle = 0.14;
    controls.maxPolarAngle = Math.PI / 2 - 0.025;
    controls.update();

    // Shared dynamic PBR materials wired directly to real GLB parts
    const paintMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(configRef.current.paint.hex),
      metalness: configRef.current.paint.metalness,
      roughness: configRef.current.paint.roughness,
      clearcoat: configRef.current.paint.clearcoat,
      clearcoatRoughness: configRef.current.paint.clearcoatRoughness,
      envMapIntensity: 1.65,
    });
    const trimMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(configRef.current.trim.color),
      metalness: configRef.current.trim.metalness,
      roughness: configRef.current.trim.roughness,
      envMapIntensity: 1.95,
    });
    const mirrorMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(
        configRef.current.mirror.id === "body"
          ? configRef.current.paint.hex
          : configRef.current.mirror.color,
      ),
      metalness: configRef.current.mirror.metalness,
      roughness: configRef.current.mirror.roughness,
      clearcoat: configRef.current.mirror.id === "body" ? 1.0 : 0.25,
      envMapIntensity: 1.95,
    });
    const bumperMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(
        configRef.current.bumper === "body" ? configRef.current.paint.hex : "#e5e8ee",
      ),
      metalness: configRef.current.bumper === "body" ? configRef.current.paint.metalness : 1.0,
      roughness: configRef.current.bumper === "body" ? configRef.current.paint.roughness : 0.1,
      envMapIntensity: 2.05,
    });
    const wheelRimMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(configRef.current.wheel.rimColor),
      metalness: configRef.current.wheel.metalness,
      roughness: configRef.current.wheel.roughness,
      envMapIntensity: 2.0,
    });
    const wheelSpokeMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(configRef.current.wheel.spokeColor),
      metalness: configRef.current.wheel.metalness,
      roughness: configRef.current.wheel.roughness + 0.04,
      envMapIntensity: 1.75,
    });
    const tireMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#16171b"),
      roughness: 0.88,
      metalness: 0.04,
      envMapIntensity: 0.45,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#2b333d"),
      transparent: true,
      opacity: 0.44,
      roughness: 0.04,
      metalness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 2.35,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const headlightMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(configRef.current.headlight.lensColor),
      emissive: new THREE.Color(configRef.current.headlight.emissive),
      emissiveIntensity: configRef.current.headlight.intensity * 0.48,
      roughness: 0.1,
      metalness: 0.25,
    });
    const tailLightMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#8f1c1c"),
      emissive: new THREE.Color("#b5231b"),
      emissiveIntensity: 0.35,
      roughness: 0.2,
      metalness: 0.2,
    });
    const leatherMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(configRef.current.leather.hex),
      roughness: configRef.current.leather.roughness,
      metalness: 0.03,
      envMapIntensity: 0.65,
    });
    const steeringTrimMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(configRef.current.interiorTrim.hex),
      roughness: configRef.current.interiorTrim.roughness,
      metalness: configRef.current.interiorTrim.metalness,
      envMapIntensity: 1.0,
    });

    const bumperMeshes: THREE.Object3D[] = [];
    const wheelInsertSlots: Array<{ parent: THREE.Group; radius: number; sign: 1 | -1 }> = [];
    let currentWheelDesign: WheelStyleOption["design"] | null = null;
    let carRoot: THREE.Object3D | null = null;
    let disposed = false;

    const rebuildWheelInserts = (design: WheelStyleOption["design"]) => {
      if (currentWheelDesign === design) return;
      currentWheelDesign = design;
      for (const slot of wheelInsertSlots) {
        while (slot.parent.children.length > 0) {
          const child = slot.parent.children[0]!;
          slot.parent.remove(child);
          child.traverse((o) => {
            const m = o as THREE.Mesh;
            if (m.isMesh && m.geometry) m.geometry.dispose();
          });
        }
        const insert = buildWheelInsert(design, slot.radius, wheelSpokeMat, wheelRimMat);
        if (slot.sign < 0) insert.rotation.y = Math.PI;
        slot.parent.add(insert);
      }
    };

    // Smooth transition & on-demand render scheduler
    let transitionActive = false;
    let paintTransitionActive = false;
    let targetPaintHex = configRef.current.paint.hex;
    let targetCamPos = new THREE.Vector3(...initialPreset.pos);
    let targetCamLook = new THREE.Vector3(...initialPreset.target);
    let renderBusy = false;
    let renderDirty = false;
    let frameId = 0;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 6);
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        if (disposed) return;
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        renderDirty = false;

        let needsMore = false;

        if (transitionActive) {
          camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamPos.x, 6.2, dt);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamPos.y, 6.2, dt);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamPos.z, 6.2, dt);
          controls.target.x = THREE.MathUtils.damp(controls.target.x, targetCamLook.x, 6.2, dt);
          controls.target.y = THREE.MathUtils.damp(controls.target.y, targetCamLook.y, 6.2, dt);
          controls.target.z = THREE.MathUtils.damp(controls.target.z, targetCamLook.z, 6.2, dt);

          if (
            camera.position.distanceTo(targetCamPos) < 0.015 &&
            controls.target.distanceTo(targetCamLook) < 0.015
          ) {
            camera.position.copy(targetCamPos);
            controls.target.copy(targetCamLook);
            transitionActive = false;
          } else {
            needsMore = true;
          }
        }

        if (paintTransitionActive) {
          _targetColor.set(targetPaintHex);
          paintMat.color.lerp(_targetColor, Math.min(1, dt * 8));
          const dr = Math.abs(paintMat.color.r - _targetColor.r);
          const dg = Math.abs(paintMat.color.g - _targetColor.g);
          const db = Math.abs(paintMat.color.b - _targetColor.b);
          if (dr + dg + db < 0.008) {
            paintMat.color.copy(_targetColor);
            paintTransitionActive = false;
          } else {
            needsMore = true;
          }
        }

        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || needsMore) requestRender();
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    const onControlStart = () => {
      transitionActive = false;
      onUserInteractRef.current?.();
    };
    const onControlChange = () => {
      requestRender();
    };
    controls.addEventListener("start", onControlStart);
    controls.addEventListener("change", onControlChange);

    startTransitionRef.current = (angle) => {
      const preset = cameraPresets[angle];
      controls.minDistance = preset.minDist;
      controls.maxDistance = preset.maxDist;
      targetCamPos = _targetPos.set(...preset.pos).clone();
      targetCamLook = _targetLook.set(...preset.target).clone();
      transitionActive = true;
      requestRender();
    };

    applyConfigRef.current = (cfg) => {
      targetPaintHex = cfg.paint.hex;
      paintMat.metalness = cfg.paint.metalness;
      paintMat.roughness = cfg.paint.roughness;
      paintMat.clearcoat = cfg.paint.clearcoat;
      paintMat.clearcoatRoughness = cfg.paint.clearcoatRoughness;
      paintTransitionActive = true;

      trimMat.color.set(cfg.trim.color);
      trimMat.metalness = cfg.trim.metalness;
      trimMat.roughness = cfg.trim.roughness;

      if (cfg.mirror.id === "body") {
        mirrorMat.color.set(cfg.paint.hex);
        mirrorMat.metalness = cfg.paint.metalness;
        mirrorMat.roughness = cfg.paint.roughness;
        mirrorMat.clearcoat = cfg.paint.clearcoat;
      } else {
        mirrorMat.color.set(cfg.mirror.color);
        mirrorMat.metalness = cfg.mirror.metalness;
        mirrorMat.roughness = cfg.mirror.roughness;
        mirrorMat.clearcoat = 0.2;
      }

      const showBumpers = cfg.bumper !== "deleted";
      for (const b of bumperMeshes) b.visible = showBumpers;
      if (cfg.bumper === "body") {
        bumperMat.color.set(cfg.paint.hex);
        bumperMat.metalness = cfg.paint.metalness;
        bumperMat.roughness = cfg.paint.roughness;
      } else {
        bumperMat.color.set("#e2e6ec");
        bumperMat.metalness = 1.0;
        bumperMat.roughness = 0.12;
      }

      headlightMat.color.set(cfg.headlight.lensColor);
      headlightMat.emissive.set(cfg.headlight.emissive);
      headlightMat.emissiveIntensity = cfg.headlight.intensity * 0.45;

      wheelRimMat.color.set(cfg.wheel.rimColor);
      wheelRimMat.metalness = cfg.wheel.metalness;
      wheelRimMat.roughness = cfg.wheel.roughness;
      wheelSpokeMat.color.set(cfg.wheel.spokeColor);
      wheelSpokeMat.metalness = cfg.wheel.metalness;
      wheelSpokeMat.roughness = Math.min(0.65, cfg.wheel.roughness + 0.05);
      if (wheelInsertSlots.length > 0) {
        rebuildWheelInserts(cfg.wheel.design);
      }

      leatherMat.color.set(cfg.leather.hex);
      leatherMat.roughness = cfg.leather.roughness;
      steeringTrimMat.color.set(cfg.interiorTrim.hex);
      steeringTrimMat.roughness = cfg.interiorTrim.roughness;
      steeringTrimMat.metalness = cfg.interiorTrim.metalness;

      requestRender();
    };

    // Load real GLB asset
    const manager = new THREE.LoadingManager();
    manager.onProgress = (_url, itemsLoaded, itemsTotal) => {
      if (itemsTotal > 0 && !disposed) {
        setLoadProgress(Math.round((itemsLoaded / itemsTotal) * 100));
      }
    };
    const loader = new GLTFLoader(manager);
    loader.load(
      modelUrl,
      (gltf) => {
        if (disposed) {
          disposeObjectTree(gltf.scene);
          return;
        }
        const root = gltf.scene;
        carRoot = root;

        // Ground & center car cleanly on the ivory floor
        root.position.set(0, 0, 0);
        root.updateMatrixWorld(true);
        _box.setFromObject(root);
        _box.getCenter(_center);
        root.position.set(-_center.x, -_box.min.y, -_center.z);
        root.updateMatrixWorld(true);

        const carBox = new THREE.Box3().setFromObject(root);
        const carCenter = carBox.getCenter(new THREE.Vector3());
        const carSize = carBox.getSize(new THREE.Vector3());

        // Fit contact shadow and camera presets tightly to the real GLB bounds
        contactShadow.scale.set(Math.max(0.8, carSize.z / 4.75), Math.max(0.8, carSize.x / 1.9), 1);
        cameraPresets = buildPresetsForSize(carSize);
        const fitPreset = cameraPresets[angleRef.current];
        camera.position.set(...fitPreset.pos);
        controls.target.set(...fitPreset.target);
        controls.minDistance = fitPreset.minDist;
        controls.maxDistance = fitPreset.maxDist;
        controls.update();
        targetCamPos.set(...fitPreset.pos);
        targetCamLook.set(...fitPreset.target);

        root.traverse((obj) => {
          const name = obj.name || "";
          const parentName = obj.parent?.name || "";
          const matchName = name || parentName;

          if (BUMPER_MESH_NAMES.has(name)) {
            bumperMeshes.push(obj);
          }

          if (WHEEL_RIM_NAMES.has(name)) {
            const wb = new THREE.Box3().setFromObject(obj);
            wb.getCenter(_center);
            wb.getSize(_size);
            const radius = Math.max(_size.y, _size.z) * 0.5;
            const sign: 1 | -1 = _center.x >= carCenter.x ? 1 : -1;
            const outerX = sign > 0 ? wb.max.x - 0.025 : wb.min.x + 0.025;
            const slotGroup = new THREE.Group();
            slotGroup.position.set(outerX, _center.y, _center.z);
            scene.add(slotGroup);
            wheelInsertSlots.push({ parent: slotGroup, radius, sign });
          }

          const mesh = obj as THREE.Mesh;
          if (!mesh.isMesh) return;
          mesh.castShadow = true;
          mesh.receiveShadow = true;

          const effectiveName = PAINT_MESH_NAMES.has(name)
            ? name
            : PAINT_MESH_NAMES.has(parentName)
              ? parentName
              : BUMPER_MESH_NAMES.has(name)
                ? name
                : BUMPER_MESH_NAMES.has(parentName)
                  ? parentName
                  : matchName;

          if (PAINT_MESH_NAMES.has(effectiveName)) {
            mesh.material = paintMat;
          } else if (BUMPER_MESH_NAMES.has(effectiveName)) {
            mesh.material = bumperMat;
          } else if (TRIM_MESH_NAMES.has(effectiveName)) {
            mesh.material = trimMat;
          } else if (effectiveName === "Side_Mirror") {
            mesh.material = mirrorMat;
          } else if (WHEEL_RIM_NAMES.has(effectiveName) || BOLT_NAMES.has(effectiveName)) {
            mesh.material = wheelRimMat;
          } else if (TIRE_NAMES.has(effectiveName)) {
            mesh.material = tireMat;
          } else if (effectiveName === "Glass_Car") {
            mesh.material = glassMat;
            mesh.castShadow = false;
            mesh.renderOrder = 3;
          } else if (effectiveName === "Front_Headlight") {
            mesh.material = headlightMat;
          } else if (effectiveName.startsWith("Back_Headlight")) {
            mesh.material = tailLightMat;
          } else if (effectiveName === "Inner" || effectiveName === "Driver_Car") {
            mesh.material = leatherMat;
          } else if (effectiveName === "Steering_Wheel") {
            mesh.material = steeringTrimMat;
          } else if (
            effectiveName === "Pipe" ||
            effectiveName === "Muffler" ||
            effectiveName === "Wheel_Axel" ||
            effectiveName === "Logo_Back" ||
            effectiveName === "Logo_Side"
          ) {
            mesh.material = trimMat;
          }
        });

        scene.add(root);
        rebuildWheelInserts(configRef.current.wheel.design);
        applyConfigRef.current?.(configRef.current);

        if (!isSoftwareGl) {
          renderer.compile(scene, camera);
        }
        setLoaded(true);
        requestRender();
      },
      (xhr) => {
        if (xhr.lengthComputable && !disposed) {
          setLoadProgress(Math.round((xhr.loaded / xhr.total) * 100));
        }
      },
      () => {
        if (!disposed) {
          onLoadErrorRef.current?.();
        }
      },
    );

    const onDoubleClick = () => {
      startTransitionRef.current?.("three-quarter");
    };
    renderer.domElement.addEventListener("dblclick", onDoubleClick);

    const onContextLost = (e: Event) => {
      e.preventDefault();
    };
    const onContextRestored = () => {
      requestRender();
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);
    renderer.domElement.addEventListener("webglcontextrestored", onContextRestored);

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || disposed) return;
      const w = entry.contentRect.width;
      const h = entry.contentRect.height;
      if (w < 10 || h < 10) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    });
    ro.observe(container);

    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      ro.disconnect();
      controls.removeEventListener("start", onControlStart);
      controls.removeEventListener("change", onControlChange);
      controls.dispose();
      renderer.domElement.removeEventListener("dblclick", onDoubleClick);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", onContextRestored);
      if (carRoot) disposeObjectTree(carRoot);
      for (const slot of wheelInsertSlots) {
        disposeObjectTree(slot.parent);
        scene.remove(slot.parent);
      }
      floorPoolGeo.dispose();
      floorPoolMat.dispose();
      floorPoolTex.dispose();
      shadowFloorGeo.dispose();
      shadowFloorMat.dispose();
      contactGeo.dispose();
      contactMat.dispose();
      contactTex.dispose();
      envTarget.dispose();
      paintMat.dispose();
      trimMat.dispose();
      mirrorMat.dispose();
      bumperMat.dispose();
      wheelRimMat.dispose();
      wheelSpokeMat.dispose();
      tireMat.dispose();
      glassMat.dispose();
      headlightMat.dispose();
      tailLightMat.dispose();
      leatherMat.dispose();
      steeringTrimMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [modelUrl]);

  return (
    <div className="relative h-full w-full select-none">
      <div
        ref={mountRef}
        className="absolute inset-0 cursor-grab touch-none active:cursor-grabbing"
        aria-label="Interactive 3D vehicle viewer — drag to orbit, scroll to zoom, double-click to reset"
      />

      {!loaded && (
        <div
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#000000]"
          aria-live="polite"
        >
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#9a9ca4]">
            Preparing 3D Showroom
          </p>
          <div className="h-px w-44 overflow-hidden bg-white/15">
            <div
              className="h-full bg-[#c6a77a] transition-[width] duration-200"
              style={{ width: `${Math.max(12, loadProgress)}%` }}
            />
          </div>
          <p className="text-[10px] text-[#8b8e96] tabular-nums">{loadProgress}%</p>
        </div>
      )}
    </div>
  );
}

export default InteractiveVehicle3D;
