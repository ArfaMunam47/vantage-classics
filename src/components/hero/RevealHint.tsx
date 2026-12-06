import { useEffect, useRef } from "react";
import { arcProgressFromPoint, clamp01, revealMotion, useRevealFlags } from "@/lib/reveal";

/*
 * The "DRAG TO REVEAL" arc on the right of the frame, as in the reference:
 * a thin circular arc with a small handle that scrubs the reveal.
 */

const CX = 6;
const CY = 80;
const R = 72;
const A0 = -68; // degrees, start of arc
const A1 = 68; // degrees, end of arc

function pointAt(t: number) {
  const a = ((A0 + (A1 - A0) * t) * Math.PI) / 180;
  return { x: CX + R * Math.cos(a), y: CY + R * Math.sin(a) };
}

const arcStart = pointAt(0);
const arcEnd = pointAt(1);

export function RevealHint() {
  const knobRef = useRef<SVGCircleElement>(null);
  const revealed = useRevealFlags((s) => s.revealed);
  const introDone = useRevealFlags((s) => s.introDone);

  const setProgressFromPointer = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const x = ((e.clientX - rect.left) / rect.width) * 96;
    const y = ((e.clientY - rect.top) / rect.height) * 160;
    revealMotion.target = arcProgressFromPoint(x, y);
  };

  const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0) return;
    revealMotion.dragging = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    setProgressFromPointer(e);
  };

  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!revealMotion.dragging) return;
    setProgressFromPointer(e);
  };

  const onPointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    revealMotion.dragging = false;
  };

  const onKeyDown = (e: React.KeyboardEvent<SVGSVGElement>) => {
    const step = e.shiftKey ? 0.1 : 0.04;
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

  // Knob follows the reveal progress with a light rAF loop.
  useEffect(() => {
    let raf = 0;
    const loop = () => {
      const p = clamp01(revealMotion.value);
      const pt = pointAt(p);
      if (knobRef.current) {
        knobRef.current.setAttribute("cx", pt.x.toFixed(2));
        knobRef.current.setAttribute("cy", pt.y.toFixed(2));
        knobRef.current.parentElement?.setAttribute("aria-valuenow", String(Math.round(p * 100)));
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      className="absolute right-4 top-1/2 z-30 -translate-y-1/2 transition-opacity duration-1000 md:right-10"
      style={{ opacity: introDone ? 1 : 0 }}
    >
      <div className="flex items-center gap-4">
        <p className="text-[9px] font-medium uppercase tracking-[0.34em] text-foreground/70 md:text-[10px]">
          {revealed ? "Drag to cover" : "Drag to reveal"}
        </p>
        <svg
          width="96"
          height="160"
          viewBox="0 0 96 160"
          fill="none"
          className="touch-none outline-none focus:outline-none focus-visible:outline-none focus-visible:[&>circle:last-child]:stroke-foreground focus-visible:[&>circle:last-child]:stroke-2"
          data-cursor="hover"
          role="slider"
          aria-label="Reveal the car"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={0}
          tabIndex={0}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={onKeyDown}
        >
          <path
            d={`M ${arcStart.x.toFixed(2)} ${arcStart.y.toFixed(2)} A ${R} ${R} 0 0 1 ${arcEnd.x.toFixed(2)} ${arcEnd.y.toFixed(2)}`}
            stroke="currentColor"
            className="text-foreground/35"
            strokeWidth="1"
            fill="none"
          />
          {[0, 0.5, 1].map((t) => {
            const pt = pointAt(t);
            return (
              <line
                key={t}
                x1={pt.x - 4}
                y1={pt.y}
                x2={pt.x + 4}
                y2={pt.y}
                stroke="currentColor"
                className="text-foreground/40"
                strokeWidth="1"
              />
            );
          })}
          <circle r="16" className="fill-transparent" />
          <circle ref={knobRef} r="5" className="fill-foreground" />
        </svg>
      </div>
    </div>
  );
}
