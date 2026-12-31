import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { Navigation } from "./Navigation";
import { HeroTypography } from "./HeroTypography";
import { RevealHint } from "./RevealHint";
import { CustomCursor } from "./CustomCursor";
import { LoadingScreen } from "./LoadingScreen";

const HeroExperience = lazy(() => import("./HeroExperience"));

/**
 * Full-viewport cinematic stage: 3D studio beneath, editorial overlays on
 * top, and an arc handle that scrubs the reveal. Everything three-related
 * lives behind the lazy boundary; SSR only ever sees this static shell.
 */
export default function HeroStage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const onSceneReady = useCallback(() => {
    document.querySelector("[data-hero-stage]")?.setAttribute("data-scene-ready", "true");
  }, []);

  return (
    <div data-hero-stage className="relative h-full w-full overflow-hidden">
      {/* 3D cinematic studio */}
      <div className="absolute inset-0">
        {mounted ? (
          <Suspense fallback={null}>
            <HeroExperience onSceneReady={onSceneReady} />
          </Suspense>
        ) : null}
      </div>

      {/* Editorial overlays */}
      <HeroTypography />
      <RevealHint />
      <Navigation />

      {/* Cinematic grade: vignette + film grain */}
      <div className="hero-vignette pointer-events-none absolute inset-0 z-[25]" aria-hidden />
      <div className="hero-grain pointer-events-none absolute inset-0 z-[26]" aria-hidden />

      {/* Loading screen */}
      <LoadingScreen />

      {/* Custom cursor */}
      <CustomCursor />
    </div>
  );
}
