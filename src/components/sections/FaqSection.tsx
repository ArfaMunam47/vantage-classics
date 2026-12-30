import { ArrowUpRight, Compass, Globe, Headphones, ShieldCheck } from "lucide-react";
import { useState } from "react";
import faqStudioClassic from "@/assets/images/faq_studio_classic_1798066549015.jpg";
import { RevealOnScroll } from "@/components/sections/RevealOnScroll";

interface FaqItem {
  readonly id: string;
  readonly number: string;
  readonly question: string;
  readonly answer: string;
}

interface ArchivePillarItem {
  readonly number: string;
  readonly label: string;
  readonly subtitle: string;
  readonly Icon: typeof Headphones;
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

const IDENTITY_STRIP_ITEMS: readonly ArchivePillarItem[] = [
  {
    number: "01",
    label: "Expert Support",
    subtitle: "Archival knowledge & guidance",
    Icon: Headphones,
  },
  {
    number: "02",
    label: "Global Reach",
    subtitle: "Collectors welcomed worldwide",
    Icon: Globe,
  },
  {
    number: "03",
    label: "Trust & Heritage",
    subtitle: "Timeless provenance standards",
    Icon: ShieldCheck,
  },
  {
    number: "04",
    label: "Personal Service",
    subtitle: "Discreet private enquiries",
    Icon: Compass,
  },
];

const RADIAL_TICKS = Array.from({ length: 24 }, (_, idx) => {
  const angle = (idx * 15 * Math.PI) / 180;
  const isMajor = idx % 3 === 0;
  const rInner = isMajor ? 162 : 168;
  const rOuter = 176;
  return {
    key: idx,
    isMajor,
    x1: (200 + Math.cos(angle) * rInner).toFixed(2),
    y1: (200 + Math.sin(angle) * rInner).toFixed(2),
    x2: (200 + Math.cos(angle) * rOuter).toFixed(2),
    y2: (200 + Math.sin(angle) * rOuter).toFixed(2),
  };
});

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
            "linear-gradient(90deg, transparent 0%, rgba(206,214,226,0.16) 50%, transparent 100%)",
        }}
      />

      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Centered editorial heading: refined serif display + clean tracked sans labels */}
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <span
              aria-hidden="true"
              className="h-px w-12 bg-gradient-to-r from-transparent to-[#c8bba6]/40 sm:w-28"
            />
            <p className="whitespace-nowrap text-[10px] font-normal uppercase tracking-[0.34em] text-silver/80 sm:text-[11px]">
              Frequently Asked Questions
            </p>
            <span
              aria-hidden="true"
              className="h-px w-12 bg-gradient-to-l from-transparent to-[#c8bba6]/40 sm:w-28"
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

        {/* Balanced two-column editorial unit */}
        <div className="mt-14 grid items-start gap-12 lg:mt-16 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14 xl:gap-16">
          {/* Left column: editorial intro + cinematic blended vehicle framed by subtle archival graphics */}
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
                className="group inline-flex min-h-[44px] items-center gap-3 rounded-full border border-white/20 bg-white/[0.025] px-6 py-2.5 text-[10px] font-medium uppercase tracking-[0.24em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.09)] backdrop-blur-sm transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#c8bba6]/55 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver focus-visible:ring-offset-2 focus-visible:ring-offset-black motion-reduce:transition-none"
              >
                <span>Still have questions?</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[#cbbba0]/90 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Cinematic blended coupe hero with ultra-subtle archival circular technical graphic */}
            <div className="relative mt-10 w-full overflow-x-clip py-4 sm:py-6 lg:mt-12">
              <div className="relative mx-auto aspect-[4/3] w-full max-w-[560px]">
                {/* Delicate diffused focal light pool behind the vehicle */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse 56% 48% at 50% 48%, rgba(206,214,226,0.095) 0%, rgba(196,178,148,0.045) 42%, transparent 72%)",
                  }}
                />

                {/* Subtle circular archival technical diagram behind the car */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 400"
                  className="pointer-events-none absolute left-1/2 top-[48%] h-[116%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 opacity-85"
                >
                  {/* Outer dial ring */}
                  <circle
                    cx="200"
                    cy="200"
                    r="176"
                    fill="none"
                    stroke="rgba(206,214,226,0.11)"
                    strokeWidth="0.75"
                  />
                  {/* Secondary dashed precision ring */}
                  <circle
                    cx="200"
                    cy="200"
                    r="146"
                    fill="none"
                    stroke="rgba(206,214,226,0.12)"
                    strokeWidth="0.75"
                    strokeDasharray="2 7"
                  />
                  {/* Inner fine champagne-silver orbital line */}
                  <circle
                    cx="200"
                    cy="200"
                    r="112"
                    fill="none"
                    stroke="rgba(206,190,164,0.14)"
                    strokeWidth="0.7"
                  />
                  {/* Radial archival index ticks */}
                  {RADIAL_TICKS.map((tick) => (
                    <line
                      key={tick.key}
                      x1={tick.x1}
                      y1={tick.y1}
                      x2={tick.x2}
                      y2={tick.y2}
                      stroke={tick.isMajor ? "rgba(216,200,174,0.28)" : "rgba(206,214,226,0.14)"}
                      strokeWidth={tick.isMajor ? "0.95" : "0.65"}
                    />
                  ))}
                  {/* Ultra-fine interrupted archival axis lines */}
                  <line
                    x1="12"
                    y1="200"
                    x2="48"
                    y2="200"
                    stroke="rgba(206,214,226,0.16)"
                    strokeWidth="0.65"
                  />
                  <line
                    x1="352"
                    y1="200"
                    x2="388"
                    y2="200"
                    stroke="rgba(206,214,226,0.16)"
                    strokeWidth="0.65"
                  />
                  <line
                    x1="200"
                    y1="14"
                    x2="200"
                    y2="46"
                    stroke="rgba(206,214,226,0.16)"
                    strokeWidth="0.65"
                  />
                  <line
                    x1="200"
                    y1="354"
                    x2="200"
                    y2="386"
                    stroke="rgba(206,214,226,0.16)"
                    strokeWidth="0.65"
                  />
                  {/* Delicate illuminated champagne focal point on top-right bezel */}
                  <circle cx="324.4" cy="75.6" r="6" fill="rgba(218,198,166,0.12)" />
                  <circle cx="324.4" cy="75.6" r="1.9" fill="rgba(226,210,184,0.72)" />
                </svg>

                {/* Vintage vehicle seamlessly blended into pure #000000 (zero rectangular box) */}
                {imageFailed ? (
                  <div
                    role="img"
                    aria-label="Dark studio rear three-quarter view of a classic black grand tourer coupe"
                    className="relative z-10 flex h-full w-full items-center justify-center"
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
                    className="relative z-10 h-full w-full object-cover object-center"
                    style={{
                      mixBlendMode: "lighten",
                      WebkitMaskImage:
                        "radial-gradient(ellipse 86% 80% at 50% 54%, #000 54%, rgba(0,0,0,0.42) 78%, transparent 98%)",
                      maskImage:
                        "radial-gradient(ellipse 86% 80% at 50% 54%, #000 54%, rgba(0,0,0,0.42) 78%, transparent 98%)",
                    }}
                  />
                )}
              </div>
            </div>
          </RevealOnScroll>

          {/* Right column: refined dark charcoal-black accordion items with metallic-grey borders */}
          <RevealOnScroll>
            <div
              className="flex flex-col gap-3.5"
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
                    className={`group/faq relative rounded-2xl p-[1px] transition-[background-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                      isOpen
                        ? "bg-[linear-gradient(135deg,rgba(206,214,226,0.38)_0%,rgba(196,178,148,0.22)_46%,rgba(112,118,130,0.22)_100%)] shadow-[0_14px_38px_-18px_rgba(0,0,0,0.95)]"
                        : "bg-[linear-gradient(135deg,rgba(154,162,174,0.2)_0%,rgba(92,98,108,0.14)_52%,rgba(128,134,146,0.16)_100%)] hover:bg-[linear-gradient(135deg,rgba(212,218,228,0.38)_0%,rgba(196,178,148,0.22)_50%,rgba(128,136,148,0.24)_100%)]"
                    }`}
                  >
                    {/* Inner dark charcoal-black panel */}
                    <div
                      className={`relative overflow-hidden rounded-[15px] transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                        isOpen
                          ? "bg-[linear-gradient(180deg,#0c0d10_0%,#07080a_100%)]"
                          : "bg-[#07080a] group-hover/faq:bg-[#090a0d]"
                      }`}
                    >
                      {/* Delicate top-edge metallic reflection visible strictly on hover or when open */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute left-1/2 top-0 h-px w-[52%] -translate-x-1/2 transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                          isOpen ? "opacity-90" : "opacity-0 group-hover/faq:opacity-85"
                        }`}
                        style={{
                          background:
                            "linear-gradient(90deg, transparent 0%, rgba(218,204,180,0.72) 50%, transparent 100%)",
                        }}
                      />

                      <h3 className="m-0">
                        <button
                          id={triggerId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggleItem(item.id)}
                          className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 rounded-[15px] px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver focus-visible:ring-inset sm:px-6 sm:py-[18px]"
                        >
                          <span className="flex items-center gap-4 pr-2 sm:gap-5">
                            <span
                              aria-hidden="true"
                              className={`shrink-0 text-[10px] font-medium uppercase tracking-[0.26em] tabular-nums transition-colors duration-300 ${
                                isOpen
                                  ? "text-[#cbbba0]"
                                  : "text-silver/50 group-hover/faq:text-[#cbbba0]"
                              }`}
                            >
                              {item.number}
                            </span>
                            <span
                              className={`font-sans text-[15px] font-medium leading-snug tracking-[0.006em] transition-colors duration-300 sm:text-[16px] ${
                                isOpen
                                  ? "text-white"
                                  : "text-foreground/88 group-hover/faq:text-white"
                              }`}
                            >
                              {item.question}
                            </span>
                          </span>

                          {/* Refined aligned plus / minus control */}
                          <span
                            aria-hidden="true"
                            className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-[border-color,background-color] duration-300 motion-reduce:transition-none sm:h-8 sm:w-8 ${
                              isOpen
                                ? "border-[#c8bba6]/65 bg-white/[0.06]"
                                : "border-white/22 bg-transparent group-hover/faq:border-silver/60"
                            }`}
                          >
                            <span
                              className={`h-[1.2px] w-3 transition-colors duration-300 ${
                                isOpen
                                  ? "bg-[#e3d7c3]"
                                  : "bg-foreground/85 group-hover/faq:bg-white"
                              }`}
                            />
                            <span
                              className={`absolute h-3 w-[1.2px] bg-foreground/85 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/faq:bg-white motion-reduce:transition-none ${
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
                            <div className="border-t border-white/[0.08] pt-3.5 sm:ml-10">
                              <p className="max-w-[60ch] font-sans text-[14px] leading-[1.74] text-muted-foreground">
                                {item.answer}
                              </p>
                            </div>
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

        {/* Restrained archival bottom brand identity strip */}
        <RevealOnScroll className="mt-20 border-t border-white/[0.09] pt-10 md:mt-24 md:pt-12">
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/[0.08]">
            {IDENTITY_STRIP_ITEMS.map(({ number, label, subtitle, Icon }) => (
              <div
                key={number}
                className="flex items-start gap-4 lg:px-7 first:lg:pl-0 last:lg:pr-0"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.02]">
                  <Icon
                    className="h-4 w-4 text-[#cbbba0]/85"
                    strokeWidth={1.45}
                    aria-hidden="true"
                  />
                </span>
                <div className="min-w-0">
                  <p className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.26em] text-foreground/90">
                    <span className="text-[9px] text-silver/50 tabular-nums">{number}</span>
                    <span className="truncate">{label}</span>
                  </p>
                  <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground/85">
                    {subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
