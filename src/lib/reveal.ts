import { create } from "zustand";

/**
 * Shared, per-frame motion state for the hero reveal.
 *
 * Lives outside React so the 3D scene can read it in useFrame without
 * re-rendering, and DOM overlays can read it from their own rAF loops.
 */
export const revealMotion = {
  /** Smoothed reveal progress, 0 (covered) .. 1 (fully revealed). */
  value: 0,
  /** Target progress the scene damps toward. Drags and tweens write here. */
  target: 0,
  dragging: false,
  /** True once the visitor has interacted — cancels the auto reveal. */
  userInteracted: false,
  /** Normalized pointer position (-1..1) for camera parallax. */
  parallax: { x: 0, y: 0 },
};

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Converts a point on the visible right-hand arc into scrub progress. */
export function arcProgressFromPoint(x: number, y: number) {
  const angle = (Math.atan2(y - 80, x - 6) * 180) / Math.PI;
  return clamp01((angle + 68) / 136);
}

/** Releases the front of the fitted cover first, then advances toward the rear. */
export function peelWeight(progress: number, depth: number) {
  const p = clamp01(progress);
  if (p === 0) return 0;
  const start = clamp01(depth) * 0.9;
  const end = Math.min(1, start + 0.16);
  const x = clamp01((p - start) / (end - start));
  return x * x * (3 - 2 * x);
}

/** Smoothstep easing shared by reveal visuals. */
export const smoothstep = (v: number) => {
  const x = clamp01(v);
  return x * x * (3 - 2 * x);
};

interface RevealFlags {
  introDone: boolean;
  revealed: boolean;
  reducedMotion: boolean;
  setIntroDone: (v: boolean) => void;
  setRevealed: (v: boolean) => void;
  setReducedMotion: (v: boolean) => void;
}

/** Discrete UI flags (React state) — flips text, hints and overlays. */
export const useRevealFlags = create<RevealFlags>((set) => ({
  introDone: false,
  revealed: false,
  reducedMotion: false,
  setIntroDone: (v) => set({ introDone: v }),
  setRevealed: (v) => set({ revealed: v }),
  setReducedMotion: (v) => set({ reducedMotion: v }),
}));
