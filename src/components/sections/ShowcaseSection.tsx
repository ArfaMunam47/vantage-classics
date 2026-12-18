import { useEffect, useRef, useState } from "react";
import db5Cutout from "@/assets/cutouts/db5.webp";
import etypeCutout from "@/assets/cutouts/etype.webp";
import lussoCutout from "@/assets/cutouts/lusso.webp";
import porscheRsCutout from "@/assets/cutouts/911rs.webp";
import mercedes300slCutout from "@/assets/cutouts/300sl.webp";
import miuraCutout from "@/assets/cutouts/miura.webp";
import gt40Cutout from "@/assets/cutouts/gt40.webp";
import corvetteCutout from "@/assets/cutouts/corvette.webp";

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
    image: db5Cutout,
    alt: "Isolated birch silver 1964 Aston Martin DB5 coupé in side profile",
    description:
      "Hand-formed Touring Superleggera aluminum bodywork paired with the quiet authority of an all-alloy straight-six.",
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
    image: etypeCutout,
    alt: "Isolated gunmetal grey 1961 Jaguar E-Type Series 1 coupé in side profile",
    description:
      "Sculpted by aerodynamic mathematics rather than ornament, its long bonnet remains one of motoring's purest forms.",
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
    image: lussoCutout,
    alt: "Isolated obsidian black 1963 Ferrari 250 GT Lusso in side profile",
    description:
      "The final evolution of the 250 GT road line—delicate glasshouse proportions draped over a Colombo V12 chassis.",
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
    image: porscheRsCutout,
    alt: "Isolated slate graphite 1973 Porsche 911 Carrera RS 2.7 in side profile",
    description:
      "Built for homologation and stripped to the essentials—clean stance, ducktail profile, and air-cooled precision.",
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
    image: mercedes300slCutout,
    alt: "Isolated silver 1955 Mercedes-Benz 300 SL Gullwing coupé in side profile",
    description:
      "A tubular spaceframe road car born directly from grand prix engineering, defined by its arched roofline and side strakes.",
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
    image: miuraCutout,
    alt: "Isolated anthracite gunmetal 1968 Lamborghini Miura P400 S in side profile",
    description:
      "Low-slung Bertone bodywork wrapping a transverse mid-mounted V12—the silhouette that defined the modern grand tourer.",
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
    image: gt40Cutout,
    alt: "Isolated midnight slate 1966 Ford GT40 Mk II in side profile",
    description:
      "Purpose-built around a forty-inch roofline to conquer twenty-four-hour endurance racing at unwavering velocity.",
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
    image: corvetteCutout,
    alt: "Isolated satin silver-grey 1963 Chevrolet Corvette Sting Ray split-window coupé in side profile",
    description:
      "A single-year fastback study of tapered fenders and crisp center creases that became an enduring American benchmark.",
  },
];

/**
 * Adds a calm hold plateau on each car before smoothly gliding to the next
 * so wheel, trackpad, and touch scrolling all settle naturally on every vehicle.
 */
function shapeScrollProgress(rawProgress: number, maxIndex: number): number {
  const clamped = Math.max(0, Math.min(maxIndex, rawProgress));
  const base = Math.floor(clamped);
  if (base >= maxIndex) return maxIndex;
  const frac = clamped - base;

  const holdStart = 0.22;
  const holdEnd = 0.78;
  if (frac <= holdStart) return base;
  if (frac >= holdEnd) return base + 1;

  const t = (frac - holdStart) / (holdEnd - holdStart);
  const smooth = t * t * (3 - 2 * t);
  return base + smooth;
}

export function ShowcaseSection() {
  const count = SHOWCASE_VEHICLES.length;
  const maxIndex = count - 1;
  const trackRef = useRef<HTMLElement>(null);
  const carLayerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titleWrapRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const activeIndexRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);

  const activeVehicle = SHOWCASE_VEHICLES[activeIndex] ?? SHOWCASE_VEHICLES[0]!;

  useEffect(() => {
    // Preload all isolated transparent cutouts immediately so zero blank frames ever appear
    for (const vehicle of SHOWCASE_VEHICLES) {
      const preload = new Image();
      preload.src = vehicle.image;
    }

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    const onMotionChange = (event: MediaQueryListEvent) => {
      reducedMotionRef.current = event.matches;
    };
    mq.addEventListener("change", onMotionChange);

    const applyCarTransforms = (progress: number) => {
      const shaped = shapeScrollProgress(progress, maxIndex);
      const nearest = Math.round(shaped);

      // Gently dip editorial typography during the exact midpoint of each cross-transition
      const distFromNearest = Math.abs(shaped - nearest);
      const nextTextOpacity = Math.max(0, Math.min(1, 1 - distFromNearest * 2.2));
      const textShiftY = ((1 - nextTextOpacity) * 6).toFixed(2);
      if (titleWrapRef.current) {
        titleWrapRef.current.style.opacity = nextTextOpacity.toFixed(3);
        titleWrapRef.current.style.transform = `translate3d(0, ${textShiftY}px, 0)`;
      }
      if (captionRef.current) {
        captionRef.current.style.opacity = nextTextOpacity.toFixed(3);
      }

      if (nearest !== activeIndexRef.current && nearest >= 0 && nearest <= maxIndex) {
        activeIndexRef.current = nearest;
        setActiveIndex(nearest);
      }

      for (let i = 0; i < count; i++) {
        const node = carLayerRefs.current[i];
        if (!node) continue;
        const delta = i - shaped;
        const absDelta = Math.abs(delta);

        if (absDelta >= 1.02) {
          node.style.opacity = "0";
          node.style.transform = `translate3d(${delta > 0 ? 72 : -72}px, 0, 0)`;
          node.style.visibility = "hidden";
          continue;
        }

        // Smooth bell curve opacity + restrained studio lateral glide (no zooming/spinning)
        const opacity = Math.pow(Math.max(0, 1 - absDelta), 1.45);
        const shiftX = delta * 72;

        node.style.visibility = "visible";
        node.style.opacity = opacity.toFixed(4);
        node.style.transform = `translate3d(${shiftX.toFixed(2)}px, 0, 0)`;
      }
    };

    const readScrollTarget = () => {
      const track = trackRef.current;
      if (!track) return 0;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const normalized = Math.max(0, Math.min(1, -rect.top / scrollable));
      return normalized * maxIndex;
    };

    const tick = () => {
      const target = targetProgressRef.current;
      const current = currentProgressRef.current;

      if (reducedMotionRef.current) {
        currentProgressRef.current = target;
        applyCarTransforms(target);
        rafRef.current = null;
        return;
      }

      const next = current + (target - current) * 0.14;
      if (Math.abs(target - next) < 0.0008) {
        currentProgressRef.current = target;
        applyCarTransforms(target);
        rafRef.current = null;
        return;
      }

      currentProgressRef.current = next;
      applyCarTransforms(next);
      rafRef.current = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      targetProgressRef.current = readScrollTarget();
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    // Initial synchronous sync
    const initial = readScrollTarget();
    targetProgressRef.current = initial;
    currentProgressRef.current = initial;
    applyCarTransforms(initial);

    window.addEventListener("scroll", scheduleTick, { passive: true });
    window.addEventListener("resize", scheduleTick, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleTick);
      window.removeEventListener("resize", scheduleTick);
      mq.removeEventListener("change", onMotionChange);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [count, maxIndex]);

  return (
    <section
      id="showcase"
      ref={trackRef}
      aria-labelledby="showcase-title"
      className="relative h-[680svh] w-full border-y border-border/60 bg-[#050608] text-foreground"
    >
      {/* ONE persistent, stationary fixed photography studio pinned smoothly during scroll */}
      <div className="sticky top-0 isolate flex h-[100svh] min-h-[560px] w-full flex-col justify-between overflow-hidden bg-[#050608] px-6 py-14 md:px-12 md:py-16">
        {/* LAYER 1 — PERMANENT FIXED BLACK STUDIO LIGHTING & FLOOR (NEVER MOVES, NEVER CHANGES) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20"
          style={{
            background:
              "radial-gradient(ellipse 62% 38% at 50% 56%, rgba(40, 44, 54, 0.24) 0%, rgba(16, 18, 22, 0.08) 46%, transparent 78%)",
          }}
        />
        {/* Fixed subtle satin studio floor gradient directly below the tire contact plane */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-20 h-[38%]"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, rgba(18, 20, 25, 0.22) 32%, rgba(8, 9, 12, 0.72) 68%, #050608 100%)",
          }}
        />

        {/* LAYER 2 — FIXED EDITORIAL TYPOGRAPHY (TOP LEFT) */}
        <header className="relative z-30 mx-auto w-full max-w-[1440px]">
          <p className="text-[10px] uppercase tracking-[0.32em] text-muted-foreground">
            STUDIO ARCHIVE
          </p>
          <div ref={titleWrapRef} className="mt-3 will-change-[transform,opacity]">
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

        {/* LAYER 3 — ISOLATED VEHICLE PRESENTATION STAGE (ONLY LAYER THAT CHANGES ON SCROLL) */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 items-center justify-center">
          <div className="relative aspect-[1280/500] w-[min(88vw,860px)] md:w-[min(74vw,860px)]">
            {/* Fixed realistic studio contact shadow aligned precisely with the uniform tire plane (y=448/500 = 89.6%) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[89.2%] left-1/2 h-[7%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-black/85 blur-lg"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[89.6%] left-1/2 h-[2px] w-[68%] -translate-x-1/2 -translate-y-1/2 bg-black blur-[2px]"
            />

            {/* Stacked transparent WebP vehicle cutouts locked pixel-for-pixel to the same floor line */}
            {SHOWCASE_VEHICLES.map((vehicle, index) => (
              <div
                key={vehicle.id}
                ref={(el) => {
                  carLayerRefs.current[index] = el;
                }}
                aria-hidden={index !== activeIndex}
                className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-[transform,opacity]"
                style={{
                  opacity: index === 0 ? 1 : 0,
                  visibility: index === 0 ? "visible" : "hidden",
                }}
              >
                <img
                  src={vehicle.image}
                  alt={vehicle.alt}
                  draggable={false}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full select-none object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* LAYER 4 — MINIMAL FIXED BOTTOM EDITORIAL DESCRIPTION */}
        <footer className="relative z-30 mx-auto w-full max-w-[1440px] border-t border-border/50 pt-5">
          <p
            ref={captionRef}
            className="max-w-lg text-xs leading-6 text-muted-foreground will-change-[opacity] sm:text-sm"
          >
            {activeVehicle.description}
          </p>
        </footer>
      </div>
    </section>
  );
}
