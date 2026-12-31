import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import {
  Box3,
  BufferGeometry,
  CanvasTexture,
  DoubleSide,
  Float32BufferAttribute,
  Raycaster,
  RepeatWrapping,
  SRGBColorSpace,
  Vector3,
  type BufferAttribute,
  type Group,
  type MeshPhysicalMaterial,
  type Object3D,
} from "three";
import { peelWeight, revealMotion } from "@/lib/reveal";

/*
 * One continuous luxury white silk cover draped over the loaded fastback mesh.
 * Built from an exterior-only raycast heightfield with morphological dilation,
 * a chamfer-distance skirt draping seamlessly to the floor on all four sides,
 * Laplacian silk smoothing, and a strict zero-clip lower bound so the car body
 * never pokes holes through the fabric at rest or while peeling front-to-rear.
 */

const X_HALF = 1.56;
const Z_MIN = -2.96;
const Z_MAX = 3.0;
const NX = 64;
const NZ = 96;
const COLS = NX + 1;
const ROWS = NZ + 1;
const CELL_X = (X_HALF * 2) / NX;
const CELL_Z = (Z_MAX - Z_MIN) / NZ;

const FLOOR_Y = 0.014;
const SILK_CLEARANCE = 0.048;
const EDGE_HOLD_DIST = 0.09;
const SKIRT_DROP_DIST = 0.52;

const EXCLUDED_PARTS =
  /^(Inner|Steering_Wheel|Wheel_Axel|Muffler|Pipe|Bolt_|Logo_|Plate|Filler|Luggage_Lock|Support_Wire|Wire|Wipers)/;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

function createSilkTexture() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#eceae5";
  ctx.fillRect(0, 0, size, size);

  // Subtle satin micro-weave (low contrast so folds read smoothly, never noisy)
  for (let i = 0; i < size; i += 2) {
    ctx.fillStyle = i % 4 === 0 ? "rgba(255,255,255,0.22)" : "rgba(195,192,186,0.16)";
    ctx.fillRect(i, 0, 1, size);
    ctx.fillStyle = i % 4 === 0 ? "rgba(255,255,255,0.14)" : "rgba(190,187,181,0.12)";
    ctx.fillRect(0, i, size, 1);
  }

  // Faint tonal silk shimmer variation
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, "rgba(255,255,255,0.06)");
  grad.addColorStop(0.5, "rgba(210,208,202,0.04)");
  grad.addColorStop(1, "rgba(255,255,255,0.06)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  texture.repeat.set(8, 12);
  texture.anisotropy = 4;
  return texture;
}

export function CarCover() {
  const group = useRef<Group>(null);
  const lastProgress = useRef(-1);
  const { scene } = useGLTF("/models/mustang-fastback.glb");

  const clothTexture = useMemo(() => createSilkTexture(), []);
  useEffect(() => () => clothTexture?.dispose(), [clothTexture]);

  const exteriorMeshes = useMemo(() => {
    const meshes: Object3D[] = [];
    scene.traverse((object) => {
      if (object.type === "Mesh" && !EXCLUDED_PARTS.test(object.name)) {
        meshes.push(object);
      }
    });
    return meshes;
  }, [scene]);

  const { geometry, base, skirtMask } = useMemo(() => {
    scene.updateMatrixWorld(true);

    // Ensure alignment matches CarModel's grounded center even if mounted in any order.
    const modelBox = new Box3().setFromObject(scene);
    const modelCenter = modelBox.getCenter(new Vector3());
    const shiftX = Math.abs(modelCenter.x) > 0.001 ? -modelCenter.x : 0;
    const shiftY = Math.abs(modelBox.min.y) > 0.001 ? -modelBox.min.y : 0;
    const shiftZ = Math.abs(modelCenter.z) > 0.001 ? -modelCenter.z : 0;

    const raycaster = new Raycaster(new Vector3(), new Vector3(0, -1, 0), 0, 5);
    const count = COLS * ROWS;
    const rawY = new Float32Array(count).fill(-1);

    // Stage 1: Exact top-down raycast onto all exterior vehicle geometry.
    for (let iz = 0; iz <= NZ; iz++) {
      const z = Z_MIN + iz * CELL_Z;
      for (let ix = 0; ix <= NX; ix++) {
        const x = -X_HALF + ix * CELL_X;
        raycaster.ray.origin.set(x - shiftX, 3.6 - shiftY, z - shiftZ);
        const hit = raycaster.intersectObjects(exteriorMeshes, false)[0];
        if (hit) {
          const y = hit.point.y + shiftY;
          if (y > 0.02) {
            rawY[iz * COLS + ix] = y;
          }
        }
      }
    }

    // Stage 2: Morphological max dilation (radius 2) so silk bridges panel seams,
    // wiper troughs, grille recesses, headlight sockets, and sharp fender lips.
    const dilatedY = new Float32Array(count).fill(-1);
    const rad = 2;
    for (let iz = 0; iz <= NZ; iz++) {
      for (let ix = 0; ix <= NX; ix++) {
        let best = -1;
        for (let dz = -rad; dz <= rad; dz++) {
          const nz = iz + dz;
          if (nz < 0 || nz > NZ) continue;
          for (let dx = -rad; dx <= rad; dx++) {
            const nx = ix + dx;
            if (nx < 0 || nx > NX) continue;
            const d2 = dx * dx + dz * dz;
            if (d2 > 5) continue;
            const v = rawY[nz * COLS + nx] ?? -1;
            if (v > best) best = v;
          }
        }
        dilatedY[iz * COLS + ix] = best;
      }
    }

    // Stage 3: Two-pass chamfer distance transform from the dilated car hull so
    // the fabric drapes smoothly down to the studio floor on all four sides.
    const INF = 1e6;
    const dist = new Float32Array(count);
    const edgeHeight = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      if ((dilatedY[i] ?? -1) >= 0) {
        dist[i] = 0;
        edgeHeight[i] = dilatedY[i] ?? 0;
      } else {
        dist[i] = INF;
        edgeHeight[i] = 0;
      }
    }

    const diagStep = Math.hypot(CELL_X, CELL_Z);
    const relax = (i: number, ni: number, step: number) => {
      const nd = (dist[ni] ?? INF) + step;
      if (nd < (dist[i] ?? INF)) {
        dist[i] = nd;
        edgeHeight[i] = edgeHeight[ni] ?? 0;
      }
    };

    // Forward pass
    for (let iz = 0; iz <= NZ; iz++) {
      for (let ix = 0; ix <= NX; ix++) {
        const i = iz * COLS + ix;
        if (ix > 0) relax(i, i - 1, CELL_X);
        if (iz > 0) relax(i, i - COLS, CELL_Z);
        if (ix > 0 && iz > 0) relax(i, i - COLS - 1, diagStep);
        if (ix < NX && iz > 0) relax(i, i - COLS + 1, diagStep);
      }
    }
    // Backward pass
    for (let iz = NZ; iz >= 0; iz--) {
      for (let ix = NX; ix >= 0; ix--) {
        const i = iz * COLS + ix;
        if (ix < NX) relax(i, i + 1, CELL_X);
        if (iz < NZ) relax(i, i + COLS, CELL_Z);
        if (ix < NX && iz < NZ) relax(i, i + COLS + 1, diagStep);
        if (ix > 0 && iz < NZ) relax(i, i + COLS - 1, diagStep);
      }
    }

    // Build initial heightfield combining the car envelope and draped skirts.
    let heights = new Float32Array(count);
    const skirtWeights = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const d = dist[i] ?? 0;
      const bodyY = dilatedY[i] ?? -1;
      if (bodyY >= 0) {
        heights[i] = bodyY + SILK_CLEARANCE;
        skirtWeights[i] = 0;
      } else {
        const startH = (edgeHeight[i] ?? 0.6) + SILK_CLEARANCE;
        const dropT = smoothstep(EDGE_HOLD_DIST, EDGE_HOLD_DIST + SKIRT_DROP_DIST, d);
        heights[i] = startH * (1 - dropT) + FLOOR_Y * dropT;
        skirtWeights[i] = smoothstep(0.02, 0.34, d) * (1 - 0.35 * smoothstep(0.45, 0.65, d));
      }
    }

    // Stage 4: Smooth Laplacian passes to create continuous flowing silk curvature
    // while strictly clamping above the real car mesh to guarantee zero holes.
    const smoothPass = (src: Float32Array) => {
      const dst = Float32Array.from(src);
      for (let iz = 1; iz < NZ; iz++) {
        for (let ix = 1; ix < NX; ix++) {
          const i = iz * COLS + ix;
          dst[i] =
            ((src[i] ?? 0) * 4 +
              (src[i - 1] ?? 0) +
              (src[i + 1] ?? 0) +
              (src[i - COLS] ?? 0) +
              (src[i + COLS] ?? 0)) /
            8;
        }
      }
      return dst;
    };

    for (let pass = 0; pass < 4; pass++) {
      heights = smoothPass(heights);
    }

    for (let i = 0; i < count; i++) {
      const d = dist[i] ?? 0;
      const bodyY = dilatedY[i] ?? -1;
      const rawBody = rawY[i] ?? -1;
      if (bodyY >= 0) {
        heights[i] = Math.max(heights[i] ?? 0, bodyY + SILK_CLEARANCE * 0.92);
      } else if (d < EDGE_HOLD_DIST) {
        // Hold height over vertical front/rear bumpers and side sills before dropping.
        heights[i] = Math.max(heights[i] ?? 0, (edgeHeight[i] ?? 0) + SILK_CLEARANCE * 0.85);
      }
      if (rawBody >= 0) {
        heights[i] = Math.max(heights[i] ?? 0, rawBody + SILK_CLEARANCE);
      }
      heights[i] = Math.max(FLOOR_Y, heights[i] ?? FLOOR_Y);
    }

    // One gentle final softening pass while preserving guaranteed minimum clearance.
    const polished = smoothPass(heights);
    for (let i = 0; i < count; i++) {
      const rawBody = rawY[i] ?? -1;
      const floor = rawBody >= 0 ? rawBody + SILK_CLEARANCE * 0.9 : FLOOR_Y;
      heights[i] = Math.max(floor, polished[i] ?? floor);
    }

    // Stage 5: Assemble continuous indexed BufferGeometry with outward normals.
    const geo = new BufferGeometry();
    const positions = new Float32Array(count * 3);
    const uvs = new Float32Array(count * 2);
    const indices: number[] = [];

    const baseXs = new Float32Array(count);
    const baseYs = new Float32Array(count);
    const baseZs = new Float32Array(count);

    for (let iz = 0; iz <= NZ; iz++) {
      const z = Z_MIN + iz * CELL_Z;
      for (let ix = 0; ix <= NX; ix++) {
        const i = iz * COLS + ix;
        const x = -X_HALF + ix * CELL_X;
        const y = heights[i] ?? FLOOR_Y;

        // Subtle organic hem flare along the skirt edges so the sheet pools naturally.
        const hemWeight = smoothstep(0.18, 0.56, dist[i] ?? 0);
        const angle = Math.atan2(z, x);
        const hemWave =
          (Math.sin(angle * 7 + 0.4) * 0.014 + Math.sin(angle * 13 - 0.8) * 0.008) *
          hemWeight *
          (1 - smoothstep(0.12, 0.55, y));

        const finalY = Math.max(FLOOR_Y, y + Math.max(0, hemWave));

        positions[i * 3] = x;
        positions[i * 3 + 1] = finalY;
        positions[i * 3 + 2] = z;

        baseXs[i] = x;
        baseYs[i] = finalY;
        baseZs[i] = z;

        uvs[i * 2] = ix / NX;
        uvs[i * 2 + 1] = iz / NZ;
      }
    }

    for (let iz = 0; iz < NZ; iz++) {
      for (let ix = 0; ix < NX; ix++) {
        const a = iz * COLS + ix;
        const b = a + COLS;
        const c = a + 1;
        const d = b + 1;
        // Counter-clockwise winding when viewed from above (+Y normal).
        indices.push(a, b, c, c, b, d);
      }
    }

    geo.setIndex(indices);
    geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
    geo.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
    geo.computeVertexNormals();
    geo.computeBoundingSphere();

    return {
      geometry: geo,
      base: { xs: baseXs, ys: baseYs, zs: baseZs },
      skirtMask: skirtWeights,
    };
  }, [exteriorMeshes, scene]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  const materialRef = useRef<MeshPhysicalMaterial>(null);

  useFrame(() => {
    const p = revealMotion.value;
    const exit = smoothstep(0.68, 0.99, p);
    const fade = 1 - smoothstep(0.76, 0.985, p);
    const cover = group.current;
    if (cover) {
      cover.visible = p < 0.996;
      cover.position.set(-0.9 * p - 1.45 * exit, 0.06 * p + 0.12 * exit, -1.0 * p - 1.75 * exit);
      cover.rotation.set(0.05 * p + 0.04 * exit, -0.025 * p, 0.07 * p + 0.05 * exit);
    }

    if (materialRef.current) {
      materialRef.current.opacity = fade;
      materialRef.current.depthWrite = fade > 0.55;
    }

    // Skip expensive per-vertex work when progress hasn't changed.
    if (Math.abs(p - lastProgress.current) < 0.00008) return;
    lastProgress.current = p;

    const pos = geometry.getAttribute("position") as BufferAttribute;
    const arr = pos.array as Float32Array;
    const { xs, ys, zs } = base;
    const spanZ = Z_MAX - Z_MIN;

    for (let i = 0; i < xs.length; i++) {
      const x0 = xs[i] ?? 0;
      const y0 = ys[i] ?? FLOOR_Y;
      const z0 = zs[i] ?? 0;
      const skirt = skirtMask[i] ?? 0;

      const depth = clamp((Z_MAX - z0) / spanZ, 0, 1);
      const released = peelWeight(p, depth);
      const pulled = p * released;

      // Rest state: clean silhouette across roof/hood with soft vertical pleats ONLY
      // along the hanging skirt (always non-negative offset on the car body so zero clipping).
      const sideBias = Math.sign(x0 || 1);
      const skirtPleat =
        (0.5 + 0.5 * Math.sin(z0 * 5.2 + sideBias * 0.9)) * 0.026 * skirt +
        (0.5 + 0.5 * Math.sin(x0 * 6.4)) * 0.016 * skirt;

      // Subtle directional tension along the peel front (no circular egg-carton bumps).
      const u = x0 * 0.58 + z0 * 0.81;
      const foldLine = Math.exp(-Math.pow((p - depth * 0.82) / 0.14, 2)) * clamp(p * 6, 0, 1);
      const tensionWave = (0.5 + 0.5 * Math.sin(u * 4.2 + p * 7.0)) * 0.045;
      const trailingEase = (0.5 + 0.5 * Math.sin(u * 2.6 - p * 4.0)) * 0.028;

      const lift =
        skirtPleat + released * (0.095 + trailingEase) + foldLine * (0.055 + tensionWave * 0.65);

      const idx = i * 3;
      arr[idx] = x0 - 1.2 * pulled;
      arr[idx + 1] = Math.max(FLOOR_Y, y0 + lift);
      arr[idx + 2] = z0 - 1.45 * pulled;
    }

    pos.needsUpdate = true;
    geometry.computeVertexNormals();
  });

  return (
    <group ref={group}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          ref={materialRef}
          map={clothTexture}
          color="#f1efea"
          roughness={0.62}
          metalness={0.02}
          sheen={0.85}
          sheenRoughness={0.36}
          sheenColor="#ffffff"
          envMapIntensity={0.95}
          transparent
          opacity={1}
          side={DoubleSide}
        />
      </mesh>
    </group>
  );
}
