import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  BufferGeometry,
  CanvasTexture,
  Float32BufferAttribute,
  Raycaster,
  RepeatWrapping,
  SRGBColorSpace,
  type BufferAttribute,
  type Group,
  Vector3,
} from "three";
import { peelWeight, revealMotion } from "@/lib/reveal";
import { useGLTF } from "@react-three/drei";

/*
 * One continuous fitted sheet, fitted against the loaded fastback mesh.
 * It peels front-to-rear as one cloth surface, with a soft woven finish.
 */

const SIDE_W = 1.3;
const Z_MIN = -2.3;
const Z_MAX = 2.48;
const NX = 40;
const NZ = 68;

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
  if (z > 0.85) return 0.92;
  if (z < -1.4) return 0.88;
  return 1;
}

function drapeHeight(x: number, z: number) {
  const ax = Math.abs(x);
  const width = bodyHalfWidth(z);
  const centerHeight = roofHeight(z);
  const topEdge = width * 0.9;
  const sideHeight = centerHeight - 0.045;
  if (ax <= topEdge) {
    const across = ax / topEdge;
    return centerHeight - 0.055 * across * across;
  }
  if (ax <= width) {
    return sideHeight - 0.09 * smoothstep(topEdge, width, ax);
  }
  if (ax <= SIDE_W) {
    return Math.max(0.025, (sideHeight - 0.09) * (1 - smoothstep(width, SIDE_W, ax)));
  }
  return 0.025;
}

export function CarCover() {
  const group = useRef<Group>(null);
  const { scene } = useGLTF("/models/mustang-fastback.glb");
  const clothTexture = useMemo(() => {
    const size = 128;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const context = canvas.getContext("2d");
    if (!context) return null;
    context.fillStyle = "#d8d5cf";
    context.fillRect(0, 0, size, size);
    for (let i = 0; i < size; i += 4) {
      context.fillStyle = i % 8 === 0 ? "#e5e2dc" : "#cac7c1";
      context.globalAlpha = 0.18;
      context.fillRect(i, 0, 1, size);
      context.fillRect(0, i, size, 1);
    }
    context.globalAlpha = 1;
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.wrapS = RepeatWrapping;
    texture.wrapT = RepeatWrapping;
    texture.repeat.set(12, 24);
    return texture;
  }, []);
  useEffect(() => () => clothTexture?.dispose(), [clothTexture]);
  const raycaster = useMemo(
    () => new Raycaster(new Vector3(0, 3.2, 0), new Vector3(0, -1, 0), 0, 4),
    [],
  );
  const bodySurfaces = useMemo(() => {
    const meshes: import("three").Object3D[] = [];
    scene.traverse((object) => {
      if (
        object.type === "Mesh" &&
        /^(Body_Back|Body_Top|Hood|Trunk|Glass_Car|Glass_Gaskets)$/.test(object.name)
      ) {
        meshes.push(object);
      }
    });
    return meshes;
  }, [scene]);
  const geometry = useMemo(() => {
    scene.updateMatrixWorld(true);
    const geo = new BufferGeometry();
    const positions: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];
    let heights = new Float32Array((NX + 1) * (NZ + 1));
    for (let iz = 0; iz <= NZ; iz++) {
      const z = Z_MIN + ((Z_MAX - Z_MIN) * iz) / NZ;
      for (let ix = 0; ix <= NX; ix++) {
        const x = -SIDE_W + ((SIDE_W * 2) * ix) / NX;
        raycaster.ray.origin.set(x, 3.2, z);
        const hit = raycaster.intersectObjects(bodySurfaces, false)[0];
        const topEdge = bodyHalfWidth(z) * 0.9;
        const fallback = drapeHeight(x, z);
        const surfaceY = hit ? Math.max(hit.point.y, fallback) : fallback;
        heights[iz * (NX + 1) + ix] =
          Math.abs(x) <= topEdge ? surfaceY + 0.13 : fallback + 0.13;
      }
    }

    // Soften the panel-to-panel joins while preserving the vehicle's broad form.
    for (let pass = 0; pass < 2; pass++) {
      const smoothed = Float32Array.from(heights);
      for (let iz = 1; iz < NZ; iz++) {
        for (let ix = 1; ix < NX; ix++) {
          const i = iz * (NX + 1) + ix;
          smoothed[i] =
            ((heights[i] ?? 0) * 4 +
              (heights[i - 1] ?? 0) +
              (heights[i + 1] ?? 0) +
              (heights[i - (NX + 1)] ?? 0) +
              (heights[i + (NX + 1)] ?? 0)) /
            8;
        }
      }
      heights = smoothed;
    }

    for (let iz = 0; iz <= NZ; iz++) {
      const z = Z_MIN + ((Z_MAX - Z_MIN) * iz) / NZ;
      for (let ix = 0; ix <= NX; ix++) {
        const x = -SIDE_W + ((SIDE_W * 2) * ix) / NX;
        positions.push(x, heights[iz * (NX + 1) + ix] ?? drapeHeight(x, z), z);
        uvs.push(ix / NX, iz / NZ);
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
    geo.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
    geo.computeVertexNormals();
    return geo;
  }, [bodySurfaces, raycaster, scene]);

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
    if (cover) {
      cover.visible = p < 0.999;
      cover.position.set(-0.85 * p, 0.06 * p, -0.95 * p);
      cover.rotation.set(0.05 * p, -0.025 * p, 0.07 * p);
    }
    const pos = geometry.getAttribute("position") as BufferAttribute;
    const arr = pos.array as Float32Array;
    const { xs, ys, zs } = base;

    for (let i = 0; i < arr.length; i += 3) {
      const x0 = xs[i / 3] ?? 0;
      const y0 = ys[i / 3] ?? 0;
      const z0 = zs[i / 3] ?? 0;
      // The mesh travels as one continuous sheet; only restrained folds
      // tighten with the pull instead of stretching vertices apart.
      const depth = clamp((Z_MAX - z0) / (Z_MAX - Z_MIN), 0, 1);
      const released = peelWeight(p, depth);
      const fold =
        Math.sin((x0 + z0 * 0.18) * 7) * 0.06 +
        Math.sin(z0 * 3.2 - x0 * 1.5) * 0.025 +
        Math.sin(z0 * 10.4 + x0 * 4.2) * 0.01;
      const gather =
        Math.sin(z0 * 7 + p * 11 + x0 * 2.2) * 0.07 +
        Math.sin(x0 * 11 - z0 * 4 + p * 8) * 0.035;
      const foldLine = Math.exp(-Math.pow((p - depth * 0.82) / 0.12, 2));
      const pulled = p * released;

      arr[i] = x0 - 1.2 * pulled;
      arr[i + 1] = Math.max(0.018, y0 + fold + released * (0.1 + gather) + foldLine * 0.07);
      arr[i + 2] = z0 - 1.45 * pulled;
    }

    pos.needsUpdate = true;
    geometry.computeVertexNormals();
  });

  return (
    <group ref={group}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          map={clothTexture}
          color="#f0eee9"
          roughness={0.84}
          metalness={0}
          sheen={0.62}
          sheenRoughness={0.58}
          sheenColor="#e8e5de"
          side={2}
        />
      </mesh>
    </group>
  );
}