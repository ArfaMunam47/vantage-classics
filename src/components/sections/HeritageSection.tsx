import { ArrowUpRight } from "lucide-react";
import mercedes300slStudio from "@/assets/images/showcase_300sl_1797630259518.jpg";
import gt40Studio from "@/assets/images/showcase_gt40_1797630258117.jpg";
import lussoStudio from "@/assets/images/showcase_lusso_void_1797630278125.jpg";
import { RevealOnScroll } from "./RevealOnScroll";

interface PillarMetric {
  readonly label: string;
  readonly value: string;
  readonly caption: string;
}

interface PillarCard {
  readonly id: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly badge: string;
  readonly modelName: string;
  readonly originLabel: string;
  readonly href: string;
  readonly actionLabel: string;
  readonly image: string;
  readonly alt: string;
  readonly imageTint: string;
  readonly badgeClass: string;
  readonly labelClass: string;
  readonly valueClass: string;
  readonly borderHoverClass: string;
  readonly metrics: readonly [PillarMetric, PillarMetric, PillarMetric];
}

const PILLAR_CARDS: readonly PillarCard[] = [
  {
    id: "heritage",
    eyebrow: "01 · Archive Pillar",
    title: "Heritage",
    description:
      "A tubular spaceframe road car born directly from grand prix engineering and sculpted proportions.",
    badge: "EST. 1955",
    modelName: "Mercedes-Benz 300 SL",
    originLabel: "Stuttgart · Gullwing Coupé",
    href: "#showcase",
    actionLabel: "Explore",
    image: mercedes300slStudio,
    alt: "Silver 1955 Mercedes-Benz 300 SL Gullwing coupé in side profile",
    imageTint:
      "radial-gradient(ellipse 85% 75% at 50% 42%, rgba(124, 158, 139, 0.22) 0%, rgba(34, 48, 41, 0.14) 55%, rgba(0, 0, 0, 0.08) 100%)",
    badgeClass: "border-[#7a9e8b]/45 bg-[#1a2620]/85 text-[#c8e0d2]",
    labelClass: "text-[#9ec2ae]",
    valueClass: "text-[#e1efe7]",
    borderHoverClass: "hover:border-[#7a9e8b]/45",
    metrics: [
      {
        label: "Year",
        value: "1955",
        caption: "Enduring grand-touring lineage",
      },
      {
        label: "Power",
        value: "215",
        caption: "bhp from a 3.0L Inline-6",
      },
      {
        label: "Icon",
        value: "SL",
        caption: "Arched roofline and side strakes",
      },
    ],
  },
  {
    id: "performance",
    eyebrow: "02 · Archive Pillar",
    title: "Performance",
    description:
      "Purpose-built around a forty-inch roofline to conquer twenty-four-hour endurance racing at pace.",
    badge: "485 BHP",
    modelName: "Ford GT40 Mk II",
    originLabel: "Dearborn / Slough · Endurance Coupé",
    href: "#showcase",
    actionLabel: "Explore",
    image: gt40Studio,
    alt: "Midnight slate 1966 Ford GT40 Mk II endurance coupé in side profile",
    imageTint:
      "radial-gradient(ellipse 85% 75% at 50% 42%, rgba(115, 144, 181, 0.24) 0%, rgba(28, 38, 52, 0.14) 55%, rgba(0, 0, 0, 0.08) 100%)",
    badgeClass: "border-[#7390b5]/45 bg-[#18212e]/85 text-[#cadbf0]",
    labelClass: "text-[#9eb8dc]",
    valueClass: "text-[#e1ebf7]",
    borderHoverClass: "hover:border-[#7390b5]/45",
    metrics: [
      {
        label: "Output",
        value: "485",
        caption: "bhp from its 7.0L V8 engine",
      },
      {
        label: "Disp",
        value: "7.0L",
        caption: "Competition endurance powertrain",
      },
      {
        label: "Height",
        value: '40"',
        caption: "Low-drag silhouette built to endure",
      },
    ],
  },
  {
    id: "exclusivity",
    eyebrow: "03 · Archive Pillar",
    title: "Exclusivity",
    description:
      "The final evolution of the 250 GT road line—delicate glasshouse lines over a Colombo V12 chassis.",
    badge: "V12 ICON",
    modelName: "Ferrari 250 GT Lusso",
    originLabel: "Maranello · Berlinetta",
    href: "#experience",
    actionLabel: "Configure",
    image: lussoStudio,
    alt: "Obsidian black 1963 Ferrari 250 GT Lusso Berlinetta in side profile",
    imageTint:
      "radial-gradient(ellipse 85% 75% at 50% 42%, rgba(168, 114, 106, 0.24) 0%, rgba(48, 30, 29, 0.16) 55%, rgba(0, 0, 0, 0.08) 100%)",
    badgeClass: "border-[#a8726a]/45 bg-[#2b1d1d]/85 text-[#ebd0ca]",
    labelClass: "text-[#d4a39a]",
    valueClass: "text-[#f2e2de]",
    borderHoverClass: "hover:border-[#a8726a]/45",
    metrics: [
      {
        label: "Year",
        value: "1963",
        caption: "Final 250 GT road evolution",
      },
      {
        label: "Engine",
        value: "V12",
        caption: "3.0L Colombo alloy architecture",
      },
      {
        label: "Power",
        value: "240",
        caption: "bhp in refined Berlinetta form",
      },
    ],
  },
];

const CAR_EDGE_MASK_STYLE = {
  maskImage:
    "linear-gradient(to right, transparent 0%, #000 5%, #000 95%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 18%, #000 84%, transparent 98%)",
  maskComposite: "intersect",
  WebkitMaskImage:
    "linear-gradient(to right, transparent 0%, #000 5%, #000 95%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 18%, #000 84%, transparent 98%)",
  WebkitMaskComposite: "source-in",
} as const;

export function HeritageSection() {
  return (
    <section
      id="heritage"
      aria-labelledby="heritage-title"
      className="relative scroll-mt-16 overflow-x-clip bg-[#000000] py-24 text-foreground md:py-32"
    >
      <RevealOnScroll className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12">
        {/* Compact section heading matching Vantage Classics typography */}
        <header className="mb-12 flex flex-col justify-between gap-5 md:mb-16 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-silver/75">
              THE VANTAGE ARCHIVE <span className="mx-2 text-muted-foreground">/</span> EST. 1968
            </p>
            <h2
              id="heritage-title"
              className="text-3xl leading-[1.08] font-light uppercase text-foreground sm:text-4xl md:text-5xl"
            >
              Three pillars of{" "}
              <span className="font-serif font-normal normal-case italic text-silver">
                automotive legacy.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-6 text-muted-foreground sm:text-sm">
            Every vehicle in the archive endures through heritage, purpose-built engineering, and
            rare provenance.
          </p>
        </header>

        {/* Three equal-proportion smoked-glass cards */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3 md:gap-5 xl:gap-7">
          {PILLAR_CARDS.map((card) => (
            <a
              key={card.id}
              href={card.href}
              className={`group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-white/[0.10] bg-[rgba(255,255,255,0.045)] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_26px_70px_rgba(0,0,0,0.88)] backdrop-blur-2xl transition-all duration-500 ease-out hover:-translate-y-1 hover:bg-[rgba(255,255,255,0.065)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver ${card.borderHoverClass}`}
            >
              {/* Restrained top specular edge highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: "linear-gradient(150deg, rgba(255,255,255,0.05) 0%, transparent 38%)",
                }}
              />

              {/* Top vehicle photograph frame with subtle tinted dark studio halo + corner badge */}
              <div className="relative p-3 pb-0">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[18px] border border-white/[0.08] bg-[#000000]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10"
                    style={{ background: card.imageTint }}
                  />
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="lazy"
                    className="h-full w-full object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    style={CAR_EDGE_MASK_STYLE}
                  />
                  <span
                    className={`absolute top-3 right-3 z-20 rounded-full border px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.2em] backdrop-blur-md ${card.badgeClass}`}
                  >
                    {card.badge}
                  </span>
                </div>
              </div>

              {/* Card body: Heading + description + dominant specification hierarchy */}
              <div className="relative flex flex-1 flex-col p-6 pt-5 md:p-5 lg:p-7">
                <p className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
                  {card.eyebrow}
                </p>
                <h3 className="mt-2 font-sans text-2xl font-semibold uppercase tracking-[0.04em] text-foreground lg:text-[28px]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-muted-foreground">{card.description}</p>

                {/* Dominant 3-level specification hierarchy */}
                <div className="mt-7 pb-7">
                  {/* Primary hero metric */}
                  <div className="border-t border-white/[0.10] pt-5 pb-6">
                    <span
                      className={`block text-[10px] font-medium uppercase tracking-[0.26em] sm:text-[11px] ${card.labelClass}`}
                    >
                      {card.metrics[0].label}
                    </span>
                    <span
                      className={`mt-1.5 block font-sans text-[48px] leading-[0.95] font-semibold tabular-nums tracking-[-0.03em] sm:text-[54px] md:text-[44px] lg:text-[50px] xl:text-[58px] ${card.valueClass}`}
                    >
                      {card.metrics[0].value}
                    </span>
                    <p className="mt-2.5 text-[13px] leading-5 text-muted-foreground xl:text-[15px]">
                      {card.metrics[0].caption}
                    </p>
                  </div>

                  {/* Secondary bold metrics */}
                  <div className="grid grid-cols-2 gap-5 border-t border-white/[0.10] pt-5 md:grid-cols-1 md:gap-5 lg:grid-cols-2 lg:gap-4">
                    {card.metrics.slice(1).map((metric) => (
                      <div key={`${card.id}-${metric.label}`} className="min-w-0">
                        <span
                          className={`block text-[10px] font-medium uppercase tracking-[0.24em] ${card.labelClass}`}
                        >
                          {metric.label}
                        </span>
                        <span
                          className={`mt-1.5 block font-sans text-[38px] leading-[0.98] font-semibold tabular-nums tracking-[-0.025em] sm:text-[42px] md:text-[38px] lg:text-[38px] xl:text-[46px] ${card.valueClass}`}
                        >
                          {metric.value}
                        </span>
                        <p className="mt-2 text-[13px] leading-5 text-muted-foreground xl:text-sm">
                          {metric.caption}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom vehicle identifier & action row */}
                <div className="mt-auto flex items-end justify-between gap-3 border-t border-white/[0.08] pt-5">
                  <div className="mt-1 min-w-0">
                    <p className="truncate font-serif text-lg italic text-foreground lg:text-xl">
                      {card.modelName}
                    </p>
                    <p className="mt-0.5 truncate text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                      {card.originLabel}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-2 text-[9px] uppercase tracking-[0.22em] text-foreground transition-colors duration-300 group-hover:border-white/35 group-hover:bg-white/[0.12]">
                    {card.actionLabel}
                    <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </RevealOnScroll>
    </section>
  );
}
