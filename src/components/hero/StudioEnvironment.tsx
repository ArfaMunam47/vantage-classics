import { useEffect, useMemo } from "react";
import { Environment, Lightformer } from "@react-three/drei";
import { CanvasTexture } from "three";

/*
 * Seamless dark automotive studio: no hard-edged background wall boxes or
 * rectangular floor seams. A radially feathered wet-look studio floor keeps
 * the warm amber headlight reflections, red taillight wash, and contact shadows
 * while dissolving invisibly into the homepage background (#010203).
 */

function createFloorAlphaMap() {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, size * 0.08, half, half, half);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(0.28, "#f0f0f0");
  grad.addColorStop(0.52, "#787878");
  grad.addColorStop(0.76, "#181818");
  grad.addColorStop(1, "#000000");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  return new CanvasTexture(canvas);
}

function createContactShadowMap() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const half = size / 2;
  ctx.clearRect(0, 0, size, size);
  const grad = ctx.createRadialGradient(half, half, size * 0.05, half, half, half);
  grad.addColorStop(0, "rgba(0,0,0,0.88)");
  grad.addColorStop(0.55, "rgba(0,0,0,0.48)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  return new CanvasTexture(canvas);
}

export function StudioEnvironment() {
  const floorAlpha = useMemo(() => createFloorAlphaMap(), []);
  const contactShadow = useMemo(() => createContactShadowMap(), []);

  useEffect(
    () => () => {
      floorAlpha?.dispose();
      contactShadow?.dispose();
    },
    [floorAlpha, contactShadow],
  );

  return (
    <group>
      {/* Local image-based lighting: soft overhead strips shape both paint and silk folds */}
      <Environment resolution={256} frames={1}>
        <color attach="background" args={["#020203"]} />
        <Lightformer
          intensity={2.6}
          position={[0, 6.2, 0]}
          scale={[13, 3.8, 1]}
          rotation-x={Math.PI / 2}
          color="#ffffff"
        />
        <Lightformer
          intensity={4.8}
          position={[-2, 5.2, -1]}
          scale={[9, 0.45, 1]}
          rotation={[0.3, 0, 0.55]}
          color="#ffffff"
        />
        <Lightformer
          intensity={4.2}
          position={[2.4, 4.6, 2]}
          scale={[8.5, 0.4, 1]}
          rotation={[0.25, 0, -0.4]}
          color="#f4f2ee"
        />
        <Lightformer
          intensity={1.5}
          position={[6.5, 1.8, 4]}
          scale={[4.5, 1.4, 1]}
          rotation-y={-Math.PI / 2.6}
          color="#ffd7b0"
        />
        <Lightformer
          intensity={1.3}
          position={[-7, 2.2, -2.5]}
          scale={[6, 2.2, 1]}
          rotation-y={Math.PI / 2.4}
          color="#dfe4ee"
        />
        <Lightformer
          intensity={1.1}
          position={[0, 2.6, 7.5]}
          scale={[7, 2.5, 1]}
          rotation-y={Math.PI}
          color="#e8eaf0"
        />
      </Environment>

      {/* Radially feathered dark studio floor: preserves reflections with zero rectangular border */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 0]} receiveShadow renderOrder={-2}>
        <circleGeometry args={[18, 72]} />
        <meshStandardMaterial
          color="#060608"
          roughness={0.38}
          metalness={0.68}
          envMapIntensity={0.62}
          alphaMap={floorAlpha}
          transparent
          depthWrite={false}
        />
      </mesh>

      {/* Grounded contact shadow directly beneath the vehicle and silk skirt */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.004, 0]} renderOrder={-1}>
        <planeGeometry args={[4.6, 7.4]} />
        <meshBasicMaterial map={contactShadow} transparent depthWrite={false} opacity={0.78} />
      </mesh>

      {/* Cinematic lighting rig: warm key + soft cool rim + gentle wrap fill for silk folds */}
      <ambientLight intensity={0.22} color="#e2e5ec" />
      <hemisphereLight args={["#cfd5e2", "#09090b", 0.32]} />
      <spotLight
        position={[7, 8.5, 5.2]}
        angle={0.58}
        penumbra={1}
        intensity={96}
        distance={38}
        decay={2}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.025}
      />
      <spotLight
        position={[-7.2, 6.2, -6.5]}
        angle={0.65}
        penumbra={1}
        intensity={62}
        distance={38}
        decay={2}
        color="#d4dce9"
      />
      <spotLight
        position={[0, 5.6, -9]}
        angle={0.72}
        penumbra={1}
        intensity={42}
        distance={30}
        decay={2}
        color="#a7b0c2"
      />
      <pointLight
        position={[0, 1.1, 6.5]}
        intensity={4.6}
        distance={9.5}
        decay={2}
        color="#ffb877"
      />
    </group>
  );
}
