import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Maximize2,
  RotateCcw,
  Rotate3d,
  X,
} from "lucide-react";
import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  BUMPER_OPTIONS,
  EXTERIOR_FINISHES,
  HEADLIGHT_OPTIONS,
  INTERIOR_LEATHER_OPTIONS,
  INTERIOR_TRIM_OPTIONS,
  MIRROR_FINISH_OPTIONS,
  TRIM_FINISH_OPTIONS,
  WHEEL_OPTIONS,
  type VehicleRecord,
} from "@/lib/vehicleCatalog";
import type { CameraAngleId, Vehicle3DConfig } from "./InteractiveVehicle3D";
import { InteriorSwatchPreview, VehicleWheelPreview } from "./VehicleWheelPreview";

const InteractiveVehicle3D = lazy(() => import("./InteractiveVehicle3D"));

type DetailTab =
  | "exterior"
  | "wheels"
  | "details"
  | "interior"
  | "overview"
  | "specifications"
  | "heritage"
  | "engineering"
  | "gallery";

interface DarkViewOption {
  readonly id: string;
  readonly label: string;
  readonly image: string;
  readonly alt: string;
  readonly objectPosition: string;
  readonly scale: number;
  readonly darkMode: boolean;
}

const CAMERA_ANGLES: readonly { readonly id: CameraAngleId; readonly label: string }[] = [
  { id: "three-quarter", label: "Three-Quarter" },
  { id: "front", label: "Front" },
  { id: "side", label: "Side" },
  { id: "rear", label: "Rear" },
  { id: "interior", label: "Interior" },
];

const PURE_BLACK_CAR_MASK = {
  mixBlendMode: "lighten" as const,
  maskImage:
    "linear-gradient(to right, transparent 0%, #000 5%, #000 95%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 14%, #000 76%, transparent 82%)",
  maskComposite: "intersect" as const,
  WebkitMaskImage:
    "linear-gradient(to right, transparent 0%, #000 5%, #000 95%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 14%, #000 76%, transparent 82%)",
  WebkitMaskComposite: "source-in" as const,
} as const;

const PURE_BLACK_DETAIL_MASK = {
  mixBlendMode: "lighten" as const,
  WebkitMaskImage:
    "radial-gradient(ellipse 92% 88% at 50% 50%, #000 68%, rgba(0,0,0,0.4) 88%, transparent 100%)",
  maskImage:
    "radial-gradient(ellipse 92% 88% at 50% 50%, #000 68%, rgba(0,0,0,0.4) 88%, transparent 100%)",
} as const;

const UNIFORM_FLOOR_POOL = {
  top: "76%",
  left: "50%",
  width: "82%",
  height: "14%",
  transform: "translate(-50%, -36%)",
  filter: "blur(12px)",
  background:
    "radial-gradient(ellipse 48% 46% at 50% 50%, rgba(190, 200, 218, 0.11) 0%, rgba(128, 138, 156, 0.04) 48%, rgba(0, 0, 0, 0) 78%)",
} as const;

const UNIFORM_CONTACT_SHADOW = {
  top: "75.2%",
  left: "50%",
  width: "64%",
  height: "3.4%",
  transform: "translate(-50%, -50%)",
  filter: "blur(4px)",
  background:
    "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.45) 55%, rgba(0, 0, 0, 0) 100%)",
} as const;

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

function padTwo(value: number): string {
  return String(value).padStart(2, "0");
}

export function VehicleDetailStudio({ vehicle }: { vehicle: VehicleRecord }) {
  const navigate = useNavigate();

  const [paintId, setPaintId] = useState(vehicle.defaultPaintId);
  const [wheelId, setWheelId] = useState(vehicle.defaultWheelId);
  const [trimId, setTrimId] = useState(TRIM_FINISH_OPTIONS[0]!.id);
  const [mirrorId, setMirrorId] = useState(MIRROR_FINISH_OPTIONS[0]!.id);
  const [bumperId, setBumperId] = useState<"chrome" | "body" | "deleted">("chrome");
  const [headlightId, setHeadlightId] = useState<"halogen" | "xenon">("halogen");
  const [leatherId, setLeatherId] = useState(INTERIOR_LEATHER_OPTIONS[0]!.id);
  const [interiorTrimId, setInteriorTrimId] = useState(INTERIOR_TRIM_OPTIONS[0]!.id);

  const [cameraAngle, setCameraAngle] = useState<CameraAngleId>("three-quarter");
  const [resetSignal, setResetSignal] = useState(0);
  const [isCustomOrbit, setIsCustomOrbit] = useState(false);

  const isLive3DVehicle = vehicle.stageMode === "3d" && !!vehicle.modelUrl;
  const [activeTab, setActiveTab] = useState<DetailTab>(isLive3DVehicle ? "exterior" : "overview");
  const [activeViewId, setActiveViewId] = useState("profile");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(true);
  const [webGLFailed, setWebGLFailed] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setIsClient(true);
    setHasWebGL(supportsWebGL());
  }, []);

  useEffect(() => {
    const is3D = vehicle.stageMode === "3d" && !!vehicle.modelUrl;
    setPaintId(vehicle.defaultPaintId);
    setWheelId(vehicle.defaultWheelId);
    setTrimId(TRIM_FINISH_OPTIONS[0]!.id);
    setMirrorId(MIRROR_FINISH_OPTIONS[0]!.id);
    setBumperId("chrome");
    setHeadlightId("halogen");
    setLeatherId(INTERIOR_LEATHER_OPTIONS[0]!.id);
    setInteriorTrimId(INTERIOR_TRIM_OPTIONS[0]!.id);
    setCameraAngle("three-quarter");
    setResetSignal((n) => n + 1);
    setIsCustomOrbit(false);
    setActiveTab(is3D ? "exterior" : "overview");
    setActiveViewId("profile");
    setLightboxIndex(null);
    setWebGLFailed(false);
    setFailedImages({});
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [
    vehicle.id,
    vehicle.defaultPaintId,
    vehicle.defaultWheelId,
    vehicle.stageMode,
    vehicle.modelUrl,
  ]);

  const markImageFailed = useCallback((key: string) => {
    setFailedImages((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  }, []);

  const paint = useMemo(
    () => EXTERIOR_FINISHES.find((p) => p.id === paintId) ?? EXTERIOR_FINISHES[0]!,
    [paintId],
  );
  const wheel = useMemo(
    () => WHEEL_OPTIONS.find((w) => w.id === wheelId) ?? WHEEL_OPTIONS[0]!,
    [wheelId],
  );
  const trim = useMemo(
    () => TRIM_FINISH_OPTIONS.find((t) => t.id === trimId) ?? TRIM_FINISH_OPTIONS[0]!,
    [trimId],
  );
  const mirror = useMemo(
    () => MIRROR_FINISH_OPTIONS.find((m) => m.id === mirrorId) ?? MIRROR_FINISH_OPTIONS[0]!,
    [mirrorId],
  );
  const bumper = useMemo(
    () => BUMPER_OPTIONS.find((b) => b.id === bumperId) ?? BUMPER_OPTIONS[0]!,
    [bumperId],
  );
  const headlight = useMemo(
    () => HEADLIGHT_OPTIONS.find((h) => h.id === headlightId) ?? HEADLIGHT_OPTIONS[0]!,
    [headlightId],
  );
  const leather = useMemo(
    () => INTERIOR_LEATHER_OPTIONS.find((l) => l.id === leatherId) ?? INTERIOR_LEATHER_OPTIONS[0]!,
    [leatherId],
  );
  const interiorTrim = useMemo(
    () => INTERIOR_TRIM_OPTIONS.find((t) => t.id === interiorTrimId) ?? INTERIOR_TRIM_OPTIONS[0]!,
    [interiorTrimId],
  );

  const config3D: Vehicle3DConfig = useMemo(
    () => ({ paint, wheel, trim, mirror, bumper: bumper.id, headlight, leather, interiorTrim }),
    [paint, wheel, trim, mirror, bumper.id, headlight, leather, interiorTrim],
  );

  const showLive3D = isLive3DVehicle && !webGLFailed;

  // Cohesive pure-black views exclusively for the selected vehicle
  const viewOptions: readonly DarkViewOption[] = useMemo(
    () => [
      {
        id: "profile",
        label: "Side Profile",
        image: vehicle.profileImage,
        alt: vehicle.profileAlt,
        objectPosition: "50% 52%",
        scale: 1,
        darkMode: true,
      },
      {
        id: "front-detail",
        label: "Front Detail",
        image: vehicle.profileImage,
        alt: `${vehicle.year} ${vehicle.maker} ${vehicle.displayModel} front detail study`,
        objectPosition: "22% 56%",
        scale: 1.72,
        darkMode: true,
      },
      {
        id: "wheel-detail",
        label: "Wheel Detail",
        image: vehicle.profileImage,
        alt: `${vehicle.year} ${vehicle.maker} ${vehicle.displayModel} wheel detail study`,
        objectPosition: "50% 66%",
        scale: 1.92,
        darkMode: true,
      },
      {
        id: "rear-detail",
        label: "Rear & Cabin",
        image: vehicle.profileImage,
        alt: `${vehicle.year} ${vehicle.maker} ${vehicle.displayModel} rear and cabin detail study`,
        objectPosition: "78% 50%",
        scale: 1.66,
        darkMode: true,
      },
    ],
    [vehicle.profileImage, vehicle.profileAlt, vehicle.year, vehicle.maker, vehicle.displayModel],
  );

  const activeView = useMemo(
    () => viewOptions.find((v) => v.id === activeViewId) ?? viewOptions[0]!,
    [viewOptions, activeViewId],
  );

  const optionTabs: readonly { readonly id: DetailTab; readonly label: string }[] = useMemo(
    () =>
      showLive3D
        ? [
            { id: "exterior", label: "Exterior" },
            { id: "wheels", label: "Wheels" },
            { id: "details", label: "Details" },
            { id: "interior", label: "Interior" },
            { id: "specifications", label: "Specifications" },
            { id: "heritage", label: "Heritage" },
            { id: "engineering", label: "Engineering" },
          ]
        : [
            { id: "overview", label: "Overview" },
            { id: "specifications", label: "Specifications" },
            { id: "heritage", label: "Heritage" },
            { id: "engineering", label: "Engineering" },
            { id: "gallery", label: "Gallery" },
          ],
    [showLive3D],
  );

  // Lightbox keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      } else if (event.key === "ArrowRight") {
        setLightboxIndex((curr) => (curr === null ? null : (curr + 1) % viewOptions.length));
      } else if (event.key === "ArrowLeft") {
        setLightboxIndex((curr) =>
          curr === null ? null : (curr - 1 + viewOptions.length) % viewOptions.length,
        );
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, viewOptions.length]);

  const handleBackToCollection = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      const ref = document.referrer;
      if (ref && ref.startsWith(window.location.origin) && !ref.includes("/vehicle/")) {
        window.history.back();
        return;
      }
    }
    navigate({ to: "/", hash: "complete-archive" });
  };

  const handleCopySpec = async () => {
    const lines = [
      "VANTAGE CLASSICS — SPECIFICATION BRIEF",
      `Vehicle: ${vehicle.year} ${vehicle.maker} ${vehicle.displayModel}`,
      `Category: ${vehicle.category} · ${vehicle.origin}`,
      `Engine: ${vehicle.specs.engine}`,
      ...(vehicle.specs.power ? [`Output: ${vehicle.specs.power}`] : []),
      ...(vehicle.specs.transmission ? [`Transmission: ${vehicle.specs.transmission}`] : []),
      ...(vehicle.specs.layout ? [`Layout: ${vehicle.specs.layout}`] : []),
      ...(showLive3D
        ? [
            `Exterior Finish: ${paint.name} (${paint.finishType})`,
            `Wheels: ${wheel.name} (${wheel.finishLabel})`,
            `Trim: ${trim.label} · Mirrors: ${mirror.label} · Bumpers: ${bumper.label}`,
            `Headlights: ${headlight.label}`,
            `Interior: ${leather.name} with ${interiorTrim.name}`,
          ]
        : []),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSelectCameraAngle = (angle: CameraAngleId) => {
    setCameraAngle(angle);
    setIsCustomOrbit(false);
    setResetSignal((n) => n + 1);
  };

  const handleResetView = () => {
    if (showLive3D) {
      setCameraAngle("three-quarter");
      setIsCustomOrbit(false);
      setResetSignal((n) => n + 1);
    } else {
      setActiveViewId("profile");
    }
  };

  const specRows: readonly {
    readonly label: string;
    readonly value: string;
    readonly numeric?: boolean;
  }[] = useMemo(
    () => [
      { label: "Manufacturer", value: vehicle.maker },
      { label: "Model", value: vehicle.displayModel },
      { label: "Production Year", value: vehicle.year, numeric: true },
      { label: "Body Style", value: vehicle.category },
      { label: "Origin", value: vehicle.origin },
      { label: "Engine", value: vehicle.specs.engine },
      ...(vehicle.specs.power
        ? [{ label: "Output", value: vehicle.specs.power, numeric: true }]
        : []),
      ...(vehicle.specs.transmission
        ? [{ label: "Transmission", value: vehicle.specs.transmission }]
        : []),
      ...(vehicle.specs.layout
        ? [{ label: "Drivetrain / Layout", value: vehicle.specs.layout }]
        : []),
      ...(vehicle.specs.topSpeed
        ? [{ label: "Top Speed", value: vehicle.specs.topSpeed, numeric: true }]
        : []),
      ...(vehicle.specs.production
        ? [{ label: "Production", value: vehicle.specs.production, numeric: true }]
        : []),
    ],
    [vehicle],
  );

  const metaItems = [
    vehicle.year,
    vehicle.category,
    vehicle.specs.engine,
    vehicle.specs.power,
    vehicle.origin,
  ].filter(Boolean) as string[];

  const heroKey = `${vehicle.id}-${activeView.id}`;
  const activeLightboxItem = lightboxIndex !== null ? viewOptions[lightboxIndex] : undefined;

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#000000] text-[#f5f3ee]">
      {/* MINIMAL PURE-BLACK TOP BAR */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#000000]/95">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-6 md:px-12">
          <button
            type="button"
            onClick={handleBackToCollection}
            className="group inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.26em] text-[#c9cbd1] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c6a77a]"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 text-[#c6a77a] transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Back to Collection</span>
          </button>

          <Link
            to="/"
            className="hidden whitespace-nowrap text-[10.5px] font-medium uppercase tracking-[0.38em] text-[#f5f3ee]/85 transition-colors hover:text-[#c6a77a] sm:inline-block"
          >
            Vantage Classics
          </Link>

          <span className="shrink-0 whitespace-nowrap text-[10px] uppercase tracking-[0.26em] text-[#8b8e96] tabular-nums">
            {showLive3D ? "Interactive 3D" : `${vehicle.year} · ${vehicle.category}`}
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* PURE-BLACK SINGLE-VEHICLE HERO — Echoing the exact elegance of Studio Archive */}
        <section
          aria-label={`${vehicle.year} ${vehicle.maker} ${vehicle.displayModel}`}
          className="flex flex-col pt-10 pb-8 md:pt-12"
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.34em] text-[#8b8e96]">
              {showLive3D ? "Interactive 3D Studio" : "Studio Dossier"}
            </p>
            <h1 className="mt-3 font-sans text-[clamp(2.25rem,4.8vw,4rem)] font-light uppercase leading-[1.05] tracking-[0.02em] text-[#f5f3ee]">
              <span className="text-[#f5f3ee]/85">{vehicle.maker}</span>{" "}
              <span className="font-serif font-normal italic normal-case text-[#c7cbd3]">
                {vehicle.displayModel}
              </span>
            </h1>
            <p className="mt-3 text-[10.5px] uppercase tracking-[0.26em] text-[#8b8e96] tabular-nums">
              {metaItems.map((item, idx) => (
                <span key={item}>
                  {idx > 0 && <span className="mx-2 text-white/25">·</span>}
                  {item}
                </span>
              ))}
            </p>
          </div>

          {/* CENTERED VEHICLE VIEWPORT ON PURE #000000 */}
          <div className="relative mt-6 flex min-h-[290px] w-full items-center justify-center sm:min-h-[390px] lg:min-h-[470px]">
            {showLive3D && vehicle.modelUrl ? (
              <div className="relative h-[340px] w-full sm:h-[430px] lg:h-[480px]">
                {isClient && hasWebGL ? (
                  <Suspense
                    fallback={
                      <div className="flex h-full w-full items-center justify-center bg-[#000000]">
                        <p className="text-[10px] uppercase tracking-[0.32em] text-[#8b8e96]">
                          Initializing 3D Studio
                        </p>
                      </div>
                    }
                  >
                    <InteractiveVehicle3D
                      modelUrl={vehicle.modelUrl}
                      config={config3D}
                      cameraAngle={cameraAngle}
                      resetSignal={resetSignal}
                      onUserInteract={() => setIsCustomOrbit(true)}
                      onLoadError={() => setWebGLFailed(true)}
                    />
                  </Suspense>
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <div
                      className="relative aspect-[1376/768] w-full max-w-[980px]"
                      style={PURE_BLACK_CAR_MASK}
                    >
                      <img
                        src={vehicle.profileImage}
                        alt={vehicle.profileAlt}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="relative mx-auto aspect-[1376/768] w-full max-w-[1040px] select-none bg-transparent">
                {/* Uniform diffused silver studio pool underneath the vehicle */}
                {activeView.scale <= 1.1 && (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute z-0 rounded-full"
                      style={UNIFORM_FLOOR_POOL}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute z-[1] rounded-full"
                      style={UNIFORM_CONTACT_SHADOW}
                    />
                  </>
                )}

                <div
                  className="relative z-10 h-full w-full overflow-hidden bg-transparent"
                  style={activeView.scale <= 1.1 ? PURE_BLACK_CAR_MASK : PURE_BLACK_DETAIL_MASK}
                >
                  {failedImages[heroKey] ? (
                    <div className="flex h-full w-full items-center justify-center">
                      <p className="font-serif text-3xl text-[#f5f3ee]/70">
                        {vehicle.displayModel}
                      </p>
                    </div>
                  ) : (
                    <img
                      key={heroKey}
                      src={activeView.image}
                      alt={activeView.alt}
                      onError={() => markImageFailed(heroKey)}
                      className="h-full w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
                      style={{
                        objectPosition: activeView.objectPosition,
                        transform: `scale(${activeView.scale})`,
                        transformOrigin: activeView.objectPosition,
                      }}
                    />
                  )}
                </div>
              </div>
            )}
          </div>

          {/* CLEAN VIEW / ANGLE BAR BELOW THE VEHICLE */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.1] pt-5">
            <nav
              aria-label={showLive3D ? "Camera angles" : "Vehicle views"}
              className="flex flex-wrap items-center gap-x-6 gap-y-2"
            >
              {showLive3D
                ? CAMERA_ANGLES.map((angle) => {
                    const active = cameraAngle === angle.id && !isCustomOrbit;
                    return (
                      <button
                        key={angle.id}
                        type="button"
                        onClick={() => handleSelectCameraAngle(angle.id)}
                        className={`relative cursor-pointer whitespace-nowrap pb-1.5 text-[10px] uppercase tracking-[0.24em] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c6a77a] ${
                          active ? "text-white" : "text-[#8b8e96] hover:text-[#d1d3d9]"
                        }`}
                      >
                        {angle.label}
                        {active && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0 h-px bg-[#c6a77a]"
                          />
                        )}
                      </button>
                    );
                  })
                : viewOptions.map((view) => {
                    const active = activeView.id === view.id;
                    return (
                      <button
                        key={view.id}
                        type="button"
                        onClick={() => setActiveViewId(view.id)}
                        className={`relative cursor-pointer whitespace-nowrap pb-1.5 text-[10px] uppercase tracking-[0.24em] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c6a77a] ${
                          active ? "text-white" : "text-[#8b8e96] hover:text-[#d1d3d9]"
                        }`}
                      >
                        {view.label}
                        {active && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0 h-px bg-[#c6a77a]"
                          />
                        )}
                      </button>
                    );
                  })}
            </nav>

            <div className="flex items-center gap-5">
              {showLive3D && (
                <span className="hidden items-center gap-1.5 text-[9.5px] uppercase tracking-[0.22em] text-[#8b8e96] sm:inline-flex">
                  <Rotate3d className="h-3.5 w-3.5 text-[#c6a77a]" aria-hidden="true" />
                  {isCustomOrbit ? "Manual Orbit" : "Drag to Orbit"}
                </span>
              )}
              {!showLive3D && (
                <button
                  type="button"
                  onClick={() => {
                    const idx = viewOptions.findIndex((v) => v.id === activeView.id);
                    setLightboxIndex(idx >= 0 ? idx : 0);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-[9.5px] uppercase tracking-[0.22em] text-[#8b8e96] transition-colors hover:text-white"
                >
                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                  <span>Fullscreen</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleResetView}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[9.5px] uppercase tracking-[0.22em] text-[#8b8e96] transition-colors hover:text-white"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Reset View</span>
              </button>
            </div>
          </div>
        </section>

        {/* MULTIPLE OPTIONS PANEL FOR ONLY THE SELECTED VEHICLE */}
        <section aria-label="Vehicle options and dossier" className="pt-8 pb-16">
          <div
            role="tablist"
            aria-label="Vehicle options"
            className="flex items-center gap-6 overflow-x-auto border-b border-white/[0.1] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {optionTabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative shrink-0 cursor-pointer whitespace-nowrap pb-3.5 text-[10.5px] uppercase tracking-[0.26em] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c6a77a] ${
                    active ? "text-[#f5f3ee]" : "text-[#7d8088] hover:text-[#d1d3d9]"
                  }`}
                >
                  {tab.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#c6a77a]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="pt-9">
            {/* OVERVIEW (15 archival studio classics) */}
            {activeTab === "overview" && (
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="font-serif text-[clamp(1.25rem,1.8vw,1.6rem)] font-normal leading-[1.55] text-[#e7e4dc]">
                    {vehicle.description}
                  </p>
                  <div className="mt-8 border-t border-white/[0.08] pt-6">
                    <p className="text-[9.5px] uppercase tracking-[0.28em] text-[#c6a77a]">
                      Key Characteristics
                    </p>
                    <ul className="mt-4 divide-y divide-white/[0.08]">
                      {vehicle.highlights.map((item, idx) => (
                        <li
                          key={item}
                          className="flex items-baseline gap-4 py-3.5 text-[13.5px] text-[#c9cbd1]"
                        >
                          <span className="shrink-0 text-[10px] tabular-nums tracking-[0.2em] text-[#c6a77a]">
                            {padTwo(idx + 1)}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <dl className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                    {specRows.slice(0, 6).map((row) => (
                      <div
                        key={row.label}
                        className="flex items-baseline justify-between gap-4 py-4"
                      >
                        <dt className="text-[9.5px] uppercase tracking-[0.24em] text-[#8b8e96]">
                          {row.label}
                        </dt>
                        <dd
                          className={`text-right text-[13.5px] text-[#f5f3ee] ${
                            row.numeric ? "tabular-nums" : ""
                          }`}
                        >
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            )}

            {/* EXTERIOR (Live 3D Mustang) */}
            {activeTab === "exterior" && showLive3D && (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)] lg:items-center">
                <div className="grid grid-cols-4 gap-4 sm:grid-cols-8">
                  {EXTERIOR_FINISHES.map((option) => {
                    const selected = option.id === paint.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-label={`${option.name} — ${option.finishType}`}
                        aria-pressed={selected}
                        onClick={() => setPaintId(option.id)}
                        className="group flex cursor-pointer flex-col items-center gap-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c6a77a]"
                      >
                        <span
                          className={`flex h-12 w-12 items-center justify-center rounded-full border p-[3px] transition-colors ${
                            selected
                              ? "border-[#c6a77a]"
                              : "border-white/15 group-hover:border-white/45"
                          }`}
                        >
                          <span
                            className="h-full w-full rounded-full"
                            style={{
                              background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.38) 0%, transparent 46%), ${option.hex}`,
                            }}
                          />
                        </span>
                        <span
                          className={`text-center text-[9.5px] leading-tight ${
                            selected ? "text-white" : "text-[#8b8e96]"
                          }`}
                        >
                          {option.name.replace("British Racing ", "BRG ")}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div className="border-t border-white/[0.08] pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  <p className="text-[9.5px] uppercase tracking-[0.26em] text-[#c6a77a]">
                    {paint.finishType}
                  </p>
                  <p className="mt-1 font-serif text-2xl text-[#f5f3ee]">{paint.name}</p>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#9a9ca4]">
                    {paint.note}
                  </p>
                </div>
              </div>
            )}

            {/* WHEELS (Live 3D Mustang) */}
            {activeTab === "wheels" && showLive3D && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {WHEEL_OPTIONS.map((option) => {
                  const selected = option.id === wheel.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setWheelId(option.id)}
                      className={`flex cursor-pointer flex-col items-center border p-5 text-center transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c6a77a] ${
                        selected
                          ? "border-[#c6a77a]/75 bg-white/[0.04]"
                          : "border-white/[0.09] hover:border-white/25"
                      }`}
                    >
                      <VehicleWheelPreview design={option.design} active={selected} size={56} />
                      <p className="mt-3 text-[12.5px] font-medium text-[#f5f3ee]">{option.name}</p>
                      <p className="mt-1 text-[9.5px] uppercase tracking-[0.2em] text-[#8b8e96]">
                        {option.finishLabel}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}

            {/* DETAILS (Live 3D Mustang) */}
            {activeTab === "details" && showLive3D && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
                <div>
                  <p className="text-[9.5px] uppercase tracking-[0.24em] text-[#8b8e96]">
                    Window &amp; Grille Trim
                  </p>
                  <div className="mt-3 space-y-2">
                    {TRIM_FINISH_OPTIONS.map((opt) => {
                      const active = opt.id === trim.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setTrimId(opt.id)}
                          className={`flex w-full cursor-pointer items-center gap-3 border px-3 py-2.5 text-left transition-colors ${
                            active
                              ? "border-[#c6a77a]/70 bg-white/[0.04]"
                              : "border-white/[0.1] hover:border-white/25"
                          }`}
                        >
                          <span
                            className="h-4 w-4 shrink-0 rounded-full border border-white/20"
                            style={{ background: opt.swatch }}
                            aria-hidden="true"
                          />
                          <span className="text-[12px] text-[#f5f3ee]">{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-[9.5px] uppercase tracking-[0.24em] text-[#8b8e96]">
                    Classic Bumpers
                  </p>
                  <div className="mt-3 space-y-2">
                    {BUMPER_OPTIONS.map((opt) => {
                      const active = opt.id === bumper.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setBumperId(opt.id)}
                          className={`w-full cursor-pointer border px-3 py-2.5 text-left text-[12px] transition-colors ${
                            active
                              ? "border-[#c6a77a]/70 bg-white/[0.04] text-[#f5f3ee]"
                              : "border-white/[0.1] text-[#b4b7bf] hover:border-white/25 hover:text-[#f5f3ee]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-[9.5px] uppercase tracking-[0.24em] text-[#8b8e96]">
                    Mirror Finishes
                  </p>
                  <div className="mt-3 space-y-2">
                    {MIRROR_FINISH_OPTIONS.map((opt) => {
                      const active = opt.id === mirror.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setMirrorId(opt.id)}
                          className={`flex w-full cursor-pointer items-center gap-3 border px-3 py-2.5 text-left transition-colors ${
                            active
                              ? "border-[#c6a77a]/70 bg-white/[0.04]"
                              : "border-white/[0.1] hover:border-white/25"
                          }`}
                        >
                          <span
                            className="h-4 w-4 shrink-0 rounded-full border border-white/20"
                            style={{ background: opt.swatch }}
                            aria-hidden="true"
                          />
                          <span className="text-[12px] text-[#f5f3ee]">{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-[9.5px] uppercase tracking-[0.24em] text-[#8b8e96]">
                    Headlight Styling
                  </p>
                  <div className="mt-3 space-y-2">
                    {HEADLIGHT_OPTIONS.map((opt) => {
                      const active = opt.id === headlight.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setHeadlightId(opt.id)}
                          className={`w-full cursor-pointer border px-3 py-2.5 text-left text-[12px] transition-colors ${
                            active
                              ? "border-[#c6a77a]/70 bg-white/[0.04] text-[#f5f3ee]"
                              : "border-white/[0.1] text-[#b4b7bf] hover:border-white/25 hover:text-[#f5f3ee]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* INTERIOR (Live 3D Mustang) */}
            {activeTab === "interior" && showLive3D && (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(260px,1fr)_minmax(0,2fr)] lg:items-center">
                <div>
                  <InteriorSwatchPreview
                    leatherHex={leather.hex}
                    accentHex={leather.accentHex}
                    stitchHex={leather.stitchHex}
                    trimHex={interiorTrim.hex}
                    grainHex={interiorTrim.grainHex}
                    leatherName={leather.name}
                    trimName={interiorTrim.name}
                  />
                  <button
                    type="button"
                    onClick={() => handleSelectCameraAngle("interior")}
                    className="mt-3 cursor-pointer text-[10px] uppercase tracking-[0.24em] text-[#c6a77a] transition-colors hover:text-[#e7d4b3]"
                  >
                    Inspect Cabin View
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <p className="text-[9.5px] uppercase tracking-[0.24em] text-[#8b8e96]">
                      Leather Upholstery
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-2.5">
                      {INTERIOR_LEATHER_OPTIONS.map((opt) => {
                        const active = opt.id === leather.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setLeatherId(opt.id)}
                            className={`flex cursor-pointer items-center gap-2.5 border px-3 py-2.5 text-left transition-colors ${
                              active
                                ? "border-[#c6a77a]/75 bg-white/[0.04]"
                                : "border-white/[0.1] hover:border-white/25"
                            }`}
                          >
                            <span
                              className="h-5 w-5 shrink-0 rounded-full border border-white/20"
                              style={{ backgroundColor: opt.hex }}
                              aria-hidden="true"
                            />
                            <span className="truncate text-[11.5px] text-[#f5f3ee]">
                              {opt.name}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="text-[9.5px] uppercase tracking-[0.24em] text-[#8b8e96]">
                      Wood &amp; Fascia Trim
                    </p>
                    <div className="mt-3 space-y-2">
                      {INTERIOR_TRIM_OPTIONS.map((opt) => {
                        const active = opt.id === interiorTrim.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setInteriorTrimId(opt.id)}
                            className={`flex w-full cursor-pointer items-center gap-3 border px-3 py-2.5 text-left transition-colors ${
                              active
                                ? "border-[#c6a77a]/75 bg-white/[0.04]"
                                : "border-white/[0.1] hover:border-white/25"
                            }`}
                          >
                            <span
                              className="h-4 w-7 shrink-0 border border-white/20"
                              style={{
                                background: `repeating-linear-gradient(95deg, ${opt.hex} 0px, ${opt.grainHex} 5px, ${opt.hex} 11px)`,
                              }}
                              aria-hidden="true"
                            />
                            <span className="text-[12px] text-[#f5f3ee]">{opt.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SPECIFICATIONS */}
            {activeTab === "specifications" && (
              <dl className="grid grid-cols-1 gap-x-12 border-t border-white/[0.08] sm:grid-cols-2 lg:grid-cols-3">
                {specRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col gap-1.5 border-b border-white/[0.08] py-5"
                  >
                    <dt className="text-[9.5px] uppercase tracking-[0.26em] text-[#8b8e96]">
                      {row.label}
                    </dt>
                    <dd
                      className={`font-serif text-[1.2rem] font-normal text-[#f5f3ee] ${
                        row.numeric ? "tabular-nums" : ""
                      }`}
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            {/* HERITAGE */}
            {activeTab === "heritage" && (
              <div className="max-w-3xl space-y-6">
                <p className="font-serif text-[clamp(1.2rem,1.8vw,1.5rem)] font-normal leading-[1.6] text-[#e7e4dc]">
                  {vehicle.history}
                </p>
                <div className="border-t border-white/[0.08] pt-5">
                  <p className="text-[9.5px] uppercase tracking-[0.28em] text-[#c6a77a]">
                    Archive Provenance
                  </p>
                  <p className="mt-2 text-[13.5px] leading-[1.78] text-[#9a9ca4]">
                    {vehicle.provenance}
                  </p>
                </div>
              </div>
            )}

            {/* ENGINEERING */}
            {activeTab === "engineering" && (
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="space-y-7 lg:col-span-7">
                  <div>
                    <p className="text-[9.5px] uppercase tracking-[0.28em] text-[#c6a77a]">
                      Architecture
                    </p>
                    <p className="mt-2.5 text-[14px] leading-[1.8] text-[#c9cbd1]">
                      {vehicle.engineering}
                    </p>
                  </div>
                  <div className="border-t border-white/[0.08] pt-6">
                    <p className="text-[9.5px] uppercase tracking-[0.28em] text-[#c6a77a]">
                      Character &amp; Performance
                    </p>
                    <p className="mt-2.5 text-[14px] leading-[1.8] text-[#c9cbd1]">
                      {vehicle.performance}
                    </p>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-[9.5px] uppercase tracking-[0.28em] text-[#8b8e96]">
                    Defining Details
                  </p>
                  <ul className="mt-4 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                    {vehicle.highlights.map((detail, idx) => (
                      <li
                        key={detail}
                        className="flex items-baseline gap-4 py-3.5 text-[13px] text-[#e2e0d9]"
                      >
                        <span className="shrink-0 text-[10px] tabular-nums tracking-[0.2em] text-[#c6a77a]">
                          {padTwo(idx + 1)}
                        </span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* GALLERY (15 archival classics — strictly dark cohesive views of the selected car) */}
            {activeTab === "gallery" && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {viewOptions.map((view, idx) => {
                  const key = `gal-${vehicle.id}-${view.id}`;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      onClick={() => {
                        setActiveViewId(view.id);
                        setLightboxIndex(idx);
                      }}
                      className="group flex cursor-pointer flex-col overflow-hidden border border-white/[0.1] bg-[#040406] text-left transition-colors hover:border-[#c6a77a]/60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c6a77a]"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        {failedImages[key] ? (
                          <div className="flex h-full w-full items-center justify-center">
                            <span className="font-serif text-lg text-[#f5f3ee]/60">
                              {view.label}
                            </span>
                          </div>
                        ) : (
                          <div
                            className="h-full w-full"
                            style={view.scale <= 1.1 ? PURE_BLACK_CAR_MASK : PURE_BLACK_DETAIL_MASK}
                          >
                            <img
                              src={view.image}
                              alt={view.alt}
                              onError={() => markImageFailed(key)}
                              className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                              style={{
                                objectPosition: view.objectPosition,
                                transform: `scale(${view.scale})`,
                                transformOrigin: view.objectPosition,
                              }}
                            />
                          </div>
                        )}
                      </div>
                      <div className="flex items-center justify-between border-t border-white/[0.08] px-4 py-3 text-[10px] uppercase tracking-[0.24em] text-[#c9cbd1]">
                        <span>{view.label}</span>
                        <span className="tabular-nums text-[#8b8e96]">{padTwo(idx + 1)}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* CLEAN SINGLE-VEHICLE FOOTER BAR */}
      <footer className="border-t border-white/[0.08] bg-[#000000]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-6 md:px-12">
          <button
            type="button"
            onClick={handleBackToCollection}
            className="group inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#c9cbd1] transition-colors hover:text-[#c6a77a]"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Back to Collection</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleCopySpec}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 border border-white/[0.14] px-4 text-[9.5px] uppercase tracking-[0.22em] text-[#c9cbd1] transition-colors hover:border-[#c6a77a]/70 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-[#c6a77a]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  <span>Copy Spec</span>
                </>
              )}
            </button>
            <Link
              to="/"
              hash="contact"
              className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#c6a77a]/65 bg-[#c6a77a]/10 px-4 text-[9.5px] uppercase tracking-[0.22em] text-[#f5f3ee] transition-colors hover:bg-[#c6a77a]/20"
            >
              <span>Enquire</span>
              <ArrowUpRight className="h-3 w-3 text-[#c6a77a]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </footer>

      {/* FULLSCREEN DARK LIGHTBOX */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${vehicle.displayModel} detail viewer`}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#000000]/96 p-5 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#c6a77a]">
                {vehicle.maker} · {vehicle.year}
              </p>
              <p className="mt-0.5 font-serif text-xl text-[#f5f3ee]">
                {vehicle.displayModel} — {activeLightboxItem.label}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close viewer"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-white/20 text-[#f5f3ee] transition-colors hover:border-[#c6a77a] hover:text-[#c6a77a]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div
            className="relative mx-auto my-4 flex w-full max-w-[1280px] flex-1 items-center justify-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="relative aspect-[16/10] max-h-[76vh] w-full max-w-[1120px] overflow-hidden"
              style={activeLightboxItem.scale <= 1.1 ? PURE_BLACK_CAR_MASK : PURE_BLACK_DETAIL_MASK}
            >
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.alt}
                className="h-full w-full object-contain"
                style={{
                  objectPosition: activeLightboxItem.objectPosition,
                  transform: `scale(${activeLightboxItem.scale})`,
                  transformOrigin: activeLightboxItem.objectPosition,
                }}
              />
            </div>

            <button
              type="button"
              aria-label="Previous view"
              onClick={() =>
                setLightboxIndex((lightboxIndex - 1 + viewOptions.length) % viewOptions.length)
              }
              className="absolute left-0 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-white/20 bg-[#000000]/80 text-[#f5f3ee] transition-colors hover:border-[#c6a77a] hover:text-[#c6a77a]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next view"
              onClick={() => setLightboxIndex((lightboxIndex + 1) % viewOptions.length)}
              className="absolute right-0 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-white/20 bg-[#000000]/80 text-[#f5f3ee] transition-colors hover:border-[#c6a77a] hover:text-[#c6a77a]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div
            className="mx-auto flex w-full max-w-[1400px] items-center justify-between text-[10px] uppercase tracking-[0.26em] text-[#8b8e96]"
            onClick={(e) => e.stopPropagation()}
          >
            <span>Press ESC to close · Arrow keys to navigate</span>
            <span className="tabular-nums text-[#c6a77a]">
              {padTwo(lightboxIndex + 1)} / {padTwo(viewOptions.length)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
