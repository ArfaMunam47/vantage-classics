import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import faqStudioClassic from "@/assets/images/faq_studio_classic_1798066549015.jpg";
import { RevealOnScroll } from "@/components/sections/RevealOnScroll";

interface FaqItem {
  readonly id: string;
  readonly number: string;
  readonly question: string;
  readonly answer: string;
}

const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "q1",
    number: "01",
    question: "What makes Vantage Classics special?",
    answer:
      "Vantage Classics is dedicated to celebrating enduring automotive design, mechanical craftsmanship, and the stories behind iconic collector automobiles. Every vehicle is presented in a quiet studio atmosphere with editorial photography and curated detail.",
  },
  {
    id: "q2",
    number: "02",
    question: "How can I explore your classic car collection?",
    answer:
      "You can browse the curated collection and interactive gallery directly on this page, review vehicle highlights and heritage notes, and inspect available options inside the archive configurator. Use the navigation bar anytime to move between sections.",
  },
  {
    id: "q3",
    number: "03",
    question: "Can I request additional photographs of a vehicle?",
    answer:
      "Supplemental photography varies by vehicle and archive record. Please reach out through the Contact section below and note which model interests you so we can share what is currently available upon enquiry.",
  },
  {
    id: "q4",
    number: "04",
    question: "Can I arrange a private vehicle viewing?",
    answer:
      "Private viewing arrangements are coordinated directly upon enquiry and depend on the specific vehicle and scheduling. Get in touch via the Contact section below to start a conversation.",
  },
  {
    id: "q5",
    number: "05",
    question: "How do I enquire about purchasing a vehicle?",
    answer:
      "Because acquisition details and pricing are shared privately, please open the enquiry composer in the Contact section below. If you used the archive configurator, you can also copy your specification brief to include with your message.",
  },
  {
    id: "q6",
    number: "06",
    question: "Do you provide detailed vehicle specifications?",
    answer:
      "Key specifications and model highlights are featured across the collection, showcase, heritage cards, and configurator. For any additional model-specific information, please reach out through the Contact section with the vehicle name.",
  },
  {
    id: "q7",
    number: "07",
    question: "How can I contact Vantage Classics?",
    answer:
      "Select the Still Have Questions button on the left or scroll to the Contact section directly below. From there you can open the enquiry composer, choose a subject, and prepare a complete message brief ready to share.",
  },
  {
    id: "q8",
    number: "08",
    question: "Are international enquiries accepted?",
    answer:
      "Enquiries from enthusiasts and collectors worldwide are always welcome. Any international requirements or arrangements are discussed privately based on the specific vehicle and request—please contact us to enquire.",
  },
];

export function FaqSection() {
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set());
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
      className="relative isolate scroll-mt-16 overflow-x-clip bg-[#000000] py-20 text-foreground md:py-28"
    >
      {/* Subtle metallic hairline divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.14) 50%, transparent 100%)",
        }}
      />

      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Centered editorial heading: refined serif display + clean tracked sans labels */}
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <span
              aria-hidden="true"
              className="h-px w-12 bg-gradient-to-r from-transparent to-white/30 sm:w-28"
            />
            <p className="whitespace-nowrap text-[10px] font-normal uppercase tracking-[0.34em] text-silver/80 sm:text-[11px]">
              Frequently Asked Questions
            </p>
            <span
              aria-hidden="true"
              className="h-px w-12 bg-gradient-to-l from-transparent to-white/30 sm:w-28"
            />
          </div>

          <h2
            id="faq-title"
            className="mt-4 font-serif text-[clamp(3rem,5.2vw,4.35rem)] font-normal leading-[0.98] tracking-[0.02em] text-foreground"
          >
            FAQ
          </h2>

          <p className="mt-3 text-[11px] uppercase tracking-[0.26em] text-muted-foreground">
            Find answers to your most common questions
          </p>
        </RevealOnScroll>

        {/* Balanced two-column unit: compact intro + prominent car directly underneath | accordion */}
        <div className="mt-14 grid items-start gap-12 lg:mt-16 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14 xl:gap-16">
          {/* Left column: single cohesive visual unit with zero excessive vertical gap */}
          <RevealOnScroll className="flex flex-col">
            <h3 className="text-[clamp(1.95rem,3vw,2.75rem)] font-light leading-[1.12] tracking-[-0.01em] text-foreground [text-wrap:balance]">
              Everything you need to know,{" "}
              <span className="font-serif text-[1.12em] font-normal italic text-silver">
                at a glance.
              </span>
            </h3>

            <p className="mt-4 max-w-md text-[14px] leading-[1.7] text-muted-foreground sm:text-[15px]">
              Explore our FAQ section for quick answers about our classic cars, services and the
              Vantage Classics experience.
            </p>

            <div className="mt-6">
              <a
                href="#contact"
                className="group inline-flex min-h-[44px] items-center gap-3 rounded-full border border-white/22 bg-white/[0.03] px-6 py-2.5 text-[10px] font-medium uppercase tracking-[0.24em] text-foreground backdrop-blur-sm transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-silver/60 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver focus-visible:ring-offset-2 focus-visible:ring-offset-black motion-reduce:transition-none"
              >
                <span>Still have questions?</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-silver transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Dramatic classic coupe photograph positioned directly beneath intro & CTA */}
            <div className="relative mt-8 w-full overflow-hidden lg:mt-9">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                {imageFailed ? (
                  <div
                    role="img"
                    aria-label="Dark studio rear three-quarter view of a classic black grand tourer coupe"
                    className="flex h-full w-full items-center justify-center bg-[radial-gradient(ellipse_62%_55%_at_50%_58%,rgba(143,36,44,0.16)_0%,rgba(20,22,26,0.32)_54%,transparent_100%)]"
                  >
                    <span className="font-serif text-2xl italic text-foreground/45">
                      Vantage Classics
                    </span>
                  </div>
                ) : (
                  <img
                    src={faqStudioClassic}
                    alt="Dark obsidian 1960s classic grand tourer coupe in a low rear three-quarter studio shot with wire wheels, chrome bumper, and softly glowing ruby-red taillights"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover object-center"
                    style={{
                      WebkitMaskImage:
                        "radial-gradient(ellipse 92% 88% at 50% 56%, #000 58%, rgba(0,0,0,0.45) 82%, transparent 100%)",
                      maskImage:
                        "radial-gradient(ellipse 92% 88% at 50% 56%, #000 58%, rgba(0,0,0,0.45) 82%, transparent 100%)",
                    }}
                  />
                )}

                {/* Controlled black edge blend keeping the car crisp and dominant */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, #000000 0%, transparent 22%, transparent 80%, #000000 100%), linear-gradient(90deg, #000000 0%, transparent 12%, transparent 88%, #000000 100%)",
                  }}
                />
              </div>
            </div>
          </RevealOnScroll>

          {/* Right column: clean sans-serif accordion panels, all closed by default */}
          <RevealOnScroll>
            <div
              className="flex flex-col gap-3"
              role="list"
              aria-label="Frequently asked questions"
            >
              {FAQ_ITEMS.map((item) => {
                const isOpen = openIds.has(item.id);
                const panelId = `faq-panel-${item.id}`;
                const triggerId = `faq-trigger-${item.id}`;

                return (
                  <div
                    key={item.id}
                    role="listitem"
                    className={`rounded-[16px] border backdrop-blur-md transition-[border-color,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                      isOpen
                        ? "border-white/[0.34] bg-[linear-gradient(180deg,rgba(255,255,255,0.06)_0%,rgba(255,255,255,0.02)_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                        : "border-white/[0.12] bg-[rgba(255,255,255,0.02)] hover:border-white/[0.26] hover:bg-[rgba(255,255,255,0.038)]"
                    }`}
                  >
                    <h3 className="m-0">
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="group flex min-h-[58px] w-full cursor-pointer items-center justify-between gap-4 rounded-[16px] px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver focus-visible:ring-inset sm:px-6 sm:py-[18px]"
                      >
                        <span className="flex items-center gap-3.5 pr-2 sm:gap-4">
                          <span
                            aria-hidden="true"
                            className="shrink-0 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground/70 tabular-nums transition-colors duration-300 group-hover:text-silver"
                          >
                            {item.number}
                          </span>
                          <span
                            className={`font-sans text-[15px] font-medium leading-snug tracking-[0.005em] transition-colors duration-300 sm:text-[16px] ${
                              isOpen
                                ? "text-foreground"
                                : "text-foreground/90 group-hover:text-foreground"
                            }`}
                          >
                            {item.question}
                          </span>
                        </span>

                        {/* Refined minimal plus / minus control */}
                        <span
                          aria-hidden="true"
                          className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-[border-color,background-color] duration-300 motion-reduce:transition-none sm:h-8 sm:w-8 ${
                            isOpen
                              ? "border-foreground/65 bg-white/[0.08]"
                              : "border-white/30 bg-transparent group-hover:border-foreground/70"
                          }`}
                        >
                          <span className="h-[1.25px] w-3 bg-foreground" />
                          <span
                            className={`absolute h-3 w-[1.25px] bg-foreground transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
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
                      className={`grid transition-[grid-template-rows,opacity] duration-[300ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 pb-5 pt-0 sm:px-6 sm:pb-6">
                          <div className="border-t border-white/[0.08] pt-3.5 sm:ml-8">
                            <p className="max-w-[60ch] font-sans text-[14px] leading-[1.72] text-muted-foreground">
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
    </section>
  );
}
