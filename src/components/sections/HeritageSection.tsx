import mustangImage from "@/assets/collection-mustang.jpg";
import { RevealOnScroll } from "./RevealOnScroll";

export function HeritageSection() {
  return (
    <section
      id="heritage"
      aria-labelledby="heritage-title"
      className="scroll-mt-16 bg-background py-24 md:py-36"
    >
      <RevealOnScroll className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 md:grid-cols-[0.85fr_1.15fr] md:gap-20 md:px-12">
        <div>
          <p className="mb-6 text-[10px] uppercase tracking-[0.3em] text-silver/75">
            THE VANTAGE STORY <span className="mx-2 text-muted-foreground">/</span> EST. 1968
          </p>
          <h2
            id="heritage-title"
            className="text-4xl leading-[1.08] font-light uppercase text-foreground md:text-6xl"
          >
            More than
            <span className="block font-serif text-5xl font-normal italic text-silver md:text-7xl">
              machines.
            </span>
            <span className="mt-1 block">A legacy.</span>
          </h2>
          <p className="mt-7 max-w-lg text-sm leading-7 text-muted-foreground">
            The lines, the engineering, the moments behind the wheel: the classics endure because
            they make every journey feel like part of a larger story.
          </p>
          <div className="mt-10 flex items-center gap-5 text-[9px] uppercase tracking-[0.25em] text-muted-foreground">
            <span className="text-silver">01</span>
            <span className="h-px w-14 bg-border" aria-hidden="true" />
            <span>Built to be remembered</span>
          </div>
        </div>

        <figure className="relative min-w-0 overflow-hidden border border-border/70">
          <img
            src={mustangImage}
            alt="Black Mustang Fastback in a dramatic charcoal studio"
            className="aspect-[4/3] w-full object-cover transition-transform duration-1000 hover:scale-[1.025] md:aspect-[5/4]"
            loading="lazy"
          />
          <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-[9px] uppercase tracking-[0.25em] text-foreground/90 md:p-7">
            <span>Vantage Classics</span>
            <span className="text-right text-foreground/60">American fastback · 1968</span>
          </figcaption>
        </figure>
      </RevealOnScroll>
    </section>
  );
}