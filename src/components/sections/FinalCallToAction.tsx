import { ArrowUpRight } from "lucide-react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import mustangImage from "@/assets/collection-mustang.jpg";
import type { CameraPresetId, PaintFinishConfig } from "@/components/hero/PaintStage";

const PaintStage = lazy(() => import("@/components/hero/PaintStage"));

interface PaintSwatch extends PaintFinishConfig {
  readonly swatchBg: string;
}

const PAINT_SWATCHES: readonly PaintSwatch[] = [
  {
    id: "metallic-silver",
    name: "Metallic Silver",
    finishType: "Liquid Metallic",
    hex: "#b9c0ca",
    metalness: 0.86,
    roughness: 0.22,
    clearcoatRoughness: 0.06,
    swatchBg: "radial-gradient(circle at 32% 28%, #eef1f5 0%, #b3bac4 48%, #5e646d 100%)",
  },
  {
    id: "racing-red",
    name: "Racing Red",
    finishType: "Gloss Lacquer",
    hex: "#9e1420",
    metalness: 0.56,
    roughness: 0.23,
    clearcoatRoughness: 0.05,
    swatchBg: "radial-gradient(circle at 32% 28%, #e24c58 0%, #9b1420 52%, #47070d 100%)",
  },
  {
    id: "obsidian-black",
    name: "Obsidian Black",
    finishType: "Mirror Gloss",
    hex: "#0d0f13",
    metalness: 0.78,
    roughness: 0.2,
    clearcoatRoughness: 0.04,
    swatchBg: "radial-gradient(circle at 32% 28%, #484d57 0%, #15171c 50%, #050506 100%)",
  },
  {
    id: "champagne-gold",
    name: "Champagne Gold",
    finishType: "Warm Metallic",
    hex: "#b89f78",
    metalness: 0.84,
    roughness: 0.24,
    clearcoatRoughness: 0.06,
    swatchBg: "radial-gradient(circle at 32% 28%, #e9d9bd 0%, #b59b72 52%, #615037 100%)",
  },
  {
    id: "british-racing-green",
    name: "British Racing Green",
    finishType: "Heritage Metallic",
    hex: "#0d3b2b",
    metalness: 0.62,
    roughness: 0.23,
    clearcoatRoughness: 0.05,
    swatchBg: "radial-gradient(circle at 32% 28%, #357d62 0%, #0d3b2b 55%, #051811 100%)",
  },
  {
    id: "midnight-blue",
    name: "Midnight Blue",
    finishType: "Deep Metallic",
    hex: "#122a4e",
    metalness: 0.74,
    roughness: 0.22,
    clearcoatRoughness: 0.05,
    swatchBg: "radial-gradient(circle at 32% 28%, #3d6396 0%, #122a4e 55%, #071122 100%)",
  },
  {
    id: "pearl-white",
    name: "Pearl White",
    finishType: "Satin Pearl",
    hex: "#e6e4de",
    metalness: 0.34,
    roughness: 0.22,
    clearcoatRoughness: 0.06,
    swatchBg: "radial-gradient(circle at 32% 28%, #ffffff 0%, #e4e2dc 58%, #aba79d 100%)",
  },
  {
    id: "gunmetal-grey",
    name: "Gunmetal Grey",
    finishType: "Graphite Metallic",
    hex: "#3e444e",
    metalness: 0.84,
    roughness: 0.24,
    clearcoatRoughness: 0.06,
    swatchBg: "radial-gradient(circle at 32% 28%, #7b8391 0%, #3d434d 54%, #1a1d22 100%)",
  },
];

const VIEW_PRESETS: readonly { readonly id: CameraPresetId; readonly label: string }[] = [
  { id: "three-quarter", label: "3/4 Front" },
  { id: "front", label: "Front" },
  { id: "side", label: "Side" },
  { id: "rear", label: "Rear" },
];

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function FinalCallToAction() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedId, setSelectedId] = useState(PAINT_SWATCHES[0]!.id);
  const [cameraPreset, setCameraPreset] = useState<CameraPresetId>("three-quarter");
  const [canRender3D, setCanRender3D] = useState(false);
  const [isNearViewport, setIsNearViewport] = useState(false);

  const activePaint = PAINT_SWATCHES.find((item) => item.id === selectedId) ?? PAINT_SWATCHES[0]!;

  useEffect(() => {
    setCanRender3D(supportsWebGL());

    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setIsNearViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "650px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="paint-configurator"
      ref={sectionRef}
      aria-labelledby="final-title"
      className="relative isolate flex flex-col justify-between overflow-x-clip border-t border-border/70 bg-[#000000] py-20 text-foreground md:py-24"
    >
      {/* Contained subtle studio illumination strictly behind the central vehicle stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 52% 40% at 50% 48%, rgba(210,218,230,0.085) 0%, rgba(120,130,148,0.025) 45%, transparent 74%)",
        }}
      />

      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-12">
        {/* Top editorial title row */}
        <header className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] uppercase tracking-[0.32em] text-silver/75">
              BESPOKE FINISHES <span className="mx-2 text-muted-foreground">/</span> 1968 MUSTANG
              FASTBACK
            </p>
            <h2
              id="final-title"
              className="mt-3 text-3xl leading-[1.06] font-light uppercase text-foreground sm:text-4xl md:text-5xl"
            >
              Tailor the{" "}
              <span className="font-serif font-normal normal-case italic text-silver">
                exterior lacquer.
              </span>
            </h2>
          </div>

          <a
            href="#collection"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-[10px] uppercase tracking-[0.24em] text-foreground backdrop-blur-xl transition-all duration-300 hover:border-silver/50 hover:bg-white/[0.09]"
          >
            Explore collection
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </header>

        {/* Central illuminated showroom stage */}
        <div className="relative mx-auto mt-8 aspect-[16/10] max-h-[540px] w-full max-w-[1200px] overflow-hidden rounded-[28px] border border-white/[0.09] bg-[radial-gradient(ellipse_75%_65%_at_50%_46%,rgba(38,43,52,0.55)_0%,rgba(12,14,18,0.85)_58%,#000000_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_32px_90px_rgba(0,0,0,0.9)] sm:mt-10 md:aspect-[16/9]">
          {/* Subtle top-left vehicle model mark */}
          <div className="pointer-events-none absolute top-5 left-6 z-20 hidden sm:block">
            <p className="font-serif text-lg italic text-foreground/90">Mustang Fastback</p>
            <p className="text-[9px] uppercase tracking-[0.26em] text-muted-foreground">
              Interactive 3D Paint Studio
            </p>
          </div>

          {/* Interactive camera angle selector */}
          {canRender3D && (
            <div
              role="group"
              aria-label="Vehicle camera views"
              className="absolute top-4 right-4 z-20 flex items-center gap-1 rounded-full border border-white/12 bg-black/55 p-1 backdrop-blur-xl sm:top-5 sm:right-5"
            >
              {VIEW_PRESETS.map((preset) => {
                const active = preset.id === cameraPreset;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCameraPreset(preset.id)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-[9px] uppercase tracking-[0.2em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver ${
                      active
                        ? "bg-white/[0.15] text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* 3D WebGL paint configurator — lazy-mounted & isolated */}
          {canRender3D && isNearViewport ? (
            <Suspense
              fallback={
                <div className="flex h-full w-full items-center justify-center">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    Preparing studio stage
                  </span>
                </div>
              }
            >
              <PaintStage paint={activePaint} cameraPreset={cameraPreset} />
            </Suspense>
          ) : (
            <img
              src={mustangImage}
              alt="1968 Ford Mustang Fastback in a dark automotive studio"
              className="h-full w-full object-contain object-center"
              loading="lazy"
            />
          )}

          {/* Subtle drag hint */}
          {canRender3D && (
            <p className="pointer-events-none absolute bottom-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] uppercase tracking-[0.28em] text-foreground/45">
              Drag to orbit 360°
            </p>
          )}
        </div>

        {/* Floating smoked-glass circular paint swatch dock (inspired by reference screenshot) */}
        <div className="relative z-20 mx-auto -mt-5 flex w-fit max-w-full flex-col items-center sm:-mt-7">
          <div
            role="radiogroup"
            aria-label="Exterior paint finishes"
            className="flex max-w-full items-center gap-2.5 overflow-x-auto rounded-full border border-white/14 bg-[rgba(14,16,20,0.72)] px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_22px_60px_rgba(0,0,0,0.88)] backdrop-blur-2xl sm:gap-3.5 sm:px-6 sm:py-3.5"
          >
            {PAINT_SWATCHES.map((swatch) => {
              const active = swatch.id === selectedId;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-label={`Select ${swatch.name}`}
                  title={swatch.name}
                  onClick={() => setSelectedId(swatch.id)}
                  className={`group relative flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver sm:h-10 sm:w-10 ${
                    active
                      ? "scale-110 border-foreground shadow-[0_0_0_3px_rgba(255,255,255,0.14),0_8px_22px_rgba(0,0,0,0.75)]"
                      : "border-white/20 hover:scale-105 hover:border-white/55"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-full w-full rounded-full"
                    style={{ background: swatch.swatchBg }}
                  />
                  {/* Subtle metallic specular glint */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full"
                    style={{
                      background:
                        "linear-gradient(145deg, rgba(255,255,255,0.34) 0%, transparent 45%)",
                    }}
                  />
                </button>
              );
            })}
          </div>

          {/* Synchronized active finish readout */}
          <div className="mt-5 text-center" aria-live="polite">
            <p className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
              Current Finish:{" "}
              <span className="font-medium text-foreground">{activePaint.name}</span>
            </p>
            <p className="mt-1 text-[9px] uppercase tracking-[0.24em] text-silver/60">
              {activePaint.finishType} · Exterior Paint Only · Original Chrome, Glass &amp; Trim
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
