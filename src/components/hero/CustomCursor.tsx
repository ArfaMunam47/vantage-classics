import { useEffect, useRef, useState } from "react";
import { revealMotion } from "@/lib/reveal";

type CursorState = "default" | "interactive";

const INPUT_SELECTOR = "input, textarea, select, [contenteditable='true']";
const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], [role='tab'], [role='radio'], summary, [data-cursor='hover'], [data-cursor='explore'], section img";

/**
 * Clean bespoke Vantage Classics metallic pointer:
 * - Single-piece sculpted silver V-notched arrow anchored at its exact tip.
 * - Zero trailing lines, zero strokes, zero particle or dotted trails.
 * - Smoothly enlarges over interactive elements, cards, images, configurator
 *   controls, and FAQ questions.
 * - Automatically yields to the native cursor on touch devices, reduced-motion
 *   preferences, and text/form inputs.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [cursorState, setCursorState] = useState<CursorState>("default");
  const [overInput, setOverInput] = useState(false);

  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      const active = finePointer.matches && !reducedMotion.matches;
      setEnabled(active);
      if (active) {
        document.documentElement.classList.add("no-native-cursor");
      } else {
        document.documentElement.classList.remove("no-native-cursor");
      }
    };

    sync();
    finePointer.addEventListener("change", sync);
    reducedMotion.addEventListener("change", sync);

    return () => {
      finePointer.removeEventListener("change", sync);
      reducedMotion.removeEventListener("change", sync);
      document.documentElement.classList.remove("no-native-cursor");
    };
  }, []);

  // Yield native cursor while interacting with text inputs / form fields
  useEffect(() => {
    if (!enabled) return;
    if (overInput) {
      document.documentElement.classList.remove("no-native-cursor");
    } else {
      document.documentElement.classList.add("no-native-cursor");
    }
  }, [enabled, overInput]);

  useEffect(() => {
    if (!enabled) return;

    const updateTarget = (target: EventTarget | null) => {
      const el = target instanceof Element ? target : null;
      if (!el) {
        setOverInput(false);
        setCursorState("default");
        return;
      }

      if (el.closest(INPUT_SELECTOR)) {
        setOverInput(true);
        setCursorState("default");
        return;
      }
      setOverInput(false);

      if (el.closest(INTERACTIVE_SELECTOR)) {
        setCursorState("interactive");
        return;
      }

      setCursorState("default");
    };

    const onMove = (event: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      }
      revealMotion.parallax.x = (event.clientX / window.innerWidth) * 2 - 1;
      revealMotion.parallax.y = (event.clientY / window.innerHeight) * 2 - 1;
      setVisible(true);
      updateTarget(event.target);
    };

    const onOver = (event: MouseEvent) => updateTarget(event.target);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => {
      setVisible(false);
      setPressed(false);
    };
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isActive = visible && !overInput;
  const isInteractive = cursorState === "interactive";
  const pointerScale = pressed ? 0.88 : isInteractive ? 1.24 : 1;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] will-change-transform"
      style={{
        transform: "translate3d(-100px, -100px, 0)",
        opacity: isActive ? 1 : 0,
        transition: "opacity 140ms ease-out",
      }}
    >
      <div
        className="origin-[2px_2px] transition-transform duration-180 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          transform: `translate(-2px, -2px) scale(${pointerScale})`,
        }}
      >
        <svg
          width="24"
          height="26"
          viewBox="0 0 24 26"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            filter: "drop-shadow(0 2px 5px rgba(0, 0, 0, 0.72))",
          }}
        >
          <defs>
            <linearGradient
              id="vc-cursor-metal"
              x1="2"
              y1="2"
              x2="18"
              y2="20"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor={isInteractive ? "#ffffff" : "#f4f2ec"} />
              <stop offset="52%" stopColor={isInteractive ? "#e5e8ed" : "#c7ccd4"} />
              <stop offset="100%" stopColor="#828a97" />
            </linearGradient>
          </defs>

          {/* Clean single-piece Vantage V-notched metallic pointer (no trailing lines) */}
          <path
            d="M2 2L17.4 11.2L10.4 12.8L7.6 19.6L2 2Z"
            fill="url(#vc-cursor-metal)"
            stroke="#08090c"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />

          {/* Subtle muted crimson accent point matching the Vantage favicon */}
          <circle cx="10.4" cy="12.8" r="1.25" fill={isInteractive ? "#b8323a" : "#8f242c"} />
        </svg>
      </div>
    </div>
  );
}
