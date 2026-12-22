import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import db5Studio from "@/assets/images/showcase_db5_void_1797630275620.jpg";
import etypeStudio from "@/assets/images/showcase_etype_void_1797630276815.jpg";
import lussoStudio from "@/assets/images/showcase_lusso_void_1797630278125.jpg";
import porscheRsStudio from "@/assets/images/showcase_911rs_left_1797630277110.jpg";
import mercedes300slStudio from "@/assets/images/showcase_300sl_1797630259518.jpg";
import miuraStudio from "@/assets/images/showcase_miura_1797630257459.jpg";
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
    id: "lamborghini-miura-p400s",
    maker: "Lamborghini",
    model: "Miura P400 S",
    variant: "Coupé",
    year: "1968",
    origin: "Sant'Agata",
    engine: "3.9L V12",
    power: "370 bhp",
    image: miuraStudio,
    alt: "Anthracite gunmetal 1968 Lamborghini Miura P400 S in side profile against a pure black studio backdrop",
    description:
      "Low-slung Bertone bodywork wrapping a transverse mid-mounted V12—the silhouette that defined the modern grand tourer.",
    alignX: -0.58,
    alignY: 0,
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
 * Intersected perimeter mask keeps every vehicle silhouette and tire baseline at 100%
 * crisp opacity while dissolving the outer edges of each studio frame into pure #000000.
 */
const FRAME_EDGE_MASK_STYLE = {
  maskImage:
    "linear-gradient(to right, transparent 0%, #000 3.5%, #000 96.5%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 14%, #000 76.5%, transparent 86%)",
  maskComposite: "intersect",
  WebkitMaskImage:
    "linear-gradient(to right, transparent 0%, #000 3.5%, #000 96.5%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 14%, #000 76.5%, transparent 86%)",
  WebkitMaskComposite: "source-in",
} as const;

const TRANSITION_DURATION_MS = 850;
const DRAG_THRESHOLD_RATIO = 0.14;
const FLICK_VELOCITY_THRESHOLD = 0.35; // px/ms

function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 3.8);
}

function getSlideMetrics(viewportWidth: number, viewportHeight: number) {
  if (viewportWidth < 640) {
    const slideW = Math.min(viewportWidth * 0.9, 540, viewportHeight * 1.15);
    return { slideW, stepPx: slideW * 0.96 };
  }
  if (viewportWidth < 1024) {
    const slideW = Math.min(viewportWidth * 0.78, 820, viewportHeight * 1.15);
    return { slideW, stepPx: slideW * 0.94 };
  }
  const slideW = Math.min(viewportWidth * 0.72, 1220, viewportHeight * 1.15);
  return { slideW, stepPx: slideW * 0.94 };
}

function applyEdgeResistance(rawIndex: number, maxIndex: number): number {
  if (rawIndex < 0) return rawIndex * 0.28;
  if (rawIndex > maxIndex) return maxIndex + (rawIndex - maxIndex) * 0.28;
  return rawIndex;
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
  const displayIndexRef = useRef(0);
  const metricsRef = useRef({ slideW: 960, stepPx: 902 });
  const rafRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);

  const animRef = useRef<{
    startTime: number;
    from: number;
    to: number;
    duration: number;
  } | null>(null);

  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    pointerType: string;
    startX: number;
    startY: number;
    lastX: number;
    lastTime: number;
    velocityX: number;
    startDisplayIndex: number;
    lockedHorizontal: boolean;
  }>({
    active: false,
    pointerId: -1,
    pointerType: "",
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    velocityX: 0,
    startDisplayIndex: 0,
    lockedHorizontal: false,
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const activeVehicle = SHOWCASE_VEHICLES[activeIndex] ?? SHOWCASE_VEHICLES[0]!;
  const formattedIndex = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(count).padStart(2, "0");

  const renderSlides = useCallback(
    (displayIdx: number) => {
      const { slideW, stepPx } = metricsRef.current;
      displayIndexRef.current = displayIdx;

      for (let i = 0; i < count; i++) {
        const node = slideRefs.current[i];
        if (!node) continue;

        const delta = i - displayIdx;
        const absDelta = Math.abs(delta);

        node.style.width = `${slideW.toFixed(1)}px`;

        if (absDelta > 2.25) {
          node.style.visibility = "hidden";
          node.style.opacity = "0";
          node.style.zIndex = "0";
          node.style.transform = `translate3d(calc(-50% + ${(delta * stepPx).toFixed(1)}px), -50%, 0) scale(0.92)`;
          continue;
        }

        // Smooth visual hierarchy: active car crisp at 100%, neighbors subtly dimmed and recessed on the same tire line
        const focusT = Math.max(0, Math.min(1, absDelta));
        const opacity =
          absDelta <= 1 ? 1 - focusT * 0.66 : Math.max(0, 0.34 * (1 - (absDelta - 1)));
        const scale = 1 - Math.min(1.4, absDelta) * 0.06;
        const translateX = delta * stepPx;

        node.style.visibility = "visible";
        node.style.opacity = opacity.toFixed(4);
        node.style.zIndex = absDelta < 0.5 ? "3" : absDelta < 1.5 ? "2" : "1";
        node.style.transform = `translate3d(calc(-50% + ${translateX.toFixed(2)}px), -50%, 0) scale(${scale.toFixed(4)})`;
      }
    },
    [count],
  );

  const stopAnimation = useCallback(() => {
    animRef.current = null;
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const goToIndex = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(maxIndex, nextIndex));
      const changed = clamped !== activeIndexRef.current;
      activeIndexRef.current = clamped;
      if (changed) {
        setActiveIndex(clamped);
        if (!reducedMotionRef.current) {
          titleWrapRef.current?.animate?.(
            [
              { opacity: 0.25, transform: "translate3d(0, 4px, 0)" },
              { opacity: 1, transform: "translate3d(0, 0, 0)" },
            ],
            { duration: 480, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
          );
          captionRef.current?.animate?.([{ opacity: 0.25 }, { opacity: 1 }], {
            duration: 480,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          });
        }
      }

      stopAnimation();

      const from = displayIndexRef.current;
      if (reducedMotionRef.current || Math.abs(clamped - from) < 0.001) {
        renderSlides(clamped);
        return;
      }

      const distance = Math.abs(clamped - from);
      const duration = Math.min(
        1000,
        Math.max(700, TRANSITION_DURATION_MS * (0.85 + 0.15 * distance)),
      );

      animRef.current = {
        startTime: performance.now(),
        from,
        to: clamped,
        duration,
      };

      const stepFrame = (now: number) => {
        const anim = animRef.current;
        if (!anim) {
          rafRef.current = null;
          return;
        }
        const elapsed = now - anim.startTime;
        const rawT = Math.max(0, Math.min(1, elapsed / anim.duration));
        const eased = easeOutQuart(rawT);
        const current = anim.from + (anim.to - anim.from) * eased;

        renderSlides(current);

        if (rawT >= 1) {
          animRef.current = null;
          rafRef.current = null;
          renderSlides(anim.to);
          return;
        }
        rafRef.current = window.requestAnimationFrame(stepFrame);
      };

      rafRef.current = window.requestAnimationFrame(stepFrame);
    },
    [maxIndex, renderSlides, stopAnimation],
  );

  useEffect(() => {
    // Preload and decode all full-resolution studio frames immediately so dragging never flashes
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
    };
    mq.addEventListener("change", onMotionChange);

    const updateMetrics = () => {
      const stage = stageRef.current;
      const vw = stage?.clientWidth || window.innerWidth;
      const vh = window.innerHeight;
      metricsRef.current = getSlideMetrics(vw, vh);
      renderSlides(displayIndexRef.current);
    };

    updateMetrics();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && stageRef.current) {
      ro = new ResizeObserver(updateMetrics);
      ro.observe(stageRef.current);
    }
    window.addEventListener("resize", updateMetrics, { passive: true });

    return () => {
      stopAnimation();
      ro?.disconnect();
      window.removeEventListener("resize", updateMetrics);
      mq.removeEventListener("change", onMotionChange);
    };
  }, [renderSlides, stopAnimation]);

  // Keyboard navigation (ArrowLeft / ArrowRight) when the showcase is focused or centered in viewport
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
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
      if (event.key === "ArrowRight") {
        goToIndex(activeIndexRef.current + 1);
      } else {
        goToIndex(activeIndexRef.current - 1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goToIndex]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    stopAnimation();

    const now = performance.now();
    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      pointerType: event.pointerType,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastTime: now,
      velocityX: 0,
      startDisplayIndex: displayIndexRef.current,
      lockedHorizontal: event.pointerType === "mouse",
    };

    if (event.pointerType === "mouse") {
      event.preventDefault();
      setIsDragging(true);
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Ignore capture errors on synthetic events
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
        // Yield immediately to native vertical page scrolling on touch devices
        drag.active = false;
        return;
      }
      if (Math.abs(dx) > 6 && Math.abs(dx) >= Math.abs(dy)) {
        drag.lockedHorizontal = true;
        setIsDragging(true);
        try {
          event.currentTarget.setPointerCapture(event.pointerId);
        } catch {
          // Ignore capture errors
        }
      } else {
        return;
      }
    }

    const now = performance.now();
    const dt = Math.max(1, now - drag.lastTime);
    const instantVelocity = (event.clientX - drag.lastX) / dt;
    drag.velocityX = drag.velocityX * 0.45 + instantVelocity * 0.55;
    drag.lastX = event.clientX;
    drag.lastTime = now;

    const stepPx = Math.max(1, metricsRef.current.stepPx);
    const rawNext = drag.startDisplayIndex - dx / stepPx;
    renderSlides(applyEdgeResistance(rawNext, maxIndex));
  };

  const finishDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) return;

    const wasHorizontal = drag.lockedHorizontal;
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

    if (!wasHorizontal) return;

    const dx = event.clientX - drag.startX;
    const stepPx = Math.max(1, metricsRef.current.stepPx);
    const dragRatio = -dx / stepPx;
    const velocity = -drag.velocityX; // positive = swiped left (next car)

    const baseIndex = Math.round(drag.startDisplayIndex);
    let target = Math.round(displayIndexRef.current);

    if (Math.abs(velocity) > FLICK_VELOCITY_THRESHOLD) {
      target = velocity > 0 ? baseIndex + 1 : baseIndex - 1;
    } else if (Math.abs(dragRatio) > DRAG_THRESHOLD_RATIO && target === baseIndex) {
      target = dragRatio > 0 ? baseIndex + 1 : baseIndex - 1;
    }

    goToIndex(target);
  };

  return (
    <section
      id="showcase"
      ref={sectionRef}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="Vantage Classics Studio Archive interactive vehicle carousel"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip bg-[#000000] py-12 text-foreground focus-visible:outline-none md:py-14"
    >
      {/* Top editorial title block — synchronized with the active vehicle */}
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

      {/* Full-bleed pure-black interactive drag carousel stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        style={{ touchAction: "pan-y" }}
        className={`relative z-20 my-2 flex min-h-[260px] w-full flex-1 select-none items-center justify-center overflow-hidden bg-[#000000] sm:min-h-[340px] md:min-h-[420px] ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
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
            className="pointer-events-none absolute top-1/2 left-1/2 aspect-[1376/768] w-[min(90vw,540px,115svh)] will-change-[transform,opacity] sm:w-[min(78vw,820px,115svh)] lg:w-[min(72vw,1220px,115svh)]"
            style={{
              transformOrigin: "50% 75.5%",
              opacity: index === 0 ? 1 : index === 1 ? 0.34 : 0,
              visibility: index <= 1 ? "visible" : "hidden",
              zIndex: index === 0 ? 3 : index === 1 ? 2 : 0,
              transform:
                index === 0
                  ? "translate3d(-50%, -50%, 0) scale(1)"
                  : index === 1
                    ? "translate3d(calc(-50% + 94%), -50%, 0) scale(0.94)"
                    : "translate3d(-50%, -50%, 0) scale(0.92)",
            }}
          >
            <div className="relative h-full w-full overflow-hidden" style={FRAME_EDGE_MASK_STYLE}>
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

        {/* Left navigation arrow */}
        <button
          type="button"
          onPointerDown={(event) => event.stopPropagation()}
          onClick={() => goToIndex(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label="Previous vehicle"
          className="absolute top-1/2 left-3 z-40 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/70 text-foreground/85 transition-[border-color,background-color,color,opacity] duration-300 hover:border-white/55 hover:bg-white/10 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver disabled:pointer-events-none disabled:opacity-20 sm:left-6 md:left-10 md:h-11 md:w-11"
        >
          <ChevronLeft className="h-4 w-4 md:h-[18px] md:w-[18px]" strokeWidth={1.5} />
        </button>

        {/* Right navigation arrow */}
        <button
          type="button"
          onPointerDown={(event) => event.stopPropagation()}
          onClick={() => goToIndex(activeIndex + 1)}
          disabled={activeIndex === maxIndex}
          aria-label="Next vehicle"
          className="absolute top-1/2 right-3 z-40 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/70 text-foreground/85 transition-[border-color,background-color,color,opacity] duration-300 hover:border-white/55 hover:bg-white/10 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver disabled:pointer-events-none disabled:opacity-20 sm:right-6 md:right-10 md:h-11 md:w-11"
        >
          <ChevronRight className="h-4 w-4 md:h-[18px] md:w-[18px]" strokeWidth={1.5} />
        </button>
      </div>

      {/* Bottom vehicle description and minimal interactive selector */}
      <footer className="relative z-30 mx-auto w-full max-w-[1440px] px-6 md:px-12">
        <div className="flex flex-col gap-5 border-t border-border/50 pt-5 sm:flex-row sm:items-end sm:justify-between">
          <p
            ref={captionRef}
            className="max-w-lg text-xs leading-6 text-muted-foreground will-change-[opacity] sm:text-sm"
          >
            {activeVehicle.description}
          </p>

          <div className="flex shrink-0 items-center gap-4">
            <span className="text-[10px] tabular-nums uppercase tracking-[0.28em] text-muted-foreground">
              {formattedIndex} <span className="text-silver/40">/</span> {formattedTotal}
            </span>
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Select vehicle">
              {SHOWCASE_VEHICLES.map((vehicle, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={vehicle.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View ${vehicle.year} ${vehicle.maker} ${vehicle.model}`}
                    onClick={() => goToIndex(index)}
                    className="group flex h-6 cursor-pointer items-center py-2 focus-visible:outline-none"
                  >
                    <span
                      className={`block h-px transition-[width,background-color] duration-500 ease-out ${
                        isActive ? "w-7 bg-silver" : "w-3 bg-white/25 group-hover:bg-white/60"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}
