import { useEffect, useRef } from "react";
import { arcProgressFromPoint, clamp01, revealMotion, useRevealFlags } from "@/lib/reveal";

/*
 * Clean right-hand arc drag handle matching the original Vantage Classics
 * composition: minimal curved hairline rail on the right edge of the hero,
 * tiny start/mid/end ticks, a single crisp white circular knob traveling down
 * the arc as you drag, and the quiet "DRAG TO REVEAL" label to its left.
 * Uses the existing arcProgressFromPoint helper and revealMotion state so
 * the car reveal and all cinematic transitions remain 100% untouched.
 */

const VB_W = 92;
const VB_H = 160;
const CX = 6;
const CY = 80;
const R = 72;
const START_DEG = -68;
const SWEEP_DEG = 136;

function pointOnArc(progress: number) {
  const deg = START_DEG + clamp01(progress) * SWEEP_DEG;
  const rad = (deg * Math.PI) / 180;
  return {
    x: CX + R * Math.cos(rad),
    y: CY + R * Math.sin(rad),
  };
}

const START_PT = pointOnArc(0);
const MID_PT = pointOnArc(0.5);
const END_PT = pointOnArc(1);
const ARC_PATH_D = `M ${START_PT.x.toFixed(2)} ${START_PT.y.toFixed(2)} A ${R} ${R} 0 0 1 ${END_PT.x.toFixed(2)} ${END_PT.y.toFixed(2)}`;

export function RevealHint() {
  const arcShellRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const activeArcRef = useRef<SVGPathElement>(null);
  const knobRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);

  const hoveringRef = useRef(false);
  const dragStartOffsetRef = useRef(0);
  const activePointerIdRef = useRef<number | null>(null);

  const revealed = useRevealFlags((s) => s.revealed);
  const introDone = useRevealFlags((s) => s.introDone);

  /** Converts a viewport pointer position into viewBox coordinates and smooth scrub progress. */
  const progressFromPointer = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return revealMotion.target;
    const rect = svg.getBoundingClientRect();
    if (rect.width <= 1 || rect.height <= 1) return revealMotion.target;
    const vx = ((clientX - rect.left) / rect.width) * VB_W;
    const vy = ((clientY - rect.top) / rect.height) * VB_H;

    // If the user drifts left past the arc origin, fall back smoothly to vertical travel
    // so Math.atan2 never flips between 0 and 1.
    if (vx <= CX + 10) {
      return clamp01((vy - START_PT.y) / (END_PT.y - START_PT.y));
    }

    return arcProgressFromPoint(vx, vy);
  };

  /** Applies raw drag progress while decaying grab offset near both ends so 0 and 1 are always reachable. */
  const applyDragProgress = (raw: number) => {
    const endFade = Math.min(1, Math.min(raw / 0.22, (1 - raw) / 0.22));
    const weightedOffset = dragStartOffsetRef.current * Math.max(0, endFade);
    revealMotion.target = clamp01(raw + weightedOffset);
  };

  const finishDrag = () => {
    if (!revealMotion.dragging) return;
    revealMotion.dragging = false;
    dragStartOffsetRef.current = 0;
    activePointerIdRef.current = null;

    // Smoothly complete the reveal when released near the end, or settle cleanly at start,
    // so the silk cover never hangs awkwardly stuck halfway over the car.
    if (revealMotion.target >= 0.72) {
      revealMotion.target = 1;
    } else if (revealMotion.target <= 0.16) {
      revealMotion.target = 0;
    }
  };

  useEffect(() => {
    const onWindowMove = (e: PointerEvent) => {
      if (!revealMotion.dragging) return;
      if (activePointerIdRef.current !== null && e.pointerId !== activePointerIdRef.current) return;
      applyDragProgress(progressFromPointer(e.clientX, e.clientY));
    };

    const onWindowUp = (e: PointerEvent) => {
      if (!revealMotion.dragging) return;
      if (activePointerIdRef.current !== null && e.pointerId !== activePointerIdRef.current) return;
      finishDrag();
    };

    window.addEventListener("pointermove", onWindowMove, { passive: true });
    window.addEventListener("pointerup", onWindowUp);
    window.addEventListener("pointercancel", onWindowUp);
    window.addEventListener("blur", finishDrag);
    return () => {
      window.removeEventListener("pointermove", onWindowMove);
      window.removeEventListener("pointerup", onWindowUp);
      window.removeEventListener("pointercancel", onWindowUp);
      window.removeEventListener("blur", finishDrag);
    };
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.stopPropagation();
    revealMotion.dragging = true;
    activePointerIdRef.current = e.pointerId;

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Window listeners remain active as a reliable fallback
    }

    const raw = progressFromPointer(e.clientX, e.clientY);
    const delta = revealMotion.target - raw;
    if (Math.abs(delta) <= 0.12) {
      dragStartOffsetRef.current = delta;
    } else {
      dragStartOffsetRef.current = 0;
      revealMotion.target = raw;
    }
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!revealMotion.dragging) return;
    if (activePointerIdRef.current !== null && e.pointerId !== activePointerIdRef.current) return;
    applyDragProgress(progressFromPointer(e.clientX, e.clientY));
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore release errors
      }
    }
    finishDrag();
  };

  const onPointerEnter = () => {
    hoveringRef.current = true;
  };

  const onPointerLeave = () => {
    hoveringRef.current = false;
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 0.1 : 0.045;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      revealMotion.target = clamp01(revealMotion.target + step);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      revealMotion.target = clamp01(revealMotion.target - step);
    } else if (e.key === "Home") {
      e.preventDefault();
      revealMotion.target = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      revealMotion.target = 1;
    }
  };

  useEffect(() => {
    let raf = 0;

    const loop = () => {
      const p = clamp01(revealMotion.value);
      const isDragging = revealMotion.dragging;
      const isHovering = hoveringRef.current;
      const pt = pointOnArc(p);

      if (arcShellRef.current) {
        arcShellRef.current.setAttribute("aria-valuenow", String(Math.round(p * 100)));
      }

      if (knobRef.current) {
        const leftPct = (pt.x / VB_W) * 100;
        const topPct = (pt.y / VB_H) * 100;
        const scale = isDragging ? 1.15 : isHovering ? 1.18 : 1;
        knobRef.current.style.left = `${leftPct.toFixed(2)}%`;
        knobRef.current.style.top = `${topPct.toFixed(2)}%`;
        knobRef.current.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      }

      if (activeArcRef.current) {
        activeArcRef.current.style.strokeDashoffset = (100 - p * 100).toFixed(2);
        activeArcRef.current.style.opacity = p > 0.004 ? "0.9" : "0";
      }

      if (labelRef.current) {
        labelRef.current.style.opacity = isDragging ? "0.95" : isHovering ? "0.88" : "0.72";
      }

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      className="pointer-events-none absolute right-2 top-[58%] z-30 flex -translate-y-1/2 items-center gap-0 transition-opacity duration-1000 sm:right-8 sm:top-1/2 md:right-12"
      style={{ opacity: introDone ? 1 : 0 }}
    >
      {/* Quiet editorial instruction positioned snugly to the left of the arc */}
      <p
        ref={labelRef}
        className="hidden -mr-5 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.34em] text-foreground transition-opacity duration-300 sm:block sm:-mr-6 md:-mr-7"
        style={{ opacity: 0.72 }}
      >
        {revealed ? "Drag to cover" : "Drag to reveal"}
      </p>

      {/* Right-hand interactive curved arc spinner */}
      <div
        ref={arcShellRef}
        role="slider"
        aria-label={revealed ? "Drag to cover the car" : "Drag to reveal the car"}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
        tabIndex={0}
        data-cursor="hover"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        onKeyDown={onKeyDown}
        className="pointer-events-auto relative h-[126px] w-[72px] cursor-grab touch-none select-none outline-none active:cursor-grabbing sm:h-[176px] sm:w-[102px] md:h-[208px] md:w-[120px] focus-visible:outline-none focus-visible:[&_.vc-arc-knob]:ring-2 focus-visible:[&_.vc-arc-knob]:ring-white/80"
      >
        <svg
          ref={svgRef}
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          fill="none"
          className="pointer-events-none block h-full w-full overflow-visible"
          aria-hidden="true"
        >
          {/* Base hairline arc track */}
          <path
            d={ARC_PATH_D}
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.05"
            strokeLinecap="round"
          />

          {/* Subtle bright progress trace along the arc as you drag */}
          <path
            ref={activeArcRef}
            d={ARC_PATH_D}
            pathLength="100"
            stroke="rgba(255,255,255,0.88)"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeDasharray="100"
            strokeDashoffset="100"
            opacity="0"
          />

          {/* Delicate midpoint tick mark matching the clean dial aesthetic */}
          <line
            x1={MID_PT.x - 4.5}
            y1={MID_PT.y}
            x2={MID_PT.x + 4.5}
            y2={MID_PT.y}
            stroke="rgba(255,255,255,0.34)"
            strokeWidth="1"
          />
        </svg>

        {/* Crisp white circular handle traveling smoothly along the right-hand arc */}
        <span
          ref={knobRef}
          aria-hidden="true"
          className="vc-arc-knob pointer-events-none absolute block h-[10px] w-[10px] rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.45)] transition-[box-shadow] duration-200 sm:h-[11px] sm:w-[11px] md:h-[12px] md:w-[12px]"
          style={{
            left: `${(START_PT.x / VB_W) * 100}%`,
            top: `${(START_PT.y / VB_H) * 100}%`,
            transform: "translate(-50%, -50%)",
            willChange: "left, top, transform",
          }}
        />
      </div>
    </div>
  );
}
