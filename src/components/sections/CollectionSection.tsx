import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, MoveUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import mustangImage from "@/assets/collection-mustang.jpg";
import porscheImage from "@/assets/collection-porsche.jpg";
import mercedesImage from "@/assets/collection-300sl.jpg";
import camaroImage from "@/assets/collection-camaro.jpg";
import { RevealOnScroll } from "./RevealOnScroll";

const VEHICLES = [
  {
    id: "mustang-fastback",
    name: "Mustang Fastback",
    maker: "Ford",
    year: "1968",
    image: mustangImage,
    description:
      "A long, low fastback with unmistakable presence and a sound built for open roads.",
    alt: "Black 1968 Mustang Fastback in a dark automotive studio",
  },
  {
    id: "911-coupe",
    name: "911 Coupé",
    maker: "Porsche",
    year: "1964",
    image: porscheImage,
    description:
      "An original silhouette that paired compact proportions with an enduring sense of balance.",
    alt: "Silver early Porsche 911 in a dark automotive studio",
  },
  {
    id: "camaro-ss",
    name: "Camaro SS",
    maker: "Chevrolet",
    year: "1967",
    image: camaroImage,
    description:
      "A first-generation American coupe with a crisp stance and a character all its own.",
    alt: "Burgundy 1967 Chevrolet Camaro SS in a dark automotive studio",
    flipX: true,
  },
  {
    id: "300sl-gullwing",
    name: "300 SL",
    maker: "Mercedes-Benz",
    year: "1954",
    image: mercedesImage,
    description:
      "A grand-touring shape remembered for its sculpted bodywork and unmistakable gullwing profile.",
    alt: "Silver Mercedes-Benz 300 SL in a dark automotive studio",
    flipX: true,
  },
] as const;

export function CollectionSection() {
  const railRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, moved: false, startX: 0, scrollLeft: 0 });
  const [activeId, setActiveId] = useState<string>(VEHICLES[0].id);

  const moveRail = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({
      left: direction * Math.min(rail.clientWidth * 0.8, 680),
      behavior: "smooth",
    });
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    if (event.target instanceof HTMLElement && event.target.closest("button, a")) return;
    const rail = event.currentTarget;
    drag.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      scrollLeft: rail.scrollLeft,
    };
    rail.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    const delta = event.clientX - drag.current.startX;
    if (Math.abs(delta) > 5) drag.current.moved = true;
    event.currentTarget.scrollLeft = drag.current.scrollLeft - delta;
  };

  const onPointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    drag.current.active = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const suppressDraggedClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!drag.current.moved) return;
    event.preventDefault();
    event.stopPropagation();
    drag.current.moved = false;
  };

  return (
    <section
      id="collection"
      aria-labelledby="collection-title"
      className="scroll-mt-16 border-y border-border/70 bg-background py-16 sm:py-24 md:py-32"
    >
      <RevealOnScroll className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-3xl">
            <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-silver/75">
              THE COLLECTION <span className="mx-2 text-muted-foreground">/</span> 01—04
            </p>
            <h2
              id="collection-title"
              className="font-sans text-4xl leading-[1.05] font-light uppercase text-foreground md:text-6xl"
            >
              Engineered to be
              <span className="mt-1 block font-serif text-5xl font-normal italic text-silver md:text-7xl">
                remembered.
              </span>
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-muted-foreground">
              Explore the machines that shaped automotive history. Each one tells a story of design,
              engineering, and timeless performance.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Previous vehicles"
              title="Previous vehicles"
              onClick={() => moveRail(-1)}
              className="border-border bg-transparent text-foreground hover:border-silver/60 hover:bg-secondary"
            >
              <ArrowLeft aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Next vehicles"
              title="Next vehicles"
              onClick={() => moveRail(1)}
              className="border-border bg-transparent text-foreground hover:border-silver/60 hover:bg-secondary"
            >
              <ArrowRight aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div
          ref={railRef}
          className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-3 pr-6 touch-pan-x [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:gap-6 md:pr-12"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          onClickCapture={suppressDraggedClick}
          aria-label="Vehicle collection"
          role="region"
          tabIndex={0}
        >
          {VEHICLES.map((vehicle, index) => {
            const active = activeId === vehicle.id;
            return (
              <article
                key={vehicle.id}
                className={`group w-[min(82vw,560px)] flex-none snap-start border bg-card/40 transition-[border-color,opacity] duration-500 md:w-[min(44vw,560px)] ${
                  active ? "border-silver/60 opacity-100" : "border-border/70 opacity-75"
                }`}
                aria-current={active ? "true" : undefined}
              >
                <div className="overflow-hidden">
                  <div className={"flipX" in vehicle && vehicle.flipX ? "-scale-x-100" : undefined}>
                    <img
                      src={vehicle.image}
                      alt={vehicle.alt}
                      className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                      loading={index === 0 ? "eager" : "lazy"}
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-5 p-5 md:p-7">
                  <div className="flex items-start justify-between gap-5">
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.28em] text-muted-foreground">
                        {vehicle.maker} <span className="mx-1.5 text-silver/70">/</span>{" "}
                        {vehicle.year}
                      </p>
                      <h3 className="mt-2 text-2xl font-light uppercase text-foreground md:text-3xl">
                        {vehicle.name}
                      </h3>
                    </div>
                    <span
                      className="mt-1 text-[10px] uppercase tracking-[0.25em] text-silver/70"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="max-w-md text-xs leading-6 text-muted-foreground">
                    {vehicle.description}
                  </p>
                  <div className="flex items-center justify-between gap-4 border-t border-border/70 pt-4">
                    <span className="text-[9px] uppercase tracking-[0.25em] text-silver/80">
                      {active ? "CURRENT SELECTION" : "CLASSIC COLLECTION"}
                    </span>
                    <Button
                      type="button"
                      variant="link"
                      aria-pressed={active}
                      onClick={() => setActiveId(vehicle.id)}
                      className="h-auto gap-2 p-0 text-[10px] uppercase tracking-[0.24em] text-foreground hover:text-silver"
                    >
                      {active ? "Selected" : "Explore vehicle"}
                      <MoveUpRight aria-hidden="true" className="size-3" />
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </RevealOnScroll>
    </section>
  );
}
