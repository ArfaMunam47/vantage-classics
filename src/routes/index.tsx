import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useState } from "react";
import { CollectionSection } from "@/components/sections/CollectionSection";
import { ShowroomCatalogSection } from "@/components/sections/ShowroomCatalogSection";
import { ShowcaseSection } from "@/components/sections/ShowcaseSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeritageSection } from "@/components/sections/HeritageSection";
import { SiteFooter } from "@/components/sections/SiteFooter";

const HeroStage = lazy(() => import("@/components/hero/HeroStage"));

function supportsWebGL() {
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

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Vantage Classics — Rediscover the Classics" },
      {
        name: "description",
        content:
          "Discover a cinematic classic-car collection, an interactive Mustang Fastback reveal, and the stories behind automotive icons.",
      },
      { property: "og:title", content: "Vantage Classics — Rediscover the Classics" },
      {
        property: "og:description",
        content:
          "A cinematic collection of classic cars, from a hands-on Mustang reveal to enduring automotive icons.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

/** Static, no-WebGL composition — same typography, quiet dark studio gradient. */
function StaticFallback() {
  return (
    <div className="absolute inset-0 flex flex-col justify-between overflow-hidden bg-background px-6 py-24 md:px-12">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 60%, color-mix(in oklab, var(--foreground) 7%, transparent), transparent 70%)",
        }}
      />
      <div>
        <h1 className="text-4xl leading-[1.08] font-light uppercase tracking-[0.06em] text-foreground md:text-6xl">
          Rediscover
          <span className="block font-serif normal-case italic font-normal">
            the <span className="not-italic font-sans font-light uppercase">Classics</span>
          </span>
        </h1>
      </div>
      <div className="flex items-end justify-between">
        <p className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground/70">
          Vantage Classics — Est. 1968
        </p>
        <p className="max-w-[240px] text-[11px] leading-[1.8] tracking-[0.08em] text-muted-foreground">
          It&apos;s a look that has spanned generations — a timeless masterpiece.
        </p>
      </div>
    </div>
  );
}

function Index() {
  const [hasWebGL, setHasWebGL] = useState<boolean | null>(null);

  useEffect(() => {
    setHasWebGL(supportsWebGL());
  }, []);

  return (
    <main className="bg-background text-foreground">
      <section
        id="home"
        aria-label="Vantage Classics Mustang reveal"
        className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-background text-foreground md:h-screen"
      >
        {hasWebGL === false ? (
          <StaticFallback />
        ) : (
          <Suspense fallback={null}>
            <HeroStage />
          </Suspense>
        )}
      </section>
      <CollectionSection />
      <ShowroomCatalogSection />
      <ShowcaseSection />
      <HeritageSection />
      <ExperienceSection />
      <FaqSection />
      <SiteFooter />
    </main>
  );
}
