import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  BufferGeometry,
  Float32BufferAttribute,
  type BufferAttribute,
  type Group,
} from "three";
import { peelWeight, revealMotion } from "@/lib/reveal";

/*
 * A single close-fitting sheet, shaped to the loaded fastback proportions.
 * The leading edge peels away first; the remaining cloth stays on its fitted
 * car surface until the moving fold line reaches it.
 */

const HALF_W = 0.94;
const SIDE_W = 1.3;
const Z_MIN = -2.3;
const Z_MAX = 2.48;
const NX = 56;
const NZ = 96;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** Approximate the model's trunk, fastback, roof, windshield and hood profile. */
function roofHeight(z: number) {
  if (z < -1.45) return 0.86 + 0.12 * smoothstep(Z_MIN, -1.45, z);
  if (z < -0.65) return 0.98 + 0.36 * smoothstep(-1.45, -0.65, z);
  if (z < 0.05) return 1.34;
  if (z < 0.88) return 1.34 - 0.31 * smoothstep(0.05, 0.88, z);
  if (z < 1.45) return 1.03 - 0.15 * smoothstep(0.88, 1.45, z);
  return 0.88 - 0.13 * smoothstep(1.45, Z_MAX, z);
}

function bodyHalfWidth(z: number) {
  if (z > 0.85) return 0.83;
  if (z < -1.4) return 0.78;
  return 0.92;
}

function drapeHeight(x: number, z: number) {
  const ax = Math.abs(x);
  const width = bodyHalfWidth(z);
  const centerHeight = roofHeight(z);
  const sideShoulder = centerHeight - 0.12;
  if (ax <= width * 0.72) {
    const across = ax / (width * 0.72);
    return centerHeight - 0.1 * across * across;
  }
  if (ax <= width) {
    return sideShoulder - 0.34 * smoothstep(width * 0.72, width, ax);
  }
  if (ax <= SIDE_W) {
    return Math.max(0.025, (sideShoulder - 0.34) * (1 - smoothstep(width, SIDE_W, ax)));
  }
  return 0.025;
}

export function CarCover() {
  const group = useRef<Group>(null);
  const geometry = useMemo(() => {
    const geo = new BufferGeometry();
    const positions: number[] = [];
    const indices: number[] = [];
    for (let iz = 0; iz <= NZ; iz++) {
      const z = Z_MIN + ((Z_MAX - Z_MIN) * iz) / NZ;
      for (let ix = 0; ix <= NX; ix++) {
        const x = -SIDE_W + ((SIDE_W * 2) * ix) / NX;
        positions.push(x, drapeHeight(x, z), z);
      }
    }
    const row = NX + 1;
    for (let iz = 0; iz < NZ; iz++) {
      for (let ix = 0; ix < NX; ix++) {
        const a = iz * row + ix;
        indices.push(a, a + row, a + 1, a + 1, a + row, a + row + 1);
      }
    }
    geo.setIndex(indices);
    geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
    geo.computeVertexNormals();
    return geo;
  }, []);

  const base = useMemo(() => {
    const pos = geometry.getAttribute("position") as BufferAttribute;
    const arr = pos.array as Float32Array;
    const xs = new Float32Array(arr.length / 3);
    const ys = new Float32Array(arr.length / 3);
    const zs = new Float32Array(arr.length / 3);
    for (let i = 0; i < arr.length; i += 3) {
      xs[i / 3] = arr[i] ?? 0;
      ys[i / 3] = arr[i + 1] ?? 0;
      zs[i / 3] = arr[i + 2] ?? 0;
    }
    return { xs, ys, zs };
  }, [geometry]);

  useFrame(() => {
    const p = revealMotion.value;
    const cover = group.current;
    if (cover) cover.visible = p < 0.999;
    const pos = geometry.getAttribute("position") as BufferAttribute;
    const arr = pos.array as Float32Array;
    const { xs, ys, zs } = base;

    for (let i = 0; i < arr.length; i += 3) {
      const x0 = xs[i / 3] ?? 0;
      const y0 = ys[i / 3] ?? 0;
      const z0 = zs[i / 3] ?? 0;
      const depth = clamp((Z_MAX - z0) / (Z_MAX - Z_MIN), 0, 1);
      const released = peelWeight(p, depth);

      // A quiet broad ripple follows the moving edge; folds stay small and
      // gather in the released part instead of inflating the whole sheet.
      const fold = Math.sin((x0 + z0 * 0.22) * 7 + p * 8) * 0.035;
      const gather = Math.sin((x0 - z0 * 0.15) * 11 + p * 5) * 0.018;
      const foldLine = Math.exp(-Math.pow((p - depth) / 0.13, 2));

      arr[i] = x0 - 3.8 * p * released;
      arr[i + 1] = Math.max(
        0.018,
        y0 + released * (0.35 + fold + gather) + foldLine * 0.12,
      );
      arr[i + 2] = z0 - 2.7 * p * released;
    }

    pos.needsUpdate = true;
    geometry.computeVertexNormals();
  });

  return (
    <group ref={group}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#cfccc4"
          roughness={0.94}
          metalness={0}
          sheen={0.55}
          sheenRoughness={0.7}
          sheenColor="#e8e5de"
          side={2}
        />
      </mesh>
    </group>
  );
}