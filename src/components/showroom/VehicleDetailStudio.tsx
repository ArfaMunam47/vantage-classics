import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  RotateCcw,
  Rotate3d,
} from "lucide-react";
import { lazy, Suspense, useEffect, useMemo, useState } from "react";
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
  getAdjacentVehicles,
  type VehicleRecord,
} from "@/lib/vehicleCatalog";
import type { CameraAngleId, Vehicle3DConfig } from "./InteractiveVehicle3D";
import { InteriorSwatchPreview, VehicleWheelPreview } from "./VehicleWheelPreview";

const InteractiveVehicle3D = lazy(() => import("./InteractiveVehicle3D"));

type StudioTab = "exterior" | "wheels" | "details" | "interior" | "dossier";
type DossierKey = "history" | "engineering" | "performance" | "provenance" | "highlights";

const STUDIO_TABS: readonly { readonly id: StudioTab; readonly label: string }[] = [
  { id: "exterior", label: "Exterior" },
  { id: "wheels", label: "Wheels" },
  { id: "details", label: "Details" },
  { id: "interior", label: "Interior" },
  { id: "dossier", label: "Dossier" },
];

const CAMERA_ANGLES: readonly { readonly id: CameraAngleId; readonly label: string }[] = [
  { id: "three-quarter", label: "Three-Quarter" },
  { id: "front", label: "Front" },
  { id: "side", label: "Side" },
  { id: "rear", label: "Rear" },
  { id: "interior", label: "Interior" },
];

const IVORY_SEAMLESS_MASK = {
  WebkitMaskImage:
    "radial-gradient(ellipse 96% 94% at 50% 52%, #000 72%, rgba(0,0,0,0.55) 89%, transparent 100%)",
  maskImage:
    "radial-gradient(ellipse 96% 94% at 50% 52%, #000 72%, rgba(0,0,0,0.55) 89%, transparent 100%)",
} as const;

const IVORY_CROP_TOP_MASK = {
  WebkitMaskImage:
    "linear-gradient(to bottom, transparent 0%, transparent 9%, #000 18%, #000 90%, transparent 100%)",
  maskImage:
    "linear-gradient(to bottom, transparent 0%, transparent 9%, #000 18%, #000 90%, transparent 100%)",
} as const;

const OBSIDIAN_BLEND_MASK = {
  mixBlendMode: "lighten" as const,
  WebkitMaskImage:
    "linear-gradient(to bottom, transparent 0%, #000 8%, #000 74%, rgba(0,0,0,0.4) 80%, transparent 86%)",
  maskImage:
    "linear-gradient(to bottom, transparent 0%, #000 8%, #000 74%, rgba(0,0,0,0.4) 80%, transparent 86%)",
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

export function VehicleDetailStudio({ vehicle }: { vehicle: VehicleRecord }) {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<StudioTab>("exterior");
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

  const [activeStudyId, setActiveStudyId] = useState(vehicle.studies[0]?.id ?? "profile");
  const [openDossier, setOpenDossier] = useState<DossierKey | null>("history");
  const [copied, setCopied] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    setIsClient(true);
    setHasWebGL(supportsWebGL());
  }, []);

  // Reset per-vehicle state when switching between collection cars
  useEffect(() => {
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
    setActiveStudyId(vehicle.studies[0]?.id ?? "profile");
    setOpenDossier("history");
    setActiveTab("exterior");
  }, [vehicle.id, vehicle.defaultPaintId, vehicle.defaultWheelId, vehicle.studies]);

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

  const activeStudy = useMemo(
    () => vehicle.studies.find((s) => s.id === activeStudyId) ?? vehicle.studies[0],
    [vehicle.studies, activeStudyId],
  );

  const isLightStage =
    vehicle.stageMode === "3d" ||
    (vehicle.stageMode === "ivory-studio" && (activeStudy?.isIvory ?? true));
  const stageBg =
    vehicle.stageMode === "3d"
      ? "#f5f2eb"
      : isLightStage
        ? (vehicle.ivoryBgHex ?? "#f7f3ea")
        : "#020203";

  const { prev, next, index, total } = useMemo(() => getAdjacentVehicles(vehicle.id), [vehicle.id]);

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
      `VANTAGE CLASSICS — SPECIFICATION BRIEF`,
      `Vehicle: ${vehicle.year} ${vehicle.maker} ${vehicle.displayModel}`,
      `Category: ${vehicle.category} · ${vehicle.origin}`,
      `Exterior Finish: ${paint.name} (${paint.finishType})`,
      `Wheels: ${wheel.name} (${wheel.finishLabel})`,
      `Trim: ${trim.label} · Mirrors: ${mirror.label} · Bumpers: ${bumper.label}`,
      `Headlights: ${headlight.label}`,
      `Interior: ${leather.name} with ${interiorTrim.name}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleSelectCameraAngle = (angle: CameraAngleId) => {
    setCameraAngle(angle);
    setIsCustomOrbit(false);
    setResetSignal((n) => n + 1);
  };

  const handleResetView = () => {
    if (vehicle.stageMode === "3d") {
      setCameraAngle("three-quarter");
      setIsCustomOrbit(false);
      setResetSignal((n) => n + 1);
    } else if (vehicle.studies[0]) {
      setActiveStudyId(vehicle.studies[0].id);
    }
  };

  const metadataLine = [vehicle.year, vehicle.category, vehicle.specs.engine]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="min-h-screen w-full bg-[#0a0b0e] text-[#f5f3ee] lg:grid lg:h-screen lg:grid-cols-[minmax(0,1fr)_430px] lg:overflow-hidden xl:grid-cols-[minmax(0,1fr)_470px]">
      {/* LEFT SIDE — LUXURY VEHICLE SHOWROOM */}
      <section
        aria-label={`${vehicle.year} ${vehicle.maker} ${vehicle.name} showroom`}
        className="relative flex min-h-[58vh] flex-col justify-between overflow-hidden transition-colors duration-300 lg:h-full lg:min-h-0"
        style={{ backgroundColor: stageBg }}
      >
        {/* Subtle studio atmosphere gradient (bright cyclorama vs deep obsidian) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: isLightStage
              ? "radial-gradient(ellipse 75% 58% at 50% 42%, rgba(255,255,255,0.52) 0%, rgba(245,242,235,0) 68%), linear-gradient(180deg, rgba(255,255,255,0.22) 0%, transparent 45%, rgba(214,207,194,0.24) 100%)"
              : "radial-gradient(ellipse 72% 48% at 50% 58%, rgba(200,208,220,0.09) 0%, rgba(0,0,0,0) 70%)",
          }}
        />

        {/* Minimal Showroom Top Bar (does NOT replace main site navigation) */}
        <header className="relative z-20 flex items-center justify-between gap-4 px-5 py-5 sm:px-8 sm:py-6">
          <button
            type="button"
            onClick={handleBackToCollection}
            className={`group inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.26em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 ${
              isLightStage
                ? "text-[#1f1e1c]/80 hover:text-[#111110] focus-visible:ring-[#1f1e1c]"
                : "text-[#f5f3ee]/80 hover:text-white focus-visible:ring-[#c6a77a]"
            }`}
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Back to Collection</span>
          </button>

          <Link
            to="/"
            className={`hidden whitespace-nowrap font-sans text-[10px] font-medium uppercase tracking-[0.34em] transition-opacity hover:opacity-100 sm:inline-block ${
              isLightStage ? "text-[#1f1e1c]/65 opacity-85" : "text-[#f5f3ee]/65 opacity-85"
            }`}
          >
            Vantage Classics
          </Link>

          <span
            className={`shrink-0 whitespace-nowrap text-[9.5px] uppercase tracking-[0.24em] ${
              isLightStage ? "text-[#57534e]" : "text-[#a1a1aa]"
            }`}
          >
            {vehicle.stageMode === "3d" ? "360° 3D Studio" : "Studio Archive"}
          </span>
        </header>

        {/* Subtle editorial maker/model caption inside ivory studio top area for spacious luxury framing */}
        {vehicle.stageMode !== "3d" && (
          <div className="pointer-events-none relative z-10 hidden px-8 pt-1 text-center lg:block">
            <p
              className={`text-[9.5px] uppercase tracking-[0.36em] ${
                isLightStage ? "text-[#6b655c]" : "text-[#a8a29e]"
              }`}
            >
              {vehicle.maker} <span className="mx-2 opacity-40">·</span> {vehicle.year}
            </p>
            <p
              className={`mt-1 font-serif text-[clamp(1.65rem,2.4vw,2.35rem)] font-normal leading-none tracking-[0.02em] ${
                isLightStage ? "text-[#1e1d1a]/88" : "text-[#f5f3ee]/90"
              }`}
            >
              {vehicle.displayModel}
            </p>
          </div>
        )}

        {/* HERO VEHICLE VIEWPORT */}
        <div className="relative z-10 flex flex-1 items-center justify-center px-3 py-4 sm:px-6 lg:px-10">
          {vehicle.stageMode === "3d" && vehicle.modelUrl ? (
            <div className="absolute inset-0">
              {isClient && hasWebGL ? (
                <Suspense
                  fallback={
                    <div className="flex h-full w-full items-center justify-center bg-[#f5f2eb]">
                      <p className="text-[10px] uppercase tracking-[0.3em] text-[#57534e]">
                        Initializing 3D Showroom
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
                  />
                </Suspense>
              ) : (
                <div className="flex h-full w-full items-center justify-center p-8">
                  <img
                    src={vehicle.heroImage}
                    alt={vehicle.heroAlt}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              )}
            </div>
          ) : activeStudy ? (
            <div className="relative flex h-full w-full max-w-[1080px] items-center justify-center">
              {/* Soft elliptical studio floor grounding on obsidian stage */}
              {!isLightStage && (
                <>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-[6%] bottom-[13%] h-[22%]"
                    style={{
                      background:
                        "radial-gradient(ellipse 50% 52% at 50% 50%, rgba(204,214,228,0.16) 0%, rgba(128,138,154,0.06) 46%, transparent 100%)",
                      filter: "blur(8px)",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-[14%] bottom-[21%] h-[5%]"
                    style={{
                      background:
                        "radial-gradient(ellipse 48% 50% at 50% 50%, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.4) 55%, transparent 100%)",
                      filter: "blur(3px)",
                    }}
                  />
                </>
              )}

              <div
                className="relative aspect-[16/9] w-full max-h-[62vh] overflow-hidden"
                style={
                  activeStudy.isIvory
                    ? activeStudy.cropTopSoftbox
                      ? IVORY_CROP_TOP_MASK
                      : IVORY_SEAMLESS_MASK
                    : OBSIDIAN_BLEND_MASK
                }
              >
                <img
                  key={`${vehicle.id}-${activeStudy.id}`}
                  src={activeStudy.image}
                  alt={activeStudy.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
                  style={{
                    objectPosition: activeStudy.objectPosition ?? "50% 55%",
                    transform: `scale(${activeStudy.scale ?? 1})`,
                    transformOrigin: activeStudy.objectPosition ?? "50% 55%",
                  }}
                />
              </div>
            </div>
          ) : null}
        </div>

        {/* MINIMAL BOTTOM VIEWING BAR */}
        <div
          className={`relative z-20 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t px-5 py-4 sm:px-8 ${
            isLightStage
              ? "border-[#1f1e1c]/10 text-[#1f1e1c]"
              : "border-white/[0.08] text-[#f5f3ee]"
          }`}
        >
          {/* Mode / Explore Indicator */}
          <div className="flex items-center gap-2 text-[9.5px] uppercase tracking-[0.26em]">
            {vehicle.stageMode === "3d" ? (
              <>
                <Rotate3d className="h-3.5 w-3.5 text-[#7a6342]" aria-hidden="true" />
                <span className="text-[#44403c]">
                  {isCustomOrbit ? "Manual Orbit" : "360° Explore"}
                </span>
              </>
            ) : (
              <span className={isLightStage ? "text-[#6b655c]" : "text-[#a1a1aa]"}>
                Viewing Study
              </span>
            )}
          </div>

          {/* Angle / Study Selectors */}
          <nav
            aria-label={
              vehicle.stageMode === "3d" ? "Camera viewing angles" : "Vehicle study views"
            }
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {vehicle.stageMode === "3d"
              ? CAMERA_ANGLES.map((angle) => {
                  const active = cameraAngle === angle.id && !isCustomOrbit;
                  return (
                    <button
                      key={angle.id}
                      type="button"
                      onClick={() => handleSelectCameraAngle(angle.id)}
                      className={`relative min-h-[34px] cursor-pointer whitespace-nowrap py-1 text-[10px] uppercase tracking-[0.22em] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f1e1c] ${
                        active
                          ? "font-medium text-[#111110]"
                          : "text-[#6b655c] hover:text-[#1f1e1c]"
                      }`}
                    >
                      {angle.label}
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#9c7f52]"
                        />
                      )}
                    </button>
                  );
                })
              : vehicle.studies.map((study) => {
                  const active = activeStudy?.id === study.id;
                  return (
                    <button
                      key={study.id}
                      type="button"
                      onClick={() => setActiveStudyId(study.id)}
                      className={`relative min-h-[34px] cursor-pointer whitespace-nowrap py-1 text-[10px] uppercase tracking-[0.22em] transition-colors focus-visible:outline-none focus-visible:ring-1 ${
                        isLightStage
                          ? active
                            ? "font-medium text-[#111110] focus-visible:ring-[#1f1e1c]"
                            : "text-[#6b655c] hover:text-[#1f1e1c] focus-visible:ring-[#1f1e1c]"
                          : active
                            ? "font-medium text-white focus-visible:ring-[#c6a77a]"
                            : "text-[#a1a1aa] hover:text-white focus-visible:ring-[#c6a77a]"
                      }`}
                    >
                      {study.label}
                      {active && (
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] ${
                            isLightStage ? "bg-[#9c7f52]" : "bg-[#c6a77a]"
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
          </nav>

          {/* Reset View Control */}
          <button
            type="button"
            onClick={handleResetView}
            className={`inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap text-[9.5px] uppercase tracking-[0.24em] transition-colors focus-visible:outline-none focus-visible:ring-1 ${
              isLightStage
                ? "text-[#57534e] hover:text-[#111110] focus-visible:ring-[#1f1e1c]"
                : "text-[#a1a1aa] hover:text-white focus-visible:ring-[#c6a77a]"
            }`}
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset View</span>
          </button>
        </div>
      </section>

      {/* RIGHT SIDE — DARK CONFIGURATION CONSOLE */}
      <aside
        aria-label="Vehicle configuration console"
        className="flex flex-col border-t border-white/[0.08] bg-[#0a0b0e] text-[#f5f3ee] lg:h-full lg:border-l lg:border-t-0"
      >
        <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-8 sm:py-8">
          {/* 3. VEHICLE INTRODUCTION */}
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#c6a77a]">
              {vehicle.maker}
            </p>
            <h1 className="mt-1.5 font-serif text-[clamp(2.1rem,3.3vw,3rem)] font-normal leading-[1.03] tracking-[0.01em] text-[#f5f3ee] [text-wrap:balance]">
              {vehicle.displayModel}
            </h1>
            <p className="mt-2.5 text-[10px] uppercase tracking-[0.22em] text-[#9a9ca4] tabular-nums">
              {metadataLine}
            </p>
            <p className="mt-4 text-[13px] leading-[1.7] text-[#c9cbd1]">{vehicle.description}</p>

            {/* Honest capability note */}
            {vehicle.stageMode === "3d" ? (
              <p className="mt-4 border-t border-white/[0.08] pt-3.5 text-[10.5px] leading-relaxed text-[#c6a77a]">
                Interactive 3D chassis active — paint, wheels, trim, bumpers, headlights, and
                interior update the live 3D model.
              </p>
            ) : (
              <div className="mt-4 border-t border-white/[0.08] pt-3.5 text-[10.5px] leading-relaxed text-[#9a9ca4]">
                <p>
                  Bespoke specification preview. Full 3D model pending for this chassis—archival
                  studio photography remains true to its original finish.
                </p>
                <Link
                  to="/vehicle/$vehicleId"
                  params={{ vehicleId: "col-mustang-fastback" }}
                  className="mt-1.5 inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-[#c6a77a] transition-colors hover:text-[#e5cfa6]"
                >
                  <span>Open live 3D Mustang Fastback</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>

          {/* Studio Console Tabs */}
          <div
            role="tablist"
            aria-label="Configuration categories"
            className="mt-7 flex items-center gap-4 overflow-x-auto border-b border-white/[0.1] pb-px [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {STUDIO_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative shrink-0 cursor-pointer whitespace-nowrap pb-3 text-[10px] uppercase tracking-[0.22em] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c6a77a] ${
                    active ? "text-[#f5f3ee]" : "text-[#8b8e96] hover:text-[#d1d3d9]"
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

          {/* Tab Panels */}
          <div className="mt-6">
            {/* 4. EXTERIOR FINISH */}
            {activeTab === "exterior" && (
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="text-[10.5px] font-medium uppercase tracking-[0.28em] text-[#f5f3ee]">
                    Exterior Finish
                  </h2>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#c6a77a]">
                    {paint.finishType}
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-4 gap-4">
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
                          className={`flex h-12 w-12 items-center justify-center rounded-full border p-[3px] transition-colors duration-200 ${
                            selected
                              ? "border-[#c6a77a]"
                              : "border-white/14 group-hover:border-white/40"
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
                          className={`text-center text-[9.5px] leading-tight tracking-[0.06em] transition-colors ${
                            selected
                              ? "text-[#f5f3ee]"
                              : "text-[#8b8e96] group-hover:text-[#c9cbd1]"
                          }`}
                        >
                          {option.name.replace("British Racing ", "BRG ")}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 border-t border-white/[0.08] pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-serif text-xl text-[#f5f3ee]">{paint.name}</p>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#9a9ca4]">
                      Selected
                    </span>
                  </div>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-[#9a9ca4]">{paint.note}</p>
                </div>
              </div>
            )}

            {/* 5. WHEEL CONFIGURATION */}
            {activeTab === "wheels" && (
              <div>
                <h2 className="text-[10.5px] font-medium uppercase tracking-[0.28em] text-[#f5f3ee]">
                  Wheel Configuration
                </h2>
                <div className="mt-4 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                  {WHEEL_OPTIONS.map((option) => {
                    const selected = option.id === wheel.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setWheelId(option.id)}
                        className={`flex w-full cursor-pointer items-center gap-4 py-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c6a77a] ${
                          selected
                            ? "bg-white/[0.03] px-2 -mx-2 rounded-md"
                            : "hover:bg-white/[0.02]"
                        }`}
                      >
                        <VehicleWheelPreview design={option.design} active={selected} size={46} />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <span
                              className={`truncate text-[13px] font-medium ${
                                selected ? "text-[#f5f3ee]" : "text-[#d1d3d9]"
                              }`}
                            >
                              {option.name}
                            </span>
                            {selected && (
                              <span className="shrink-0 text-[9.5px] uppercase tracking-[0.2em] text-[#c6a77a]">
                                Active
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-[#8b8e96]">
                            {option.finishLabel}
                          </p>
                          <p className="mt-1 text-[11.5px] leading-snug text-[#9a9ca4]">
                            {option.note}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 6. EXTERIOR DETAILS */}
            {activeTab === "details" && (
              <div className="space-y-6">
                <h2 className="text-[10.5px] font-medium uppercase tracking-[0.28em] text-[#f5f3ee]">
                  Exterior Details
                </h2>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#9a9ca4]">
                    Window &amp; Grille Trim
                  </p>
                  <div className="mt-2.5 grid grid-cols-1 gap-2">
                    {TRIM_FINISH_OPTIONS.map((opt) => {
                      const active = opt.id === trim.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setTrimId(opt.id)}
                          className={`flex cursor-pointer items-center gap-3 rounded-md border px-3.5 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c6a77a] ${
                            active
                              ? "border-[#c6a77a]/70 bg-white/[0.04]"
                              : "border-white/[0.1] hover:border-white/25"
                          }`}
                        >
                          <span
                            className="h-5 w-5 shrink-0 rounded-full border border-white/20"
                            style={{ background: opt.swatch }}
                            aria-hidden="true"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-[12.5px] text-[#f5f3ee]">{opt.label}</p>
                            <p className="truncate text-[11px] text-[#8b8e96]">{opt.note}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#9a9ca4]">
                    Classic Bumpers
                  </p>
                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    {BUMPER_OPTIONS.map((opt) => {
                      const active = opt.id === bumper.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setBumperId(opt.id)}
                          className={`min-h-[42px] cursor-pointer rounded-md border px-2 py-2 text-center text-[10.5px] leading-tight transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c6a77a] ${
                            active
                              ? "border-[#c6a77a]/75 bg-white/[0.05] text-[#f5f3ee]"
                              : "border-white/[0.1] text-[#a1a1aa] hover:border-white/25 hover:text-[#f5f3ee]"
                          }`}
                        >
                          {opt.label.replace("Classic ", "")}
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-2 text-[11px] text-[#8b8e96]">{bumper.note}</p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#9a9ca4]">
                    Mirror Finishes
                  </p>
                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    {MIRROR_FINISH_OPTIONS.map((opt) => {
                      const active = opt.id === mirror.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setMirrorId(opt.id)}
                          className={`min-h-[42px] cursor-pointer rounded-md border px-2 py-2 text-center text-[10.5px] leading-tight transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c6a77a] ${
                            active
                              ? "border-[#c6a77a]/75 bg-white/[0.05] text-[#f5f3ee]"
                              : "border-white/[0.1] text-[#a1a1aa] hover:border-white/25 hover:text-[#f5f3ee]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#9a9ca4]">
                    Headlight Styling
                  </p>
                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    {HEADLIGHT_OPTIONS.map((opt) => {
                      const active = opt.id === headlight.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setHeadlightId(opt.id)}
                          className={`min-h-[44px] cursor-pointer rounded-md border px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c6a77a] ${
                            active
                              ? "border-[#c6a77a]/75 bg-white/[0.05] text-[#f5f3ee]"
                              : "border-white/[0.1] text-[#a1a1aa] hover:border-white/25 hover:text-[#f5f3ee]"
                          }`}
                        >
                          <p className="text-[11px] font-medium">{opt.label}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* 7. INTERIOR CUSTOMIZATION */}
            {activeTab === "interior" && (
              <div className="space-y-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="text-[10.5px] font-medium uppercase tracking-[0.28em] text-[#f5f3ee]">
                    Interior Specification
                  </h2>
                  {vehicle.stageMode === "3d" && (
                    <button
                      type="button"
                      onClick={() => handleSelectCameraAngle("interior")}
                      className="cursor-pointer text-[9.5px] uppercase tracking-[0.22em] text-[#c6a77a] transition-colors hover:text-[#e7d4b3]"
                    >
                      Inspect Cabin View
                    </button>
                  )}
                </div>

                <InteriorSwatchPreview
                  leatherHex={leather.hex}
                  accentHex={leather.accentHex}
                  stitchHex={leather.stitchHex}
                  trimHex={interiorTrim.hex}
                  grainHex={interiorTrim.grainHex}
                  leatherName={leather.name}
                  trimName={interiorTrim.name}
                />

                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#9a9ca4]">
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
                          className={`flex cursor-pointer items-center gap-3 rounded-md border px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c6a77a] ${
                            active
                              ? "border-[#c6a77a]/75 bg-white/[0.04]"
                              : "border-white/[0.1] hover:border-white/25"
                          }`}
                        >
                          <span
                            className="h-6 w-6 shrink-0 rounded-full border border-white/20"
                            style={{ backgroundColor: opt.hex }}
                            aria-hidden="true"
                          />
                          <span className="truncate text-[11.5px] text-[#f5f3ee]">{opt.name}</span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-2 text-[11px] text-[#8b8e96]">{leather.note}</p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#9a9ca4]">
                    Wood &amp; Fascia Trim
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-2">
                    {INTERIOR_TRIM_OPTIONS.map((opt) => {
                      const active = opt.id === interiorTrim.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setInteriorTrimId(opt.id)}
                          className={`flex cursor-pointer items-center gap-3 rounded-md border px-3.5 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c6a77a] ${
                            active
                              ? "border-[#c6a77a]/75 bg-white/[0.04]"
                              : "border-white/[0.1] hover:border-white/25"
                          }`}
                        >
                          <span
                            className="h-5 w-7 shrink-0 rounded-sm border border-white/18"
                            style={{
                              background: `repeating-linear-gradient(95deg, ${opt.hex} 0px, ${opt.grainHex} 5px, ${opt.hex} 11px)`,
                            }}
                            aria-hidden="true"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-[12px] text-[#f5f3ee]">{opt.name}</p>
                            <p className="truncate text-[11px] text-[#8b8e96]">{opt.note}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* 10. PREMIUM VEHICLE INFORMATION DOSSIER */}
            {activeTab === "dossier" && (
              <div className="space-y-6">
                <h2 className="text-[10.5px] font-medium uppercase tracking-[0.28em] text-[#f5f3ee]">
                  Vehicle Dossier
                </h2>

                <dl className="grid grid-cols-2 gap-x-5 gap-y-4 border-y border-white/[0.08] py-4 text-[12px]">
                  <div>
                    <dt className="text-[9.5px] uppercase tracking-[0.22em] text-[#8b8e96]">
                      Year
                    </dt>
                    <dd className="mt-1 text-[#f5f3ee] tabular-nums">{vehicle.year}</dd>
                  </div>
                  <div>
                    <dt className="text-[9.5px] uppercase tracking-[0.22em] text-[#8b8e96]">
                      Origin
                    </dt>
                    <dd className="mt-1 text-[#f5f3ee]">{vehicle.origin}</dd>
                  </div>
                  <div>
                    <dt className="text-[9.5px] uppercase tracking-[0.22em] text-[#8b8e96]">
                      Engine
                    </dt>
                    <dd className="mt-1 text-[#f5f3ee]">{vehicle.specs.engine}</dd>
                  </div>
                  {vehicle.specs.power && (
                    <div>
                      <dt className="text-[9.5px] uppercase tracking-[0.22em] text-[#8b8e96]">
                        Output
                      </dt>
                      <dd className="mt-1 text-[#f5f3ee] tabular-nums">{vehicle.specs.power}</dd>
                    </div>
                  )}
                  {vehicle.specs.transmission && (
                    <div>
                      <dt className="text-[9.5px] uppercase tracking-[0.22em] text-[#8b8e96]">
                        Transmission
                      </dt>
                      <dd className="mt-1 text-[#f5f3ee]">{vehicle.specs.transmission}</dd>
                    </div>
                  )}
                  {vehicle.specs.layout && (
                    <div>
                      <dt className="text-[9.5px] uppercase tracking-[0.22em] text-[#8b8e96]">
                        Layout
                      </dt>
                      <dd className="mt-1 text-[#f5f3ee]">{vehicle.specs.layout}</dd>
                    </div>
                  )}
                </dl>

                <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
                  {(
                    [
                      { key: "history", title: "Vehicle History", body: vehicle.history },
                      {
                        key: "engineering",
                        title: "Engineering Details",
                        body: vehicle.engineering,
                      },
                      {
                        key: "performance",
                        title: "Performance Character",
                        body: vehicle.performance,
                      },
                      {
                        key: "provenance",
                        title: "Heritage & Provenance",
                        body: vehicle.provenance,
                      },
                      { key: "highlights", title: "Distinctive Design Features", body: "" },
                    ] as const
                  ).map((item) => {
                    const isOpen = openDossier === item.key;
                    return (
                      <div key={item.key}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenDossier(isOpen ? null : item.key)}
                          className="flex w-full cursor-pointer items-center justify-between gap-3 py-3.5 text-left text-[11px] uppercase tracking-[0.22em] text-[#e5e2dc] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c6a77a]"
                        >
                          <span>{item.title}</span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 shrink-0 text-[#c6a77a] transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        {isOpen && (
                          <div className="pb-4 text-[12.5px] leading-[1.7] text-[#a5a7af]">
                            {item.key === "highlights" ? (
                              <ul className="space-y-1.5">
                                {vehicle.highlights.map((h) => (
                                  <li key={h} className="flex gap-2.5">
                                    <span
                                      aria-hidden="true"
                                      className="mt-2 h-px w-3 shrink-0 bg-[#c6a77a]/70"
                                    />
                                    <span>{h}</span>
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <p>{item.body}</p>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sticky Studio Specification Footer Strip */}
        <footer className="border-t border-white/[0.1] bg-[#08090c] px-6 py-4 sm:px-8">
          <p className="truncate text-[10px] tracking-[0.12em] text-[#9a9ca4]">
            {paint.name} <span className="mx-1.5 text-white/20">·</span> {wheel.name}{" "}
            <span className="mx-1.5 text-white/20">·</span> {leather.name}
          </p>

          <div className="mt-3 flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopySpec}
              className="inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-sm border border-white/18 bg-transparent px-4 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#f5f3ee] transition-colors hover:border-[#c6a77a]/70 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c6a77a]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#c6a77a]" aria-hidden="true" />
                  <span>Spec Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#c6a77a]" aria-hidden="true" />
                  <span>Copy Spec</span>
                </>
              )}
            </button>

            <a
              href="/#contact"
              className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#f5f3ee] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#0a0b0e] transition-colors hover:bg-[#c6a77a] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c6a77a]"
            >
              <span>Enquire</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Archive Previous / Next Navigation */}
          <div className="mt-3.5 flex items-center justify-between border-t border-white/[0.06] pt-3 text-[9.5px] uppercase tracking-[0.22em] text-[#8b8e96]">
            <Link
              to="/vehicle/$vehicleId"
              params={{ vehicleId: prev.id }}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#f5f3ee]"
            >
              <ArrowLeft className="h-3 w-3" aria-hidden="true" />
              <span className="max-w-[115px] truncate">{prev.displayModel}</span>
            </Link>

            <span className="tabular-nums text-[#6d7078]">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>

            <Link
              to="/vehicle/$vehicleId"
              params={{ vehicleId: next.id }}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#f5f3ee]"
            >
              <span className="max-w-[115px] truncate">{next.displayModel}</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>
        </footer>
      </aside>
    </div>
  );
}
