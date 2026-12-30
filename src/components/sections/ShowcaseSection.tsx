import { useCallback, useEffect, useRef, useState } from "react";
import db5Studio from "@/assets/images/showcase_db5_void_1797630275620.jpg";
import etypeStudio from "@/assets/images/showcase_etype_void_1797630276815.jpg";
import lussoStudio from "@/assets/images/showcase_lusso_void_1797630278125.jpg";
import porscheRsStudio from "@/assets/images/showcase_911rs_left_1797630277110.jpg";
import mercedes300slStudio from "@/assets/images/showcase_300sl_1797630259518.jpg";
import gt40Studio from "@/assets/images/showcase_gt40_1797630258117.jpg";
import corvetteStudio from "@/assets/images/showcase_corvette_1797630259519.jpg";

interface ShowcaseVehicle {
  readonly id: string;
  readonly maker: string;
  readonly model: string;
  readonly variant: string;
  readonly year: string;
  readonly origin: string;
  readonly engine: string;
  readonly power: string;
  readonly image: string;
  readonly alt: string;
  readonly description: string;
  /** Percentage offset inside the 1376x768 frame to lock center X and tire baseline Y. */
  readonly alignX: number;
  readonly alignY: number;
}

const SHOWCASE_VEHICLES: readonly ShowcaseVehicle[] = [
  {
    id: "aston-martin-db5",
    maker: "Aston Martin",
    model: "DB5",
    variant: "Vantage Coupé",
    year: "1964",
    origin: "Newport Pagnell",
    engine: "4.0L Inline-6",
    power: "282 bhp",
    image: db5Studio,
    alt: "Birch silver 1964 Aston Martin DB5 coupé in side profile against a pure black studio backdrop",
    description:
      "Hand-formed Touring Superleggera aluminum bodywork paired with the quiet authority of an all-alloy straight-six.",
    alignX: -1.74,
    alignY: 0.65,
  },
  {
    id: "jaguar-e-type",
    maker: "Jaguar",
    model: "E-Type",
    variant: "Series 1 Fixed Head",
    year: "1961",
    origin: "Coventry",
    engine: "3.8L Inline-6",
    power: "265 bhp",
    image: etypeStudio,
    alt: "Gunmetal grey 1961 Jaguar E-Type Series 1 coupé in side profile against a pure black studio backdrop",
    description:
      "Sculpted by aerodynamic mathematics rather than ornament, its long bonnet remains one of motoring's purest forms.",
    alignX: 0.07,
    alignY: -4.04,
  },
  {
    id: "ferrari-250-gt-lusso",
    maker: "Ferrari",
    model: "250 GT Lusso",
    variant: "Berlinetta",
    year: "1963",
    origin: "Maranello",
    engine: "3.0L Colombo V12",
    power: "240 bhp",
    image: lussoStudio,
    alt: "Obsidian black 1963 Ferrari 250 GT Lusso in side profile against a pure black studio backdrop",
    description:
      "The final evolution of the 250 GT road line—delicate glasshouse proportions draped over a Colombo V12 chassis.",
    alignX: -0.29,
    alignY: 1.69,
  },
  {
    id: "porsche-911-carrera-rs",
    maker: "Porsche",
    model: "911 Carrera RS",
    variant: "2.7 Touring",
    year: "1973",
    origin: "Stuttgart",
    engine: "2.7L Flat-6",
    power: "210 bhp",
    image: porscheRsStudio,
    alt: "Slate graphite 1973 Porsche 911 Carrera RS 2.7 in side profile against a pure black studio backdrop",
    description:
      "Built for homologation and stripped to the essentials—clean stance, ducktail profile, and air-cooled precision.",
    alignX: -1.09,
    alignY: 1.04,
  },
  {
    id: "mercedes-benz-300-sl",
    maker: "Mercedes-Benz",
    model: "300 SL",
    variant: "Gullwing Coupé",
    year: "1955",
    origin: "Stuttgart",
    engine: "3.0L Inline-6",
    power: "215 bhp",
    image: mercedes300slStudio,
    alt: "Silver 1955 Mercedes-Benz 300 SL Gullwing coupé in side profile against a pure black studio backdrop",
    description:
      "A tubular spaceframe road car born directly from grand prix engineering, defined by its arched roofline and side strakes.",
    alignX: -1.09,
    alignY: -1.82,
  },
  {
    id: "ford-gt40-mk2",
    maker: "Ford",
    model: "GT40 Mk II",
    variant: "Endurance Coupé",
    year: "1966",
    origin: "Dearborn / Slough",
    engine: "7.0L V8",
    power: "485 bhp",
    image: gt40Studio,
    alt: "Midnight slate 1966 Ford GT40 Mk II in side profile against a pure black studio backdrop",
    description:
      "Purpose-built around a forty-inch roofline to conquer twenty-four-hour endurance racing at unwavering velocity.",
    alignX: -0.36,
    alignY: 2.86,
  },
  {
    id: "corvette-sting-ray",
    maker: "Chevrolet",
    model: "Corvette Sting Ray",
    variant: "Split-Window Coupé",
    year: "1963",
    origin: "Detroit",
    engine: "5.4L Small-Block V8",
    power: "360 bhp",
    image: corvetteStudio,
    alt: "Satin silver-grey 1963 Chevrolet Corvette Sting Ray split-window coupé in side profile against a pure black studio backdrop",
    description:
      "A single-year fastback study of tapered fenders and crisp center creases that became an enduring American benchmark.",
    alignX: -0.73,
    alignY: -0.39,
  },
];

/**
 * Clean isolation mask locked tightly to the shared tire contact plane
 * so inconsistent baked-in studio floor glows and reflections dissolve
 * before our uniform diffused floor shadow/light pool is rendered.
 */
const ISOLATED_CAR_MASK_STYLE = {
  maskImage:
    "linear-gradient(to right, transparent 0%, #000 5%, #000 95%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 18%, #000 74%, transparent 75.7%)",
  maskComposite: "intersect",
  WebkitMaskImage:
    "linear-gradient(to right, transparent 0%, #000 5%, #000 95%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 18%, #000 74%, transparent 75.7%)",
  WebkitMaskComposite: "source-in",
} as const;

/** Shared diffused studio pool applied identically underneath every vehicle. */
const UNIFORM_FLOOR_POOL_STYLE = {
  top: "75.6%",
  left: "50%",
  width: "84%",
  height: "14%",
  transform: "translate(-50%, -36%)",
  filter: "blur(10px)",
  background:
    "radial-gradient(ellipse 48% 46% at 50% 50%, rgba(190, 200, 218, 0.1) 0%, rgba(128, 138, 156, 0.036) 46%, rgba(0, 0, 0, 0) 76%)",
} as const;

/** Shared soft tire contact shadow carving gently into the diffused floor pool. */
const UNIFORM_CONTACT_SHADOW_STYLE = {
  top: "74.9%",
  left: "50%",
  width: "66%",
  height: "3.4%",
  transform: "translate(-50%, -50%)",
  filter: "blur(4px)",
  background:
    "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(0, 0, 0, 0.88) 0%, rgba(0, 0, 0, 0.44) 55%, rgba(0, 0, 0, 0) 100%)",
} as const;

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function getStageMetrics(viewportWidth: number, viewportHeight: number) {
  if (viewportWidth < 640) {
    const slideW = Math.min(viewportWidth * 0.92, 500, viewportHeight * 1.12);
    return {
      slideW,
      stepX: slideW * 1.02,
      radiusZ: 170,
      liftY: 12,
      maxTiltY: 9,
    };
  }
  if (viewportWidth < 1024) {
    const slideW = Math.min(viewportWidth * 0.78, 760, viewportHeight * 1.08);
    return {
      slideW,
      stepX: slideW * 0.98,
      radiusZ: 250,
      liftY: 18,
      maxTiltY: 12,
    };
  }
  const slideW = Math.min(viewportWidth * 0.68, 1080, viewportHeight * 1.12);
  return {
    slideW,
    stepX: slideW * 0.96,
    radiusZ: 340,
    liftY: 22,
    maxTiltY: 14,
  };
}

export function ShowcaseSection() {
  const count = SHOWCASE_VEHICLES.length;
  const maxIndex = count - 1;

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titleWrapRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);

  const activeIndexRef = useRef(0);
  const metricsRef = useRef(getStageMetrics(1280, 800));
  const reducedMotionRef = useRef(false);
  const rafRef = useRef(0);
  const lastNowRef = useRef(0);
  const scheduleFrameRef = useRef<() => void>(() => {});

  // Strictly linear, clamped manual exploration state (no loop, no auto-drift, no momentum).
  const stateRef = useRef({
    pos: 0,
    target: 0,
  });

  // Deliberate double-click activation flag for desktop mouse click-and-drag exploration.
  const controlActiveRef = useRef(false);

  // Pointer drag state (touch swipe + activated mouse drag).
  const dragRef = useRef({
    active: false,
    pointerId: -1,
    pointerType: "",
    startX: 0,
    startY: 0,
    startTarget: 0,
    lockedHorizontal: false,
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [isControlActive, setIsControlActive] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const activeVehicle = SHOWCASE_VEHICLES[activeIndex] ?? SHOWCASE_VEHICLES[0]!;
  const formattedIndex = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(count).padStart(2, "0");

  const syncActiveMetadata = useCallback(
    (nextIdx: number) => {
      const clamped = clamp(nextIdx, 0, maxIndex);
      if (clamped === activeIndexRef.current) return;
      activeIndexRef.current = clamped;
      setActiveIndex(clamped);

      if (!reducedMotionRef.current) {
        titleWrapRef.current?.animate?.(
          [
            { opacity: 0.25, transform: "translate3d(0, 5px, 0)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)" },
          ],
          { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        );
        captionRef.current?.animate?.([{ opacity: 0.25 }, { opacity: 1 }], {
          duration: 420,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        });
      }
    },
    [maxIndex],
  );

  const renderSequence = useCallback(
    (pos: number) => {
      const { slideW, stepX, radiusZ, liftY, maxTiltY } = metricsRef.current;
      const reduced = reducedMotionRef.current;

      for (let i = 0; i < count; i++) {
        const node = slideRefs.current[i];
        if (!node) continue;

        // Strict linear sequence: generous spacing with zero overlap or wrapping.
        const diff = i - pos;
        const absDiff = Math.abs(diff);

        node.style.width = `${slideW.toFixed(1)}px`;

        if (absDiff > 1.85) {
          node.style.visibility = "hidden";
          node.style.opacity = "0";
          node.style.zIndex = "0";
          node.style.filter = "none";
          continue;
        }

        const depthFactor = Math.min(2, absDiff);
        const focus = Math.max(0, 1 - absDiff);
        const tx = diff * stepX;
        const tz = reduced ? 0 : -depthFactor * radiusZ * 0.55;
        const ty = reduced ? 0 : -Math.pow(depthFactor, 1.15) * liftY;
        const rotY = reduced ? 0 : -clamp(diff, -1, 1) * maxTiltY;
        // Hero scaling: featured car smoothly rises to 1.06 while neighboring cars recede to 0.80 / 0.66.
        const scale = reduced
          ? 0.92 + 0.08 * focus
          : absDiff <= 1
            ? 0.8 + 0.26 * focus * focus
            : Math.max(0.64, 0.8 - (absDiff - 1) * 0.16);

        const opacity =
          absDiff <= 1 ? 1 - absDiff * 0.5 : Math.max(0, 0.5 * (1 - (absDiff - 1) / 0.85));

        // Subtle optical depth-of-field: featured car stays razor-sharp, distant cars soften gently.
        const blurPx = reduced || absDiff <= 0.08 ? 0 : Math.min(3, (absDiff - 0.08) * 2.3);
        const zIndex = Math.round(100 - absDiff * 30);

        node.style.visibility = opacity > 0.005 ? "visible" : "hidden";
        node.style.opacity = opacity.toFixed(4);
        node.style.zIndex = String(zIndex);
        node.style.filter = blurPx > 0.05 ? `blur(${blurPx.toFixed(2)}px)` : "none";
        node.style.transform = `translate3d(calc(-50% + ${tx.toFixed(2)}px), calc(-50% + ${ty.toFixed(2)}px), 0) perspective(1450px) translateZ(${tz.toFixed(2)}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      }
    },
    [count],
  );

  // Preload/decode images, measure stage, and prepare on-demand settled rendering loop.
  useEffect(() => {
    for (const vehicle of SHOWCASE_VEHICLES) {
      const preload = new Image();
      preload.decoding = "sync";
      preload.src = vehicle.image;
      if (typeof preload.decode === "function") {
        preload.decode().catch(() => {});
      }
    }

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    const onMotionChange = (event: MediaQueryListEvent) => {
      reducedMotionRef.current = event.matches;
      renderSequence(stateRef.current.pos);
    };
    mq.addEventListener("change", onMotionChange);

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNowRef.current) / 1000));
      lastNowRef.current = now;

      const state = stateRef.current;
      const target = clamp(state.target, 0, maxIndex);
      state.target = target;

      if (reducedMotionRef.current) {
        state.pos = target;
      } else {
        // Tight critically-damped interpolation with zero overshoot or post-stop coasting.
        const ease = 1 - Math.exp(-22 * dt);
        state.pos += (target - state.pos) * ease;
      }

      const settled = Math.abs(target - state.pos) < 0.0004;
      if (settled) {
        state.pos = target;
      }

      renderSequence(state.pos);
      syncActiveMetadata(Math.round(state.pos));

      if (!settled) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = 0;
      }
    };

    const scheduleFrame = () => {
      if (rafRef.current !== 0) return;
      lastNowRef.current = performance.now();
      rafRef.current = window.requestAnimationFrame(tick);
    };
    scheduleFrameRef.current = scheduleFrame;

    const updateMetrics = () => {
      const stage = stageRef.current;
      const vw = stage?.clientWidth || window.innerWidth;
      const vh = window.innerHeight;
      metricsRef.current = getStageMetrics(vw, vh);
      renderSequence(stateRef.current.pos);
    };

    updateMetrics();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && stageRef.current) {
      ro = new ResizeObserver(updateMetrics);
      ro.observe(stageRef.current);
    }
    window.addEventListener("resize", updateMetrics, { passive: true });

    return () => {
      if (rafRef.current !== 0) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
      ro?.disconnect();
      window.removeEventListener("resize", updateMetrics);
      mq.removeEventListener("change", onMotionChange);
    };
  }, [maxIndex, renderSequence, syncActiveMetadata]);

  // Keyboard step support (strictly clamped 0..7) and Escape to deactivate manual grab mode.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && controlActiveRef.current) {
        controlActiveRef.current = false;
        setIsControlActive(false);
        setIsDragging(false);
        return;
      }

      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

      const targetEl = event.target as HTMLElement | null;
      if (
        targetEl &&
        (targetEl.tagName === "INPUT" ||
          targetEl.tagName === "TEXTAREA" ||
          targetEl.tagName === "SELECT" ||
          targetEl.isContentEditable)
      ) {
        return;
      }

      const section = sectionRef.current;
      if (!section) return;

      const hasFocusInside = section.contains(document.activeElement);
      const rect = section.getBoundingClientRect();
      const viewportCenter = window.innerHeight * 0.5;
      const isCenteredInView = rect.top < viewportCenter && rect.bottom > viewportCenter;

      if (!hasFocusInside && !isCenteredInView) return;

      event.preventDefault();
      const base = Math.round(stateRef.current.target);
      stateRef.current.target = clamp(
        event.key === "ArrowRight" ? base + 1 : base - 1,
        0,
        maxIndex,
      );
      scheduleFrameRef.current();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [maxIndex]);

  const deactivateControl = useCallback(() => {
    controlActiveRef.current = false;
    setIsControlActive(false);
    setIsDragging(false);
  }, []);

  /** Double-click activates (or toggles off) manual drag control without moving the cars. */
  const handleDoubleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    event.preventDefault();
    window.getSelection?.()?.removeAllRanges?.();

    const nextActive = !controlActiveRef.current;
    controlActiveRef.current = nextActive;
    setIsControlActive(nextActive);
    if (!nextActive) {
      setIsDragging(false);
    }
  };

  const handleMouseLeave = () => {
    if (!dragRef.current.active) {
      deactivateControl();
    }
  };

  /**
   * Manual click-and-drag control:
   * - On desktop mouse, requires deliberate double-click activation first so casual hovering
   *   or passing the cursor never moves the collection.
   * - On touch devices, direct horizontal swiping works naturally and stops immediately on lift.
   */
  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") {
      if (event.button !== 0 || !controlActiveRef.current) return;
    }

    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      pointerType: event.pointerType,
      startX: event.clientX,
      startY: event.clientY,
      startTarget: stateRef.current.target,
      lockedHorizontal: event.pointerType === "mouse",
    };

    if (event.pointerType === "mouse") {
      setIsDragging(true);
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Ignore synthetic event errors
      }
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) return;

    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;

    if (!drag.lockedHorizontal) {
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) {
        drag.active = false;
        return;
      }
      if (Math.abs(dx) > 6 && Math.abs(dx) >= Math.abs(dy)) {
        drag.lockedHorizontal = true;
        setIsDragging(true);
        try {
          event.currentTarget.setPointerCapture(event.pointerId);
        } catch {
          // Ignore synthetic event errors
        }
      } else {
        return;
      }
    }

    const stepPx = Math.max(190, metricsRef.current.slideW * 0.56);
    const nextTarget = clamp(drag.startTarget - dx / stepPx, 0, maxIndex);
    stateRef.current.target = nextTarget;
    scheduleFrameRef.current();
  };

  const finishPointerDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) return;

    drag.active = false;
    drag.lockedHorizontal = false;
    setIsDragging(false);

    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
        // Ignore release errors
      }
    }
  };

  return (
    <section
      id="showcase"
      ref={sectionRef}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="Vantage Classics Studio Archive 3D vehicle exploration"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip bg-[#000000] py-12 text-foreground focus-visible:outline-none md:py-14"
    >
      {/* Top editorial title block — synchronized smoothly with the featured vehicle */}
      <header className="relative z-30 mx-auto w-full max-w-[1440px] px-6 md:px-12">
        <p className="text-[10px] uppercase tracking-[0.32em] text-muted-foreground">
          STUDIO ARCHIVE
        </p>
        <div ref={titleWrapRef} className="mt-3 will-change-[opacity,transform]">
          <h2
            id="showcase-title"
            className="font-sans text-3xl leading-[1.06] font-light uppercase tracking-[0.02em] text-foreground sm:text-4xl md:text-5xl"
          >
            <span className="text-foreground/80">{activeVehicle.maker}</span>{" "}
            <span className="font-serif font-normal normal-case italic text-silver">
              {activeVehicle.model}
            </span>
          </h2>
          <p className="mt-2.5 text-[10px] uppercase tracking-[0.26em] text-muted-foreground">
            {activeVehicle.year} <span className="mx-1.5 text-silver/40">·</span>{" "}
            {activeVehicle.variant} <span className="mx-1.5 text-silver/40">·</span>{" "}
            {activeVehicle.engine} <span className="mx-1.5 text-silver/40">·</span>{" "}
            {activeVehicle.power} <span className="mx-1.5 text-silver/40">·</span>{" "}
            {activeVehicle.origin}
          </p>
        </div>
      </header>

      {/* Manual linear 3D gallery stage — double-click to activate drag control */}
      <div
        ref={stageRef}
        onMouseLeave={handleMouseLeave}
        onDoubleClick={handleDoubleClick}
        onDragStart={(event) => event.preventDefault()}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointerDrag}
        onPointerCancel={finishPointerDrag}
        data-cursor="hover"
        style={{ touchAction: "pan-y" }}
        className={`relative z-20 my-2 flex min-h-[280px] w-full flex-1 select-none items-center justify-center overflow-hidden bg-transparent sm:min-h-[360px] md:min-h-[440px] ${
          isDragging ? "cursor-grabbing" : isControlActive ? "cursor-grab" : "cursor-default"
        }`}
      >
        <div className="absolute inset-0 bg-transparent">
          {SHOWCASE_VEHICLES.map((vehicle, index) => (
            <div
              key={vehicle.id}
              ref={(el) => {
                slideRefs.current[index] = el;
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}: ${vehicle.year} ${vehicle.maker} ${vehicle.model}`}
              aria-hidden={index !== activeIndex}
              className="pointer-events-none absolute top-1/2 left-1/2 aspect-[1376/768] w-[min(92vw,500px,112svh)] select-none bg-transparent will-change-[transform,opacity] sm:w-[min(78vw,760px,108svh)] lg:w-[min(68vw,1080px,112svh)]"
              style={{
                transformOrigin: "50% 56%",
                mixBlendMode: "lighten",
                opacity: index === 0 ? 1 : index === 1 ? 0.5 : 0,
                visibility: index <= 1 ? "visible" : "hidden",
                zIndex: index === 0 ? 100 : 70,
                filter: index === 1 ? "blur(2.1px)" : "none",
                transform:
                  index === 0
                    ? "translate3d(-50%, -50%, 0) scale(1.06)"
                    : "translate3d(-50%, -50%, 0) scale(0.8)",
                backfaceVisibility: "hidden",
              }}
            >
              {/* Consistent soft diffused floor pool underneath every vehicle */}
              <div
                aria-hidden="true"
                data-floor-pool="uniform"
                className="pointer-events-none absolute z-0 rounded-full"
                style={UNIFORM_FLOOR_POOL_STYLE}
              />
              {/* Consistent soft contact shadow anchoring every vehicle identically */}
              <div
                aria-hidden="true"
                data-contact-shadow="uniform"
                className="pointer-events-none absolute z-[1] rounded-full"
                style={UNIFORM_CONTACT_SHADOW_STYLE}
              />
              {/* Isolated vehicle — blends smoothly over the continuous #000000 gallery */}
              <div
                className="relative z-10 h-full w-full overflow-hidden bg-transparent"
                style={ISOLATED_CAR_MASK_STYLE}
              >
                <img
                  src={vehicle.image}
                  alt={vehicle.alt}
                  draggable={false}
                  loading="eager"
                  decoding="sync"
                  fetchPriority={index < 3 ? "high" : "auto"}
                  className="h-full w-full select-none object-contain"
                  style={{
                    transform: `translate3d(${vehicle.alignX}%, ${vehicle.alignY}%, 0)`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Minimal footer — description + quiet Explore / active control cue & numeric index */}
      <footer className="relative z-30 mx-auto w-full max-w-[1440px] px-6 md:px-12">
        <div className="flex flex-col gap-5 border-t border-border/50 pt-5 sm:flex-row sm:items-end sm:justify-between">
          <p
            ref={captionRef}
            className="max-w-lg text-xs leading-6 text-muted-foreground will-change-[opacity] sm:text-sm"
          >
            {activeVehicle.description}
          </p>

          <div className="flex shrink-0 items-center gap-5">
            <span
              className={`text-[10px] uppercase tracking-[0.34em] transition-colors duration-500 ${
                isDragging || isControlActive ? "text-foreground/95" : "text-silver/60"
              }`}
            >
              {isDragging ? "Dragging" : isControlActive ? "Drag to explore" : "Explore"}
            </span>
            <span className="h-px w-6 bg-white/20" aria-hidden="true" />
            <span className="text-[10px] tabular-nums uppercase tracking-[0.28em] text-muted-foreground">
              {formattedIndex} <span className="text-silver/40">/</span> {formattedTotal}
            </span>
          </div>
        </div>
      </footer>
    </section>
  );
}
