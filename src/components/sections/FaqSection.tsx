import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import faqClassicImage from "@/assets/images/faq_classic_dark_1797982262308.jpg";
import { RevealOnScroll } from "@/components/sections/RevealOnScroll";

interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "q1",
    question: "What makes Vantage Classics special?",
    answer:
      "Vantage Classics is dedicated to celebrating enduring automotive design, mechanical craftsmanship, and the stories behind iconic collector automobiles. Rather than presenting vehicles like a conventional listing site, every car is showcased with editorial photography, curated detail, and a quiet studio atmosphere.",
  },
  {
    id: "q2",
    question: "How can I explore your classic car collection?",
    answer:
      "You can browse the curated collection and interactive gallery directly on this page, inspect key specifications inside the archive configurator, and preview exterior lacquer finishes in the 3D paint studio just above. Use the navigation menu at any time to jump between sections.",
  },
  {
    id: "q3",
    question: "Can I request additional photographs of a vehicle?",
    answer:
      "Availability of supplemental photography varies by vehicle and archive record. Please reach out through the Contact section below and note which model interests you so we can share the details that are available upon enquiry.",
  },
  {
    id: "q4",
    question: "Can I arrange a private vehicle viewing?",
    answer:
      "Private viewing arrangements are handled directly upon enquiry and depend on the specific vehicle and scheduling. Get in touch via the Contact section below to start a conversation with the archive team.",
  },
  {
    id: "q5",
    question: "How do I enquire about purchasing a vehicle?",
    answer:
      "Because acquisition details and pricing are shared privately, the best way to begin is through the enquiry option in the Contact section below. If you used the archive configurator above, you can also copy your specification brief to include with your message.",
  },
  {
    id: "q6",
    question: "Do you provide detailed vehicle specifications?",
    answer:
      "Key model highlights and specifications are presented throughout the collection, showcase, heritage cards, and interactive configurator on this page. For additional model-specific information, please submit an enquiry below referencing the vehicle by name.",
  },
  {
    id: "q7",
    question: "How can I contact Vantage Classics?",
    answer:
      "Scroll to the Contact section directly below or select the button beside these questions. From there you can open the enquiry composer, choose the subject of your message, and prepare a complete brief ready to share with Vantage Classics.",
  },
  {
    id: "q8",
    question: "Are international enquiries accepted?",
    answer:
      "Enquiries from enthusiasts and collectors worldwide are always welcome. Details regarding any international requirements or arrangements are discussed privately based on the specific vehicle and request—please reach out via the Contact section to enquire.",
  },
];

export function FaqSection() {
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set(["q1"]));
  const [imageFailed, setImageFailed] = useState(false);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative isolate scroll-mt-16 overflow-x-clip bg-[#000000] pb-24 pt-24 text-foreground md:pb-32 md:pt-32"
    >
      {/* Delicate metallic divider fading seamlessly from the paint configurator */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.14) 50%, transparent 100%)",
        }}
      />

      {/* Restrained ambient studio glow behind the left visual column */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -z-10 inset-0"
        style={{
          background:
            "radial-gradient(ellipse 46% 36% at 24% 68%, rgba(205,212,224,0.05) 0%, rgba(140,42,46,0.025) 45%, transparent 74%)",
        }}
      />

      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-12">
        {/* Centered section introduction */}
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-4">
            <span
              aria-hidden="true"
              className="h-px w-10 bg-gradient-to-r from-transparent to-white/30 sm:w-16"
            />
            <p className="text-[10px] uppercase tracking-[0.34em] text-silver/80">
              Frequently Asked Questions
            </p>
            <span
              aria-hidden="true"
              className="h-px w-10 bg-gradient-to-l from-transparent to-white/30 sm:w-16"
            />
          </div>

          <h2
            id="faq-title"
            className="mt-5 font-serif text-[clamp(3.25rem,6.5vw,5.4rem)] font-normal leading-[0.94] tracking-[0.04em] text-foreground"
          >
            FAQ
          </h2>

          <p className="mt-4 text-sm leading-relaxed tracking-[0.01em] text-muted-foreground sm:text-[15px]">
            Find answers to your most common questions.
          </p>
        </RevealOnScroll>

        {/* Two-column editorial layout */}
        <div className="mt-16 grid items-start gap-14 lg:mt-20 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-16 xl:gap-20">
          {/* Left column: editorial statement + CTA + seamlessly masked classic car photography */}
          <div className="lg:sticky lg:top-24">
            <RevealOnScroll>
              <h3 className="text-[clamp(2rem,3.4vw,3.15rem)] font-light uppercase leading-[1.06] tracking-[0.02em] text-foreground [text-wrap:balance]">
                Everything you need to know,{" "}
                <span className="block font-serif text-[1.12em] font-normal normal-case italic tracking-[0.01em] text-silver">
                  at a glance.
                </span>
              </h3>

              <p className="mt-5 max-w-md text-sm leading-[1.75] text-muted-foreground sm:text-[15px]">
                Explore our frequently asked questions for helpful information about our collection,
                vehicles, services and the Vantage Classics experience.
              </p>

              <div className="mt-8">
                <a
                  href="#contact"
                  className="group inline-flex min-h-[44px] items-center gap-3 rounded-full border border-white/18 bg-white/[0.03] px-6 py-3 text-[10px] font-medium uppercase tracking-[0.26em] text-foreground backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-silver/55 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver focus-visible:ring-offset-2 focus-visible:ring-offset-black motion-reduce:transition-none"
                >
                  <span>Still have questions?</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-silver transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </RevealOnScroll>

            {/* Dramatic dark classic coupe blended seamlessly into pure black */}
            <RevealOnScroll className="mt-10 lg:mt-12">
              <div className="group relative aspect-[4/3] w-full overflow-hidden">
                {imageFailed ? (
                  <div
                    role="img"
                    aria-label="Dark studio silhouette of a classic grand tourer coupe"
                    className="flex h-full w-full items-center justify-center bg-[radial-gradient(ellipse_68%_56%_at_50%_54%,rgba(255,255,255,0.06)_0%,rgba(20,22,28,0.3)_55%,transparent_100%)]"
                  >
                    <span className="font-serif text-2xl italic tracking-[0.04em] text-foreground/45">
                      Vantage Classics
                    </span>
                  </div>
                ) : (
                  <img
                    src={faqClassicImage}
                    alt="Dark obsidian 1960s classic grand tourer coupe lit by soft studio reflections against a pure black backdrop"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    style={{
                      WebkitMaskImage:
                        "radial-gradient(ellipse 84% 78% at 50% 54%, #000 54%, rgba(0,0,0,0.45) 78%, transparent 100%)",
                      maskImage:
                        "radial-gradient(ellipse 84% 78% at 50% 54%, #000 54%, rgba(0,0,0,0.45) 78%, transparent 100%)",
                    }}
                  />
                )}

                {/* Controlled edge darkening to guarantee seamless fusion with #000000 */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, #000000 0%, transparent 18%, transparent 72%, #000000 100%), linear-gradient(90deg, #000000 0%, transparent 14%, transparent 86%, #000000 100%)",
                  }}
                />
              </div>
            </RevealOnScroll>
          </div>

          {/* Right column: interactive glassmorphism accordion stack */}
          <RevealOnScroll>
            <div
              className="flex flex-col gap-3.5"
              role="list"
              aria-label="Frequently asked questions"
            >
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openIds.has(item.id);
                const panelId = `faq-panel-${item.id}`;
                const triggerId = `faq-trigger-${item.id}`;
                const itemNumber = String(index + 1).padStart(2, "0");

                return (
                  <div
                    key={item.id}
                    role="listitem"
                    className={`rounded-2xl border backdrop-blur-md transition-[border-color,background-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                      isOpen
                        ? "border-white/[0.2] bg-white/[0.048]"
                        : "border-white/[0.09] bg-white/[0.022] hover:border-white/[0.17] hover:bg-white/[0.036]"
                    }`}
                  >
                    <h3 className="m-0">
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="group flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-5 rounded-2xl px-5 py-5 text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver focus-visible:ring-inset sm:px-7 sm:py-6"
                      >
                        <span className="flex items-baseline gap-4 pr-2">
                          <span
                            aria-hidden="true"
                            className="shrink-0 text-[11px] font-normal tracking-[0.18em] text-muted-foreground/70 tabular-nums transition-colors duration-300 group-hover:text-silver/90"
                          >
                            {itemNumber}
                          </span>
                          <span
                            className={`text-[15px] font-normal leading-snug tracking-[0.01em] transition-colors duration-300 sm:text-[17px] ${
                              isOpen
                                ? "text-foreground"
                                : "text-foreground/90 group-hover:text-foreground"
                            }`}
                          >
                            {item.question}
                          </span>
                        </span>

                        {/* Minimal hairline plus / minus morph icon */}
                        <span
                          aria-hidden="true"
                          className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-[border-color,background-color] duration-300 motion-reduce:transition-none ${
                            isOpen
                              ? "border-silver/45 bg-white/[0.08]"
                              : "border-white/[0.14] bg-transparent group-hover:border-white/35"
                          }`}
                        >
                          <span className="h-px w-3 bg-foreground/90" />
                          <span
                            className={`absolute h-3 w-px bg-foreground/90 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                              isOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
                            }`}
                          />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-[340ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 pb-6 pt-0 sm:px-7 sm:pb-7">
                          <div className="border-t border-white/[0.07] pl-0 pt-4 sm:pl-9">
                            <p className="max-w-[62ch] text-sm leading-[1.78] tracking-[0.01em] text-muted-foreground sm:text-[15px]">
                              {item.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </RevealOnScroll>
        </div>
      </div>

      {/* Subtle atmospheric fade downward to connect seamlessly with the footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
        style={{
          background: "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.92) 100%)",
        }}
      />
    </section>
  );
}
