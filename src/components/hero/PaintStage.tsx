import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import {
  ACESFilmicToneMapping,
  Box3,
  Color,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Vector3,
  type Material,
} from "three";

export interface PaintFinishConfig {
  readonly id: string;
  readonly name: string;
  readonly finishType: string;
  readonly hex: string;
  readonly metalness: number;
  readonly roughness: number;
  readonly clearcoatRoughness: number;
}

export type CameraPresetId = "three-quarter" | "front" | "side" | "rear";

const PAINT_MATERIAL_NAMES = new Set([
  "Body_Back_Baked",
  "Body_Bottom_Baked",
  "Body_Top_Baked",
  "Door_Baked",
  "Hood_Baked",
  "Trunk_Baked",
]);

const CAMERA_PRESETS: Record<CameraPresetId, readonly [number, number, number]> = {
  "three-quarter": [4.25, 1.38, 4.45],
  front: [0.05, 1.15, 6.15],
  side: [6.05, 1.12, 0.2],
  rear: [-4.3, 1.42, -4.35],
};

useGLTF.preload("/models/mustang-fastback.glb");

const TARGET_LOOK = new Vector3(0, 0.62, 0);

function ShowroomCar({ paint }: { readonly paint: PaintFinishConfig }) {
  const { scene: sourceScene } = useGLTF("/models/mustang-fastback.glb");
  const paintMaterialsRef = useRef<
    {
      material: MeshPhysicalMaterial;
      uniform: { value: Color };
    }[]
  >([]);
  const targetColorRef = useRef(new Color(paint.hex));

  useEffect(() => {
    targetColorRef.current.set(paint.hex);
  }, [paint.hex]);

  // Deep-clone scene and materials so the homepage hero model stays 100% untouched.
  const { clonedScene, disposableMaterials } = useMemo(() => {
    const clone = sourceScene.clone(true);
    clone.position.set(0, 0, 0);
    clone.updateMatrixWorld(true);
    const box = new Box3().setFromObject(clone);
    const center = box.getCenter(new Vector3());
    clone.position.set(-center.x, -box.min.y, -center.z);

    const createdMaterials: Material[] = [];
    const paintEntries: { material: MeshPhysicalMaterial; uniform: { value: Color } }[] = [];
    const cacheBySource = new Map<string, Material>();

    const initialColor = new Color(paint.hex);

    clone.traverse((obj) => {
      const mesh = obj as Mesh;
      if (!mesh.isMesh) return;
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      const origMat = mesh.material as Material | Material[];
      const remap = (m: Material): Material => {
        const key = `${m.uuid}:${m.name}`;
        const existing = cacheBySource.get(key);
        if (existing) return existing;

        const std = m as MeshStandardMaterial;
        const n = std.name ?? "";

        if (PAINT_MATERIAL_NAMES.has(n)) {
          const uniform = { value: initialColor.clone() };
          const physical = new MeshPhysicalMaterial({
            name: `${n}_Configurator`,
            color: 0xffffff,
            map: std.map ?? null,
            normalMap: std.normalMap ?? null,
            ...(std.normalScale ? { normalScale: std.normalScale.clone() } : {}),
            metalness: paint.metalness,
            roughness: paint.roughness,
            clearcoat: 1.0,
            clearcoatRoughness: paint.clearcoatRoughness,
            envMapIntensity: 1.55,
          });

          physical.customProgramCacheKey = () => "vantage-paint-lacquer-v1";
          physical.onBeforeCompile = (shader) => {
            shader.uniforms["uPaintColor"] = uniform;
            shader.fragmentShader =
              `uniform vec3 uPaintColor;\n` +
              shader.fragmentShader.replace(
                "#include <map_fragment>",
                `#include <map_fragment>
                {
                  float bakedLum = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
                  float isChromeDetail = smoothstep(0.14, 0.34, bakedLum);
                  diffuseColor.rgb = mix(uPaintColor, diffuseColor.rgb, isChromeDetail);
                }`,
              );
          };

          paintEntries.push({ material: physical, uniform });
          createdMaterials.push(physical);
          cacheBySource.set(key, physical);
          return physical;
        }

        const clonedStd = std.clone();
        if (n.includes("Glass")) {
          clonedStd.transparent = true;
          clonedStd.opacity = 0.72;
          clonedStd.roughness = 0.07;
          clonedStd.metalness = 1;
          clonedStd.envMapIntensity = 2.2;
        } else if (n.includes("Tire")) {
          clonedStd.roughness = 0.92;
          clonedStd.metalness = 0.05;
          clonedStd.envMapIntensity = 0.55;
        } else if (
          n.includes("Rim") ||
          n.includes("Bumper") ||
          n.includes("Grill") ||
          n.includes("Handle") ||
          n.includes("Mirror") ||
          n.includes("Bolt") ||
          n.includes("Axel") ||
          n.includes("Pipe") ||
          n.includes("Muffler") ||
          n.includes("Wipers") ||
          n.includes("Luggage")
        ) {
          clonedStd.metalness = 1;
          clonedStd.roughness = 0.22;
          clonedStd.envMapIntensity = 2.0;
        } else if (n.includes("Headlight")) {
          clonedStd.emissiveIntensity = Math.max(clonedStd.emissiveIntensity, 0.95);
          clonedStd.envMapIntensity = 1.6;
        } else {
          clonedStd.envMapIntensity = 0.95;
        }
        clonedStd.needsUpdate = true;
        createdMaterials.push(clonedStd);
        cacheBySource.set(key, clonedStd);
        return clonedStd;
      };

      mesh.material = Array.isArray(origMat) ? origMat.map(remap) : remap(origMat);
    });

    paintMaterialsRef.current = paintEntries;
    return { clonedScene: clone, disposableMaterials: createdMaterials };
    // Build once per mount; live paint updates lerp smoothly in useFrame.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sourceScene]);

  useEffect(() => {
    return () => {
      for (const mat of disposableMaterials) {
        mat.dispose();
      }
    };
  }, [disposableMaterials]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const alpha = 1 - Math.exp(-dt * 8.5);
    const targetColor = targetColorRef.current;

    for (const entry of paintMaterialsRef.current) {
      entry.uniform.value.lerp(targetColor, alpha);
      entry.material.metalness += (paint.metalness - entry.material.metalness) * alpha;
      entry.material.roughness += (paint.roughness - entry.material.roughness) * alpha;
      entry.material.clearcoatRoughness +=
        (paint.clearcoatRoughness - entry.material.clearcoatRoughness) * alpha;
    }
  });

  return <primitive object={clonedScene} />;
}

function ShowroomPlinth() {
  return (
    <group position={[0, -0.004, 0]}>
      {/* Subtle dark architectural turntable disk contrasting cleanly against pure black */}
      <mesh receiveShadow position={[0, -0.045, 0]}>
        <cylinderGeometry args={[3.55, 3.62, 0.09, 96]} />
        <meshStandardMaterial
          color="#1a1d23"
          roughness={0.38}
          metalness={0.55}
          envMapIntensity={1.1}
        />
      </mesh>
      {/* Inner satin sheen stage ring */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.002, 0]} receiveShadow>
        <ringGeometry args={[3.49, 3.55, 96]} />
        <meshStandardMaterial
          color="#d2d8e2"
          emissive="#c4ccd8"
          emissiveIntensity={0.45}
          roughness={0.28}
          metalness={0.85}
        />
      </mesh>
      {/* Outer wide dark showroom floor */}
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.092, 0]} receiveShadow>
        <circleGeometry args={[18, 64]} />
        <meshStandardMaterial color="#050507" roughness={0.62} metalness={0.25} />
      </mesh>
    </group>
  );
}

function CameraRig({
  preset,
  controlsRef,
}: {
  readonly preset: CameraPresetId;
  readonly controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { camera } = useThree();
  const desiredPosRef = useRef(new Vector3(...CAMERA_PRESETS[preset]));
  const animatingRef = useRef(false);

  useEffect(() => {
    const coords = CAMERA_PRESETS[preset];
    desiredPosRef.current.set(coords[0], coords[1], coords[2]);
    animatingRef.current = true;
  }, [preset]);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const cancelOnDrag = () => {
      animatingRef.current = false;
    };
    controls.addEventListener("start", cancelOnDrag);
    return () => {
      controls.removeEventListener("start", cancelOnDrag);
    };
  }, [controlsRef]);

  useFrame((_, delta) => {
    if (!animatingRef.current) return;
    const alpha = 1 - Math.exp(-Math.min(delta, 0.05) * 6.5);
    camera.position.lerp(desiredPosRef.current, alpha);
    const controls = controlsRef.current;
    if (controls) {
      controls.target.lerp(TARGET_LOOK, alpha);
      controls.update();
    }
    if (camera.position.distanceTo(desiredPosRef.current) < 0.025) {
      camera.position.copy(desiredPosRef.current);
      animatingRef.current = false;
    }
  });

  return null;
}

export default function PaintStage({
  paint,
  cameraPreset,
}: {
  readonly paint: PaintFinishConfig;
  readonly cameraPreset: CameraPresetId;
}) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [...CAMERA_PRESETS["three-quarter"]], fov: 32, near: 0.1, far: 60 }}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: ACESFilmicToneMapping,
        toneMappingExposure: 1.12,
      }}
      className="h-full w-full cursor-grab active:cursor-grabbing"
    >
      {/* Subtle architectural dark-silver studio illumination */}
      <Environment resolution={256} frames={1}>
        <color attach="background" args={["#181b22"]} />
        <Lightformer
          intensity={3.0}
          position={[0, 7, 0]}
          scale={[14, 5, 1]}
          rotation-x={Math.PI / 2}
          color="#f7f9fc"
        />
        <Lightformer
          intensity={3.4}
          position={[-4, 5, 2]}
          scale={[10, 0.8, 1]}
          rotation={[0.35, 0.4, 0.25]}
          color="#ffffff"
        />
        <Lightformer
          intensity={3.2}
          position={[4.5, 4.5, 3]}
          scale={[10, 0.7, 1]}
          rotation={[0.3, -0.45, -0.2]}
          color="#f3f4f7"
        />
        <Lightformer intensity={1.6} position={[0, 2.2, -7]} scale={[12, 2.5, 1]} color="#dbe2ef" />
        <Lightformer
          intensity={1.1}
          position={[6, 1.5, 4]}
          scale={[6, 2, 1]}
          rotation-y={-Math.PI / 2.4}
          color="#eef1f6"
        />
      </Environment>

      <ambientLight intensity={0.28} color="#eef1f7" />
      <directionalLight
        position={[5.5, 8.5, 5]}
        intensity={1.65}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0003}
      />
      <spotLight
        position={[-6, 6.5, -5.5]}
        angle={0.58}
        penumbra={1}
        intensity={48}
        distance={28}
        decay={2}
        color="#d7dfed"
      />
      <spotLight
        position={[0, 7, 6]}
        angle={0.62}
        penumbra={1}
        intensity={26}
        distance={22}
        decay={2}
        color="#f6f7fa"
      />

      <ShowroomCar paint={paint} />
      <ShowroomPlinth />
      <ContactShadows
        position={[0, 0.004, 0]}
        opacity={0.72}
        scale={9}
        blur={1.9}
        far={2.8}
        color="#000000"
      />

      <OrbitControls
        ref={controlsRef}
        target={[TARGET_LOOK.x, TARGET_LOOK.y, TARGET_LOOK.z]}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        minPolarAngle={Math.PI / 3.4}
        maxPolarAngle={Math.PI / 2.06}
        minDistance={5.2}
        maxDistance={7.4}
      />
      <CameraRig preset={cameraPreset} controlsRef={controlsRef} />
    </Canvas>
  );
}
