import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import db5Cutout from "@/assets/images/showcase_cutouts/db5.png";
import etypeCutout from "@/assets/images/showcase_cutouts/etype.png";
import lussoCutout from "@/assets/images/showcase_cutouts/lusso.png";
import porscheRsCutout from "@/assets/images/showcase_cutouts/911rs.png";
import mercedes300slCutout from "@/assets/images/showcase_cutouts/300sl.png";
import gt40Cutout from "@/assets/images/showcase_cutouts/gt40.png";
import corvetteCutout from "@/assets/images/showcase_cutouts/corvette.png";

interface ShowcaseVehicle {
  readonly id: string;
  readonly detailId: string;
  readonly maker: string;
  readonly model: string;
  readonly ghostLabel: string;
  readonly variant: string;
  readonly year: string;
  readonly origin: string;
  readonly engine: string;
  readonly power: string;
  readonly category: string;
  /** Full-resolution 1376x768 transparent RGBA foreground cutout with untouched original RGB pixels. */
  readonly image: string;
  readonly alt: string;
  readonly description: string;
  /** Independent background lighting theme per vehicle (RGB triplets — never applied to the car itself). */
  readonly accentRgb: string;
  readonly glowRgb: string;
  readonly floorBeamRgb: string;
  readonly bgTintRgb: string;
  /** Percentage offset inside the 1376x768 frame to lock horizontal center and tire baseline Y. */
  readonly alignX: number;
  readonly alignY: number;
}

const SHOWCASE_VEHICLES: readonly ShowcaseVehicle[] = [
  {
    id: "aston-martin-db5",
    detailId: "col-aston-db5",
    maker: "Aston Martin",
    model: "DB5",
    ghostLabel: "DB5",
    variant: "Vantage Coupé",
    year: "1964",
    origin: "Newport Pagnell",
    engine: "4.0L Inline-6",
    power: "282 bhp",
    category: "Heritage",
    image: db5Cutout,
    alt: "Birch silver 1964 Aston Martin DB5 coupé in side profile inside a midnight charcoal and champagne-silver automotive studio",
    description:
      "Hand-formed Touring Superleggera aluminum bodywork paired with the quiet authority of an all-alloy straight-six.",
    // Deep midnight charcoal & graphite black with muted champagne-silver & warm-white studio lighting
    accentRgb: "208, 198, 182",
    glowRgb: "64, 66, 72",
    floorBeamRgb: "234, 227, 214",
    bgTintRgb: "18, 19, 22",
    alignX: -1.34,
    alignY: -7.16,
  },
  {
    id: "jaguar-e-type",
    detailId: "col-jaguar-etype",
    maker: "Jaguar",
    model: "E-Type",
    ghostLabel: "E-TYPE",
    variant: "Series 1 Fixed Head",
    year: "1961",
    origin: "Coventry",
    engine: "3.8L Inline-6",
    power: "265 bhp",
    category: "Aerodynamics",
    image: etypeCutout,
    alt: "Opalescent silver-blue 1961 Jaguar E-Type Series 1 coupé in side profile inside a midnight navy blue automotive gallery",
    description:
      "Sculpted by aerodynamic mathematics rather than ornament, its long bonnet remains one of motoring's purest forms.",
    // Midnight Navy Blue + cool blue highlights
    accentRgb: "130, 178, 236",
    glowRgb: "24, 58, 118",
    floorBeamRgb: "184, 214, 248",
    bgTintRgb: "7, 14, 28",
    alignX: -0.22,
    alignY: -5.73,
  },
  {
    id: "ferrari-250-gt-lusso",
    detailId: "col-ferrari-lusso",
    maker: "Ferrari",
    model: "250 GT Lusso",
    ghostLabel: "250 GT",
    variant: "Berlinetta",
    year: "1963",
    origin: "Maranello",
    engine: "3.0L Colombo V12",
    power: "240 bhp",
    category: "Exclusivity",
    image: lussoCutout,
    alt: "Obsidian black 1963 Ferrari 250 GT Lusso in side profile inside a deep burgundy automotive gallery",
    description:
      "The final evolution of the 250 GT road line—delicate glasshouse proportions draped over a Colombo V12 chassis.",
    // Deep Burgundy + sophisticated wine-red illumination
    accentRgb: "212, 128, 144",
    glowRgb: "108, 26, 44",
    floorBeamRgb: "238, 182, 192",
    bgTintRgb: "26, 7, 12",
    alignX: -0.4,
    alignY: -1.69,
  },
  {
    id: "porsche-911-carrera-rs",
    detailId: "col-porsche-911rs",
    maker: "Porsche",
    model: "911 Carrera RS",
    ghostLabel: "911 RS",
    variant: "2.7 Touring",
    year: "1973",
    origin: "Stuttgart",
    engine: "2.7L Flat-6",
    power: "210 bhp",
    category: "Homologation",
    image: porscheRsCutout,
    alt: "Slate graphite 1973 Porsche 911 Carrera RS 2.7 in side profile inside a charcoal graphite gallery with silver light",
    description:
      "Built for homologation and stripped to the essentials—clean stance, ducktail profile, and air-cooled precision.",
    // Charcoal Graphite + subtle silver highlights
    accentRgb: "202, 210, 220",
    glowRgb: "82, 90, 104",
    floorBeamRgb: "232, 238, 244",
    bgTintRgb: "16, 18, 22",
    alignX: -1.09,
    alignY: 1.04,
  },
  {
    id: "mercedes-benz-300-sl",
    detailId: "col-mercedes-300sl",
    maker: "Mercedes-Benz",
    model: "300 SL",
    ghostLabel: "300 SL",
    variant: "Gullwing Coupé",
    year: "1955",
    origin: "Stuttgart",
    engine: "3.0L Inline-6",
    power: "215 bhp",
    category: "Lineage",
    image: mercedes300slCutout,
    alt: "Silver 1955 Mercedes-Benz 300 SL Gullwing coupé in side profile inside a warm champagne automotive gallery",
    description:
      "A tubular spaceframe road car born directly from grand prix engineering, defined by its arched roofline and side strakes.",
    // Warm Champagne + muted golden illumination
    accentRgb: "220, 194, 146",
    glowRgb: "112, 86, 44",
    floorBeamRgb: "242, 224, 186",
    bgTintRgb: "24, 18, 9",
    alignX: -1.85,
    alignY: 1.95,
  },
  {
    id: "ford-gt40-mk2",
    detailId: "col-ford-gt40",
    maker: "Ford",
    model: "GT40 Mk II",
    ghostLabel: "GT40",
    variant: "Endurance Coupé",
    year: "1966",
    origin: "Dearborn / Slough",
    engine: "7.0L V8",
    power: "485 bhp",
    category: "Endurance",
    image: gt40Cutout,
    alt: "Midnight slate 1966 Ford GT40 Mk II in side profile inside a dark titanium metallic automotive gallery",
    description:
      "Purpose-built around a forty-inch roofline to conquer twenty-four-hour endurance racing at unwavering velocity.",
    // Dark Titanium + metallic slate-grey highlights
    accentRgb: "164, 184, 204",
    glowRgb: "54, 68, 86",
    floorBeamRgb: "208, 220, 232",
    bgTintRgb: "11, 15, 21",
    alignX: -0.04,
    alignY: -4.69,
  },
  {
    id: "corvette-sting-ray",
    detailId: "col-chevrolet-corvette",
    maker: "Chevrolet",
    model: "Corvette Sting Ray",
    ghostLabel: "VETTE",
    variant: "Split-Window Coupé",
    year: "1963",
    origin: "Detroit",
    engine: "5.4L Small-Block V8",
    power: "360 bhp",
    category: "Icon",
    image: corvetteCutout,
    alt: "Satin silver-grey 1963 Chevrolet Corvette Sting Ray split-window coupé in side profile inside a deep midnight purple gallery",
    description:
      "A single-year fastback study of tapered fenders and crisp center creases that became an enduring American benchmark.",
    // Deep Midnight Purple + restrained violet illumination
    accentRgb: "184, 152, 228",
    glowRgb: "74, 42, 118",
    floorBeamRgb: "218, 196, 244",
    bgTintRgb: "16, 9, 26",
    alignX: -0.84,
    alignY: -8.46,
  },
];

/** Bold editorial high-contrast serif loaded strictly for the Studio Archive display typography. */
const EDITORIAL_FONT_ID = "vc-studio-archive-editorial-font";
const EDITORIAL_FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;1,700&display=swap";
const EDITORIAL_SERIF_STACK = '"Playfair Display", "Bodoni MT", "Didot", Georgia, serif';

/** Shared hero vehicle frame width scaled smoothly against viewport height so everything fits one desktop screen. */
const HERO_FRAME_CLASS =
  "aspect-[1376/768] w-[min(96vw,600px)] sm:w-[min(88vw,820px)] lg:w-[min(65vw,1060px,106svh)] xl:w-[min(67vw,1160px,112svh)]";

/** Padding offset keeping the vehicle and display title optically balanced alongside the right-hand info panel. */
const DESKTOP_STAGE_OFFSET_CLASS = "lg:pr-[16vw] xl:pr-[14vw]";

function getGhostSizeClass(label: string): string {
  if (label.length >= 8) {
    return "text-[17.5vw] sm:text-[15.5vw] lg:text-[min(13.5vw,23svh)] xl:text-[min(14.5vw,24.5svh)]";
  }
  if (label.length >= 5) {
    return "text-[23vw] sm:text-[20.5vw] lg:text-[min(18.5vw,30svh)] xl:text-[min(19.5vw,32svh)]";
  }
  if (label.length === 4) {
    return "text-[28vw] sm:text-[24vw] lg:text-[min(22.5vw,35svh)] xl:text-[min(24vw,37svh)]";
  }
  return "text-[33vw] sm:text-[29vw] lg:text-[min(26vw,40svh)] xl:text-[min(27.5vw,42.5svh)]";
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

type StagePhase = "idle" | "exiting" | "entering";

export function ShowcaseSection() {
  const count = SHOWCASE_VEHICLES.length;
  const maxIndex = count - 1;

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const titleWrapRef = useRef<HTMLDivElement>(null);
  const heritageWrapRef = useRef<HTMLDivElement>(null);

  const reducedMotionRef = useRef(false);
  const transitionTimerRef = useRef(0);
  const enterRafRef = useRef(0);
  const pendingIndexRef = useRef(0);
  const activeIndexRef = useRef(0);
  const wheelLockRef = useRef(0);

  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    lockedHorizontal: false,
  });

  // `activeIndex` drives theme, lighting, typography, info panel, counter, and active thumbnail immediately.
  // `displayedIndex` swaps strictly after the outgoing vehicle fades completely away.
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayedIndex, setDisplayedIndex] = useState(0);
  const [stagePhase, setStagePhase] = useState<StagePhase>("idle");
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isDragging, setIsDragging] = useState(false);

  const activeVehicle = SHOWCASE_VEHICLES[activeIndex] ?? SHOWCASE_VEHICLES[0]!;
  const displayedVehicle = SHOWCASE_VEHICLES[displayedIndex] ?? SHOWCASE_VEHICLES[0]!;
  const formattedIndex = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(count).padStart(2, "0");

  // Load bold editorial serif font and preload/decode all 7 transparent foreground PNG cutouts.
  useEffect(() => {
    if (!document.getElementById(EDITORIAL_FONT_ID)) {
      const link = document.createElement("link");
      link.id = EDITORIAL_FONT_ID;
      link.rel = "stylesheet";
      link.href = EDITORIAL_FONT_HREF;
      document.head.appendChild(link);
    }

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

    return () => {
      window.clearTimeout(transitionTimerRef.current);
      window.cancelAnimationFrame(enterRafRef.current);
      mq.removeEventListener("change", onMotionChange);
    };
  }, []);

  const selectVehicle = useCallback(
    (nextRaw: number) => {
      const next = clamp(nextRaw, 0, maxIndex);
      if (next === activeIndexRef.current && next === pendingIndexRef.current) return;

      const moveDir: 1 | -1 = next >= activeIndexRef.current ? 1 : -1;
      activeIndexRef.current = next;
      pendingIndexRef.current = next;
      setDirection(moveDir);
      setActiveIndex(next);

      if (!reducedMotionRef.current) {
        titleWrapRef.current?.animate?.(
          [
            { opacity: 0.25, transform: "translate3d(0, 6px, 0)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)" },
          ],
          { duration: 480, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        );
        heritageWrapRef.current?.animate?.(
          [
            { opacity: 0.22, transform: "translate3d(0, 8px, 0)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)" },
          ],
          { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        );
      }

      window.clearTimeout(transitionTimerRef.current);
      window.cancelAnimationFrame(enterRafRef.current);

      if (reducedMotionRef.current) {
        setDisplayedIndex(next);
        setStagePhase("idle");
        return;
      }

      setStagePhase("exiting");

      transitionTimerRef.current = window.setTimeout(() => {
        const target = pendingIndexRef.current;
        setDisplayedIndex(target);
        setStagePhase("entering");

        enterRafRef.current = window.requestAnimationFrame(() => {
          enterRafRef.current = window.requestAnimationFrame(() => {
            setStagePhase("idle");
          });
        });
      }, 240);
    },
    [maxIndex],
  );

  // Keyboard ArrowLeft / ArrowRight navigation.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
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
      selectVehicle(activeIndexRef.current + (event.key === "ArrowRight" ? 1 : -1));
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectVehicle]);

  // Horizontal trackpad / mouse-wheel swipe support.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) || Math.abs(event.deltaX) < 18) {
        return;
      }
      event.preventDefault();
      const now = performance.now();
      if (now - wheelLockRef.current < 420) return;
      wheelLockRef.current = now;
      selectVehicle(activeIndexRef.current + (event.deltaX > 0 ? 1 : -1));
    };

    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [selectVehicle]);

  // Direct pointer drag / swipe switching.
  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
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
    if (!drag.lockedHorizontal) {
      const dx = event.clientX - drag.startX;
      const dy = event.clientY - drag.startY;
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 10) {
        drag.active = false;
        return;
      }
      if (Math.abs(dx) > 10 && Math.abs(dx) >= Math.abs(dy)) {
        drag.lockedHorizontal = true;
        setIsDragging(true);
      }
    }
  };

  const finishPointerDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) return;

    const dx = event.clientX - drag.startX;
    if (drag.lockedHorizontal && Math.abs(dx) >= 48) {
      selectVehicle(activeIndexRef.current + (dx < 0 ? 1 : -1));
    }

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

  const carTransitionStyle =
    stagePhase === "exiting"
      ? {
          opacity: 0,
          transform: `translate3d(${direction > 0 ? -24 : 24}px, 0, 0)`,
          transition: "opacity 230ms cubic-bezier(0.4, 0, 1, 1), transform 230ms ease-in",
        }
      : stagePhase === "entering"
        ? {
            opacity: 0,
            transform: `translate3d(${direction > 0 ? 24 : -24}px, 0, 0)`,
            transition: "none",
          }
        : {
            opacity: 1,
            transform: "translate3d(0, 0, 0)",
            transition:
              "opacity 480ms cubic-bezier(0.22, 1, 0.36, 1), transform 540ms cubic-bezier(0.22, 1, 0.36, 1)",
          };

  return (
    <section
      id="showcase"
      ref={sectionRef}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="Vantage Classics Studio Archive exhibition"
      className="relative isolate flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip bg-[#000000] py-7 text-foreground focus-visible:outline-none sm:py-8 lg:h-[100svh] lg:min-h-[680px] lg:max-h-[1080px] lg:overflow-hidden lg:py-6 xl:py-7"
    >
      {/* LAYER 1: Independent studio background atmosphere & lighting (never affects the vehicle layer) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {SHOWCASE_VEHICLES.map((vehicle, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={`atmo-${vehicle.id}`}
              className="absolute inset-0 transition-opacity duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{ opacity: isActive ? 1 : 0 }}
            >
              {/* Deep studio wall tone */}
              <div
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(ellipse 96% 86% at 44% 52%, rgba(${vehicle.bgTintRgb}, 0.96) 0%, rgba(${vehicle.bgTintRgb}, 0.42) 56%, rgba(0,0,0,1) 100%)`,
                }}
              />
              {/* Soft metallic studio backdrop illumination */}
              <div
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(ellipse 64% 52% at 42% 46%, rgba(${vehicle.glowRgb}, 0.42) 0%, rgba(${vehicle.glowRgb}, 0.14) 48%, rgba(0,0,0,0) 78%)`,
                }}
              />
              {/* Subtle directional warm/accent floor-sweep light entering from the left */}
              <div
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(ellipse 36% 10% at 24% 66.5%, rgba(${vehicle.floorBeamRgb}, 0.18) 0%, rgba(${vehicle.accentRgb}, 0.08) 44%, rgba(0,0,0,0) 80%)`,
                }}
              />
              {/* Wide reflective floor horizon glow */}
              <div
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(ellipse 72% 18% at 42% 76%, rgba(${vehicle.glowRgb}, 0.34) 0%, rgba(${vehicle.accentRgb}, 0.08) 48%, rgba(0,0,0,0) 82%)`,
                }}
              />
            </div>
          );
        })}

        {/* Dark perimeter vignette preserving an exclusive gallery frame */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 90% 80% at 46% 52%, rgba(0,0,0,0) 42%, rgba(0,0,0,0.82) 100%)",
          }}
        />

        {/* LAYER 2: Bold, oversized editorial serif model typography positioned behind the vehicle */}
        <div
          className={`pointer-events-none absolute inset-x-0 top-[42%] flex -translate-y-1/2 items-center justify-center select-none overflow-hidden text-center ${DESKTOP_STAGE_OFFSET_CLASS}`}
        >
          {SHOWCASE_VEHICLES.map((vehicle, index) => {
            const isActive = index === activeIndex;
            const offset = index < activeIndex ? -28 : index > activeIndex ? 28 : 0;
            return (
              <span
                key={`ghost-${vehicle.id}`}
                aria-hidden="true"
                className={`block whitespace-nowrap font-bold italic leading-[0.86] tracking-[0.02em] transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  isActive ? "relative" : "pointer-events-none absolute inset-0"
                } ${getGhostSizeClass(vehicle.ghostLabel)}`}
                style={{
                  fontFamily: EDITORIAL_SERIF_STACK,
                  fontVariantNumeric: "lining-nums",
                  fontFeatureSettings: '"lnum" 1',
                  opacity: isActive ? 1 : 0,
                  transform: `translate3d(${offset}px, 0, 0)`,
                  backgroundImage: `linear-gradient(180deg, rgba(${vehicle.floorBeamRgb}, 0.34) 0%, rgba(${vehicle.accentRgb}, 0.24) 48%, rgba(${vehicle.glowRgb}, 0.09) 82%, rgba(0,0,0,0) 100%)`,
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                {vehicle.ghostLabel}
              </span>
            );
          })}
        </div>
      </div>

      {/* Top-left automotive identity + minimal top-right circular pagination */}
      <header className="relative z-30 mx-auto flex w-full max-w-[1440px] shrink-0 items-start justify-between gap-6 px-6 md:px-12">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.34em] text-[#c8d0cc]">
              Studio Archive
            </p>
            <span
              aria-hidden="true"
              className="hidden h-px w-28 transition-colors duration-700 sm:block"
              style={{
                background: `linear-gradient(90deg, rgba(${activeVehicle.accentRgb}, 0.45), rgba(${activeVehicle.accentRgb}, 0.05))`,
              }}
            />
          </div>

          <div ref={titleWrapRef} className="mt-1.5 will-change-[opacity,transform]">
            <h2
              id="showcase-title"
              className="font-sans text-3xl leading-[1.02] font-light uppercase tracking-[0.06em] text-[#f5f7f6] sm:text-4xl md:text-[46px] lg:text-[52px] xl:text-[56px]"
            >
              <span>{activeVehicle.maker}</span>{" "}
              <span
                className="font-serif font-normal normal-case italic tracking-[0.01em] transition-colors duration-700"
                style={{ color: `rgb(${activeVehicle.floorBeamRgb})` }}
              >
                {activeVehicle.model}
              </span>
            </h2>
            <p className="mt-2 text-[10px] font-medium leading-relaxed uppercase tracking-[0.18em] text-[#b8c1bd] sm:text-[11px] sm:leading-normal sm:tracking-[0.26em]">
              <span>{activeVehicle.year}</span>
              <span
                className="mx-2.5 transition-colors duration-700"
                style={{ color: `rgba(${activeVehicle.accentRgb}, 0.72)` }}
                aria-hidden="true"
              >
                ·
              </span>
              <span>{activeVehicle.variant}</span>
              <span
                className="mx-2.5 transition-colors duration-700"
                style={{ color: `rgba(${activeVehicle.accentRgb}, 0.72)` }}
                aria-hidden="true"
              >
                ·
              </span>
              <span>{activeVehicle.engine}</span>
              <span
                className="mx-2.5 transition-colors duration-700"
                style={{ color: `rgba(${activeVehicle.accentRgb}, 0.72)` }}
                aria-hidden="true"
              >
                ·
              </span>
              <span>{activeVehicle.power}</span>
              <span
                className="mx-2.5 transition-colors duration-700"
                style={{ color: `rgba(${activeVehicle.accentRgb}, 0.72)` }}
                aria-hidden="true"
              >
                ·
              </span>
              <span>{activeVehicle.origin}</span>
            </p>
          </div>
        </div>

        {/* Clean top-right circular prev / counter / next stepper (desktop) */}
        <div className="hidden shrink-0 items-center gap-3.5 pt-1.5 md:flex">
          <button
            type="button"
            onClick={() => selectVehicle(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous exhibit"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-black/45 text-[#e6ece9] transition-all duration-300 hover:border-white/45 hover:bg-white/[0.06] disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
          </button>
          <span className="min-w-[60px] text-center text-[12px] font-medium tabular-nums tracking-[0.22em] text-[#e6ece9]">
            {formattedIndex}{" "}
            <span style={{ color: `rgba(${activeVehicle.accentRgb}, 0.72)` }}>/</span>{" "}
            {formattedTotal}
          </span>
          <button
            type="button"
            onClick={() => selectVehicle(activeIndex + 1)}
            disabled={activeIndex === maxIndex}
            aria-label="Next exhibit"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-black/45 text-[#e6ece9] transition-all duration-300 hover:border-white/45 hover:bg-white/[0.06] disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>
      </header>

      {/* Main exhibition area */}
      <div className="relative my-1 flex min-h-0 w-full flex-1 flex-col justify-center">
        {/* Left-edge vertical exhibition counter (desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-6 top-1/2 z-30 hidden -translate-y-1/2 items-center gap-3 xl:left-12 xl:flex"
        >
          <span
            className="h-14 w-[1.5px] transition-colors duration-700"
            style={{ backgroundColor: `rgba(${activeVehicle.accentRgb}, 0.56)` }}
          />
          <div className="leading-tight">
            <p
              className="font-sans text-[19px] font-medium tabular-nums tracking-[0.06em] transition-colors duration-700"
              style={{ color: `rgb(${activeVehicle.floorBeamRgb})` }}
            >
              {formattedIndex}
            </p>
            <p className="mt-1 text-[10px] font-medium tabular-nums tracking-[0.2em] text-[#98a49e]">
              / {formattedTotal}
            </p>
          </div>
        </div>

        <div
          ref={stageRef}
          onDragStart={(event) => event.preventDefault()}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishPointerDrag}
          onPointerCancel={finishPointerDrag}
          data-cursor="hover"
          style={{ touchAction: "pan-y" }}
          className={`relative flex min-h-[240px] w-full flex-1 select-none items-center justify-center bg-transparent sm:min-h-[340px] lg:min-h-0 ${DESKTOP_STAGE_OFFSET_CLASS} ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {/* Single active exhibit frame: independent floor ring/shadow + isolated opaque foreground vehicle */}
          <div className={`relative ${HERO_FRAME_CLASS}`}>
            {/* FLOOR LAYER (z-0): Delicate elliptical gallery plinth + grounded contact shadow beneath the tires */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[-7%] top-[76%] z-0 -translate-y-1/2"
            >
              {/* Soft reflective floor glow tinted to the active vehicle */}
              <div
                className="mx-auto h-24 w-[108%] rounded-[50%] blur-2xl transition-[background] duration-[900ms] ease-out sm:h-28"
                style={{
                  background: `radial-gradient(ellipse 54% 52% at 50% 50%, rgba(${activeVehicle.glowRgb}, 0.4) 0%, rgba(${activeVehicle.accentRgb}, 0.1) 44%, rgba(0,0,0,0) 78%)`,
                }}
              />
              {/* Delicate elliptical studio ring seated cleanly beneath and around the tires */}
              <div
                className="pointer-events-none absolute left-1/2 top-[50%] h-[58%] w-[96%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] transition-[box-shadow,border-color] duration-[900ms] ease-out"
                style={{
                  border: `1px solid rgba(${activeVehicle.accentRgb}, 0.28)`,
                  background: `radial-gradient(ellipse 52% 48% at 50% 50%, rgba(${activeVehicle.glowRgb}, 0.16) 0%, rgba(0,0,0,0.48) 72%, rgba(0,0,0,0) 100%)`,
                  boxShadow: `0 0 18px rgba(${activeVehicle.glowRgb}, 0.24)`,
                }}
              />
              {/* Whisper-thin inner echo arc */}
              <div
                className="pointer-events-none absolute left-1/2 top-[50%] h-[42%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] transition-[border-color] duration-[900ms] ease-out"
                style={{
                  border: `1px solid rgba(${activeVehicle.accentRgb}, 0.08)`,
                }}
              />
              {/* Subtle independent realistic ground shadow directly under the vehicle chassis & tires */}
              <div
                className="pointer-events-none absolute left-1/2 top-[43%] h-[20%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] blur-sm"
                style={{
                  background:
                    "radial-gradient(ellipse 52% 54% at 50% 50%, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.52) 60%, rgba(0,0,0,0) 100%)",
                }}
              />
            </div>

            {/* FOREGROUND VEHICLE LAYER (z-10): 100% independent transparent PNG cutout — zero blend mode, zero filter, zero overlay */}
            <div
              key={displayedVehicle.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${displayedIndex + 1} of ${count}: ${displayedVehicle.year} ${displayedVehicle.maker} ${displayedVehicle.model}`}
              data-exhibit-vehicle={displayedVehicle.id}
              className="pointer-events-none absolute inset-0 z-10 bg-transparent will-change-[opacity,transform]"
              style={carTransitionStyle}
            >
              <img
                src={displayedVehicle.image}
                alt={displayedVehicle.alt}
                draggable={false}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="h-full w-full select-none object-contain"
                style={{
                  transform: `translate3d(${displayedVehicle.alignX}%, ${displayedVehicle.alignY}%, 0)`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Right-side refined vehicle information panel */}
        <aside
          aria-label="Vehicle information"
          className="relative z-30 mx-auto mt-5 w-full max-w-[1440px] px-6 md:px-12 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-1/2 lg:mt-0 lg:-translate-y-1/2"
        >
          <div
            ref={heritageWrapRef}
            className="will-change-[opacity,transform] lg:pointer-events-auto lg:ml-auto lg:w-[248px] xl:w-[278px]"
          >
            <span
              aria-hidden="true"
              className="block h-[2px] w-9 transition-colors duration-700"
              style={{ backgroundColor: `rgb(${activeVehicle.accentRgb})` }}
            />
            <h3 className="mt-4 font-sans text-[19px] font-medium uppercase tracking-[0.26em] text-[#f4f7f5]">
              {activeVehicle.category}
            </h3>

            <p className="mt-3.5 max-w-md text-[13.5px] leading-[1.72] text-[#b4bdb9]">
              {activeVehicle.description}
            </p>

            <div className="mt-6">
              <Link
                to="/vehicle/$vehicleId"
                params={{ vehicleId: activeVehicle.detailId }}
                data-cursor="hover"
                className="group inline-flex min-h-[42px] cursor-pointer items-center gap-3 rounded-full border px-6 py-2.5 text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#eff5f2] transition-all duration-300 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
                style={{
                  borderColor: `rgba(${activeVehicle.accentRgb}, 0.52)`,
                  boxShadow: `0 0 18px rgba(${activeVehicle.glowRgb}, 0.22)`,
                }}
              >
                <span>Explore Details</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  style={{ color: `rgb(${activeVehicle.floorBeamRgb})` }}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* Bottom 7-vehicle museum thumbnail gallery */}
      <footer className="relative z-30 mx-auto w-full max-w-[1440px] shrink-0 px-6 md:px-12">
        <div
          className="flex items-center gap-2.5 border-t pt-3.5 transition-colors duration-700 sm:gap-3.5 sm:pt-4"
          style={{ borderColor: `rgba(${activeVehicle.accentRgb}, 0.14)` }}
        >
          <button
            type="button"
            onClick={() => selectVehicle(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous vehicle"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-black/55 text-[#e6ece9] transition-all duration-300 hover:border-white/45 hover:text-white disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver sm:h-10 sm:w-10"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
          </button>

          <div
            role="tablist"
            aria-label="Studio Archive vehicles"
            className="flex min-w-0 flex-1 items-center justify-start gap-2.5 overflow-x-auto px-0.5 py-1.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:gap-3 lg:justify-between"
          >
            {SHOWCASE_VEHICLES.map((vehicle, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={`thumb-${vehicle.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`${index + 1}. ${vehicle.year} ${vehicle.maker} ${vehicle.model}`}
                  onClick={() => selectVehicle(index)}
                  data-cursor="hover"
                  className={`group relative shrink-0 cursor-pointer rounded-[10px] p-[1.5px] transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver lg:flex-1 ${
                    isSelected ? "opacity-100" : "opacity-85 hover:opacity-100"
                  }`}
                  style={{
                    background: isSelected
                      ? `linear-gradient(135deg, rgba(${vehicle.floorBeamRgb}, 0.98) 0%, rgba(${vehicle.accentRgb}, 0.45) 26%, rgba(${vehicle.glowRgb}, 0.88) 50%, rgba(${vehicle.accentRgb}, 0.55) 74%, rgba(${vehicle.floorBeamRgb}, 0.95) 100%)`
                      : `linear-gradient(135deg, rgba(${vehicle.accentRgb}, 0.62) 0%, rgba(${vehicle.glowRgb}, 0.42) 32%, rgba(${vehicle.accentRgb}, 0.16) 50%, rgba(${vehicle.glowRgb}, 0.48) 68%, rgba(${vehicle.accentRgb}, 0.58) 100%)`,
                    boxShadow: isSelected
                      ? `0 0 0 1px rgba(${vehicle.accentRgb}, 0.25), 0 0 16px rgba(${vehicle.accentRgb}, 0.36), 0 6px 22px rgba(${vehicle.glowRgb}, 0.55)`
                      : `0 0 10px rgba(${vehicle.glowRgb}, 0.32)`,
                  }}
                >
                  {/* Inner dark gallery cavity matching original total 4px padding */}
                  <div
                    className="relative overflow-hidden rounded-[8.5px] bg-[#0c0e11] p-[2.5px]"
                    style={{
                      boxShadow: isSelected
                        ? `inset 0 0 14px rgba(${vehicle.accentRgb}, 0.2), inset 0 1px 0 rgba(${vehicle.floorBeamRgb}, 0.28)`
                        : `inset 0 0 10px rgba(${vehicle.glowRgb}, 0.22)`,
                    }}
                  >
                    <div
                      className="mx-auto aspect-[16/9] h-[44px] overflow-hidden rounded-[4px] sm:h-[54px] lg:h-[56px] lg:w-full lg:max-w-[136px] xl:h-[64px]"
                      style={{
                        background:
                          "radial-gradient(ellipse 82% 72% at 50% 56%, rgba(255,255,255,0.12) 0%, rgba(16,18,22,0.95) 100%)",
                      }}
                    >
                      <img
                        src={vehicle.image}
                        alt={vehicle.model}
                        draggable={false}
                        className={`h-full w-full object-contain transition-transform duration-300 ${
                          isSelected ? "scale-[1.05]" : "group-hover:scale-[1.04]"
                        }`}
                        style={{
                          transform: `translate3d(${vehicle.alignX}%, ${vehicle.alignY}%, 0)`,
                        }}
                      />
                    </div>

                    {/* Top-center specular hairline sheen matching vehicle color */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-4 top-0 h-px transition-opacity duration-300 ${
                        isSelected ? "opacity-100" : "opacity-45 group-hover:opacity-90"
                      }`}
                      style={{
                        background: `linear-gradient(90deg, transparent 0%, rgba(${vehicle.floorBeamRgb}, 0.92) 50%, transparent 100%)`,
                      }}
                    />

                    {/* Bottom luminous accent plinth beam matching vehicle color */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-2.5 bottom-0 transition-all duration-300 ${
                        isSelected
                          ? "h-[2px] opacity-100"
                          : "h-[1.5px] opacity-55 group-hover:opacity-95"
                      }`}
                      style={{
                        background: `linear-gradient(90deg, transparent 0%, rgba(${vehicle.accentRgb}, 0.72) 18%, rgb(${vehicle.floorBeamRgb}) 50%, rgba(${vehicle.accentRgb}, 0.72) 82%, transparent 100%)`,
                        boxShadow: isSelected
                          ? `0 0 10px rgba(${vehicle.accentRgb}, 0.85)`
                          : "none",
                      }}
                    />
                  </div>

                  {/* Machined L-shaped corner brackets echoing each car's color */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -left-[0.5px] -top-[0.5px] rounded-tl-[10px] border-l-[2px] border-t-[2px] transition-all duration-300 ${
                      isSelected
                        ? "h-3 w-3 opacity-100"
                        : "h-2 w-2 opacity-75 group-hover:h-2.5 group-hover:w-2.5 group-hover:opacity-100"
                    }`}
                    style={{
                      borderColor: `rgb(${isSelected ? vehicle.floorBeamRgb : vehicle.accentRgb})`,
                      filter: isSelected
                        ? `drop-shadow(0 0 4px rgba(${vehicle.floorBeamRgb}, 0.75))`
                        : "none",
                    }}
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-[0.5px] -top-[0.5px] rounded-tr-[10px] border-r-[2px] border-t-[2px] transition-all duration-300 ${
                      isSelected
                        ? "h-3 w-3 opacity-100"
                        : "h-2 w-2 opacity-75 group-hover:h-2.5 group-hover:w-2.5 group-hover:opacity-100"
                    }`}
                    style={{
                      borderColor: `rgb(${isSelected ? vehicle.floorBeamRgb : vehicle.accentRgb})`,
                      filter: isSelected
                        ? `drop-shadow(0 0 4px rgba(${vehicle.floorBeamRgb}, 0.75))`
                        : "none",
                    }}
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -bottom-[0.5px] -left-[0.5px] rounded-bl-[10px] border-b-[2px] border-l-[2px] transition-all duration-300 ${
                      isSelected
                        ? "h-3 w-3 opacity-100"
                        : "h-2 w-2 opacity-75 group-hover:h-2.5 group-hover:w-2.5 group-hover:opacity-100"
                    }`}
                    style={{
                      borderColor: `rgb(${isSelected ? vehicle.floorBeamRgb : vehicle.accentRgb})`,
                      filter: isSelected
                        ? `drop-shadow(0 0 4px rgba(${vehicle.floorBeamRgb}, 0.75))`
                        : "none",
                    }}
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -bottom-[0.5px] -right-[0.5px] rounded-br-[10px] border-b-[2px] border-r-[2px] transition-all duration-300 ${
                      isSelected
                        ? "h-3 w-3 opacity-100"
                        : "h-2 w-2 opacity-75 group-hover:h-2.5 group-hover:w-2.5 group-hover:opacity-100"
                    }`}
                    style={{
                      borderColor: `rgb(${isSelected ? vehicle.floorBeamRgb : vehicle.accentRgb})`,
                      filter: isSelected
                        ? `drop-shadow(0 0 4px rgba(${vehicle.floorBeamRgb}, 0.75))`
                        : "none",
                    }}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => selectVehicle(activeIndex + 1)}
            disabled={activeIndex === maxIndex}
            aria-label="Next vehicle"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-black/55 text-[#e6ece9] transition-all duration-300 hover:border-white/45 hover:text-white disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver sm:h-10 sm:w-10"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        {/* Mobile counter row */}
        <div className="mt-2.5 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.28em] text-[#9aa6a0] md:hidden">
          <span>{isDragging ? "Switching" : activeVehicle.model}</span>
          <span className="tabular-nums text-[#e6ece9]">
            {formattedIndex} / {formattedTotal}
          </span>
        </div>
      </footer>
    </section>
  );
}
