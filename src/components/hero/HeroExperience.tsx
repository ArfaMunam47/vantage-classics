import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ACESFilmicToneMapping, MathUtils, type Camera } from "three";
import { clamp01, revealMotion, smoothstep, useRevealFlags } from "@/lib/reveal";
import { StudioEnvironment } from "./StudioEnvironment";
import { CarModel } from "./CarModel";
import { CarCover } from "./CarCover";

const CAMERA_START = [5.6, 1.95, 6.3] as const;
const CAMERA_END = [5.0, 1.65, 6.15] as const;
const TARGET_START = [0, 0.9, 0] as const;
const TARGET_END = [0, 0.78, -0.35] as const;

function CameraRig() {
  const { camera, size } = useThree();
  const parallax = useRef({ x: 0, y: 0 });
  const revealed = useRevealFlags((s) => s.revealed);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const reducedMotion = useRevealFlags.getState().reducedMotion;
    const dampSpeed = revealMotion.dragging ? 10 : 5.2;
    const damped = reducedMotion
      ? revealMotion.target
      : MathUtils.damp(revealMotion.value, revealMotion.target, dampSpeed, dt);
    revealMotion.value =
      Math.abs(revealMotion.target - damped) < 0.002 ? revealMotion.target : damped;
    const wasRevealed = useRevealFlags.getState().revealed;
    const complete = wasRevealed ? revealMotion.value > 0.97 : revealMotion.value >= 0.992;
    if (complete !== wasRevealed) {
      useRevealFlags.getState().setRevealed(complete);
    }

    const p = smoothstep(revealMotion.value);
    const t = state.clock.elapsedTime;
    const portrait = size.width / size.height < 0.85;
    const distance = portrait ? 1.54 : 1;

    // Calm idle drift + gentle parallax, kept subtle to stay cinematic
    const swayX = Math.sin(t * 0.16) * 0.14;
    const swayY = Math.sin(t * 0.11) * 0.05;
    parallax.current.x = MathUtils.damp(parallax.current.x, revealMotion.parallax.x, 3, dt);
    parallax.current.y = MathUtils.damp(parallax.current.y, revealMotion.parallax.y, 3, dt);
    const parallaxScale = revealed ? 0.32 : 0.5;

    const cam = camera as Camera;
    cam.position.set(
      MathUtils.lerp(CAMERA_START[0], CAMERA_END[0], p) * distance +
        swayX +
        parallax.current.x * parallaxScale,
      MathUtils.lerp(CAMERA_START[1], CAMERA_END[1], p) * distance +
        swayY -
        parallax.current.y * parallaxScale * 0.5,
      MathUtils.lerp(CAMERA_START[2], CAMERA_END[2], p) * distance,
    );
    cam.lookAt(
      MathUtils.lerp(TARGET_START[0], TARGET_END[0], p) - parallax.current.x * 0.25,
      MathUtils.lerp(TARGET_START[1], TARGET_END[1], p) +
        (portrait ? 0.08 : 0) +
        parallax.current.y * 0.15,
      MathUtils.lerp(TARGET_START[2], TARGET_END[2], p),
    );
  });

  // Wider field of view on portrait screens so the car always fits
  useEffect(() => {
    const wide = size.width / size.height >= 0.85;
    (camera as Camera & { fov: number }).fov = wide ? 32 : 46;
    (camera as Camera & { updateProjectionMatrix: () => void }).updateProjectionMatrix();
  }, [camera, size]);

  return null;
}

export default function HeroExperience({ onSceneReady }: { onSceneReady?: () => void }) {
  const setReducedMotion = useRevealFlags((s) => s.setReducedMotion);
  const setIntroDone = useRevealFlags((s) => s.setIntroDone);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [setReducedMotion]);

  // Intro fade: let the studio emerge from black shortly after mount.
  useEffect(() => {
    const t = window.setTimeout(() => setIntroDone(true), 1000);
    return () => window.clearTimeout(t);
  }, [setIntroDone]);

  const gl = useMemo(() => ({ antialias: true, powerPreference: "high-performance" as const }), []);

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      gl={gl}
      camera={{ fov: 32, near: 0.1, far: 90, position: [5.6, 1.95, 6.3] }}
      onCreated={({ gl: renderer, camera }) => {
        renderer.toneMapping = ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.12;
        camera.lookAt(0, 0.85, 0);
        onSceneReady?.();
      }}
    >
      <color attach="background" args={["#010203"]} />
      <fog attach="fog" args={["#010203", 9, 22]} />
      <StudioEnvironment />
      <Suspense fallback={null}>
        <CarModel />
        <CarCover />
      </Suspense>
      <CameraRig />
    </Canvas>
  );
}

export {};
