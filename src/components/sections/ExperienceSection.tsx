import porscheImage from "@/assets/collection-porsche.jpg";
import { RevealOnScroll } from "./RevealOnScroll";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-16 border-y border-border/70 bg-card/20 py-24 md:py-32"
    >
      <RevealOnScroll className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 md:grid-cols-[1.15fr_0.85fr] md:gap-20 md:px-12">
        <figure className="relative min-w-0 overflow-hidden border border-border/70 md:order-1">
          <img
            src={porscheImage}
            alt="Silver early Porsche 911 in a black studio with soft floor reflections"
            className="aspect-[4/3] w-full object-cover transition-transform duration-1000 hover:scale-[1.025] md:aspect-[5/4]"
            loading="lazy"
          />
          <figcaption className="absolute bottom-5 left-5 text-[9px] uppercase tracking-[0.25em] text-foreground/80 md:bottom-7 md:left-7">
            Design · Engineering · Emotion
          </figcaption>
        </figure>

        <div className="md:order-2">
          <p className="mb-6 text-[10px] uppercase tracking-[0.3em] text-silver/75">
            THE EXPERIENCE <span className="mx-2 text-muted-foreground">/</span> BEHIND THE WHEEL
          </p>
          <h2
            id="experience-title"
            className="text-4xl leading-[1.08] font-light uppercase text-foreground md:text-6xl"
          >
            The road is
            <span className="block font-serif text-5xl font-normal italic text-silver md:text-7xl">
              part of the story.
            </span>
          </h2>
          <p className="mt-7 max-w-xl text-sm leading-7 text-muted-foreground">
            Thoughtful design is more than what you see. It is the weight of a door, the texture of a
            steering wheel, and the quiet connection between a driver and a machine.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-border/70 pt-6">
            <div>
              <p className="text-2xl font-light text-silver md:text-3xl">01</p>
              <p className="mt-2 text-[9px] uppercase tracking-[0.25em] text-muted-foreground">
                Considered design
              </p>
            </div>
            <div>
              <p className="text-2xl font-light text-silver md:text-3xl">04</p>
              <p className="mt-2 text-[9px] uppercase tracking-[0.25em] text-muted-foreground">
                Timeless icons
              </p>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}