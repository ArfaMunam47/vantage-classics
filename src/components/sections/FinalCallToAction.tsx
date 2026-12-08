import mustangImage from "@/assets/collection-mustang.jpg";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RevealOnScroll } from "./RevealOnScroll";

export function FinalCallToAction() {
  return (
    <section
      aria-labelledby="final-title"
      className="relative isolate flex min-h-[520px] items-center overflow-hidden border-t border-border/70 md:min-h-[640px]"
    >
      <img
        src={mustangImage}
        alt="Black Mustang Fastback waiting in a cinematic dark studio"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        loading="lazy"
      />
      <div className="absolute inset-0 -z-10 bg-background/75" aria-hidden="true" />

      <RevealOnScroll className="mx-auto w-full max-w-[1440px] px-6 py-24 md:px-12 md:py-32">
        <div className="max-w-4xl">
          <p className="mb-6 text-[10px] uppercase tracking-[0.3em] text-silver/80">
            YOUR STORY STARTS HERE
          </p>
          <h2
            id="final-title"
            className="text-4xl leading-[1.06] font-light uppercase text-foreground md:text-7xl"
          >
            Your next legend
            <span className="mt-1 block font-serif text-5xl font-normal italic text-silver md:text-8xl">
              awaits.
            </span>
          </h2>
          <Button
            asChild
            variant="outline"
            className="mt-10 h-12 border-silver/55 bg-background/30 px-6 text-[10px] uppercase tracking-[0.24em] text-foreground hover:border-silver hover:bg-secondary"
          >
            <a href="#collection">
              Explore the collection
              <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </RevealOnScroll>
    </section>
  );
}