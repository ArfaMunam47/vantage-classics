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
  readonly eyebrowClass: string;
  readonly actionAccentClass: string;
  readonly rimRgb: string;
  readonly glintRgb: string;
  readonly surfaceAtmosphere: string;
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
      "radial-gradient(ellipse 85% 75% at 50% 42%, rgba(56, 134, 100, 0.22) 0%, rgba(18, 42, 32, 0.16) 55%, rgba(0, 0, 0, 0.08) 100%)",
    badgeClass: "border-[#4b9a75]/45 bg-[#0e1f17]/90 text-[#b7e2cc]",
    labelClass: "text-[#79be9c]",
    valueClass: "text-[#ebf6ef]",
    eyebrowClass: "text-[#78bb9a]",
    actionAccentClass:
      "border-[#4b9a75]/42 bg-[#102119]/75 text-[#a9dcc3] group-hover:border-[#6ec29a]/75 group-hover:bg-[#173025]/90 group-hover:text-[#d9f3e6]",
    rimRgb: "58, 138, 102",
    glintRgb: "140, 212, 178",
    surfaceAtmosphere:
      "radial-gradient(ellipse 92% 58% at 50% 0%, rgba(20, 56, 40, 0.34) 0%, rgba(8, 22, 16, 0.18) 52%, rgba(4, 6, 5, 0.96) 100%)",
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
      "radial-gradient(ellipse 85% 75% at 50% 42%, rgba(72, 122, 182, 0.24) 0%, rgba(22, 36, 54, 0.16) 55%, rgba(0, 0, 0, 0.08) 100%)",
    badgeClass: "border-[#5d8ec7]/45 bg-[#111c2b]/90 text-[#c2d8f2]",
    labelClass: "text-[#84aedc]",
    valueClass: "text-[#eaf2fc]",
    eyebrowClass: "text-[#82acd9]",
    actionAccentClass:
      "border-[#5d8ec7]/42 bg-[#121e2e]/75 text-[#b5d0ee] group-hover:border-[#85b4ea]/75 group-hover:bg-[#192b42]/90 group-hover:text-[#e1eefb]",
    rimRgb: "74, 126, 188",
    glintRgb: "152, 196, 240",
    surfaceAtmosphere:
      "radial-gradient(ellipse 92% 58% at 50% 0%, rgba(22, 42, 68, 0.36) 0%, rgba(9, 18, 28, 0.2) 52%, rgba(4, 5, 7, 0.96) 100%)",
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
      "radial-gradient(ellipse 85% 75% at 50% 42%, rgba(184, 106, 62, 0.22) 0%, rgba(52, 28, 16, 0.16) 55%, rgba(0, 0, 0, 0.08) 100%)",
    badgeClass: "border-[#c27747]/45 bg-[#26160d]/90 text-[#edd0b8]",
    labelClass: "text-[#d99d72]",
    valueClass: "text-[#f9efe7]",
    eyebrowClass: "text-[#d69b70]",
    actionAccentClass:
      "border-[#c27747]/42 bg-[#26160d]/75 text-[#e6c3a6] group-hover:border-[#e09866]/75 group-hover:bg-[#361f12]/90 group-hover:text-[#f8e4d2]",
    rimRgb: "184, 106, 62",
    glintRgb: "238, 178, 132",
    surfaceAtmosphere:
      "radial-gradient(ellipse 92% 58% at 50% 0%, rgba(58, 30, 14, 0.34) 0%, rgba(24, 13, 7, 0.18) 52%, rgba(6, 5, 4, 0.96) 100%)",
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

        {/* Three equal-proportion precision-framed cards */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3 md:gap-5 xl:gap-7">
          {PILLAR_CARDS.map((card) => (
            <a
              key={card.id}
              href={card.href}
              className="group relative flex h-full flex-col rounded-[26px] p-[1px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver motion-reduce:transition-none"
              style={{
                background: `radial-gradient(66% 24% at 50% 0%, rgba(${card.glintRgb}, 0.85) 0%, rgba(${card.rimRgb}, 0.38) 56%, transparent 100%), linear-gradient(180deg, rgba(${card.rimRgb}, 0.56) 0%, rgba(${card.rimRgb}, 0.18) 46%, rgba(${card.rimRgb}, 0.32) 100%)`,
                boxShadow: `0 26px 70px rgba(0, 0, 0, 0.88), 0 0 26px -10px rgba(${card.rimRgb}, 0.34)`,
              }}
            >
              {/* Hover-intensified illuminated rim & outer glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 motion-reduce:transition-none"
                style={{
                  background: `radial-gradient(72% 30% at 50% 0%, rgba(${card.glintRgb}, 1) 0%, rgba(${card.rimRgb}, 0.68) 58%, transparent 100%), linear-gradient(180deg, rgba(${card.rimRgb}, 0.82) 0%, rgba(${card.rimRgb}, 0.36) 46%, rgba(${card.rimRgb}, 0.54) 100%)`,
                  boxShadow: `0 0 24px -4px rgba(${card.rimRgb}, 0.42), 0 0 48px -12px rgba(${card.glintRgb}, 0.2)`,
                }}
              />

              {/* Subtle dark colour-tinted inner frame body */}
              <div
                className="relative z-10 flex h-full flex-col overflow-hidden rounded-[25px] bg-[#040404] backdrop-blur-2xl"
                style={{
                  backgroundImage: card.surfaceAtmosphere,
                  boxShadow: `inset 0 1px 0 rgba(${card.glintRgb}, 0.28), inset 0 -1px 0 rgba(${card.rimRgb}, 0.16), inset 1px 0 0 rgba(${card.rimRgb}, 0.12), inset -1px 0 0 rgba(${card.rimRgb}, 0.12)`,
                }}
              >
                {/* Integrated top-centre precision angular notch */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 132 14"
                  className="pointer-events-none absolute left-1/2 top-0 z-30 h-[14px] w-[132px] -translate-x-1/2 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ opacity: 0.92 }}
                >
                  <path d="M0 0 H132 L114 0 L102 10 H30 L18 0 Z" fill="#000000" />
                  <path
                    d="M12 0.75 H18 L30 10.75 H102 L114 0.75 H120"
                    fill="none"
                    stroke={`rgb(${card.rimRgb})`}
                    strokeWidth="1.2"
                  />
                  <line
                    x1="44"
                    y1="10.75"
                    x2="88"
                    y2="10.75"
                    stroke={`rgb(${card.glintRgb})`}
                    strokeWidth="1.4"
                    strokeOpacity="0.9"
                  />
                </svg>

                {/* Symmetrical precision corner accents (same geometry on all 3 cards) */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 36 36"
                  className="pointer-events-none absolute left-0 top-0 z-30 h-9 w-9 opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                >
                  <path
                    d="M1 27 V26 A25 25 0 0 1 26 1 H28"
                    fill="none"
                    stroke={`rgb(${card.glintRgb})`}
                    strokeWidth="1.25"
                  />
                  <path
                    d="M7 22 L12 12 L22 7"
                    fill="none"
                    stroke={`rgb(${card.rimRgb})`}
                    strokeWidth="0.9"
                    strokeOpacity="0.65"
                  />
                </svg>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 36 36"
                  className="pointer-events-none absolute right-0 top-0 z-30 h-9 w-9 -scale-x-100 opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                >
                  <path
                    d="M1 27 V26 A25 25 0 0 1 26 1 H28"
                    fill="none"
                    stroke={`rgb(${card.glintRgb})`}
                    strokeWidth="1.25"
                  />
                  <path
                    d="M7 22 L12 12 L22 7"
                    fill="none"
                    stroke={`rgb(${card.rimRgb})`}
                    strokeWidth="0.9"
                    strokeOpacity="0.65"
                  />
                </svg>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 36 36"
                  className="pointer-events-none absolute bottom-0 left-0 z-30 h-9 w-9 -scale-y-100 opacity-65 transition-opacity duration-500 group-hover:opacity-100"
                >
                  <path
                    d="M1 27 V26 A25 25 0 0 1 26 1 H28"
                    fill="none"
                    stroke={`rgb(${card.glintRgb})`}
                    strokeWidth="1.15"
                  />
                  <path
                    d="M7 22 L12 12 L22 7"
                    fill="none"
                    stroke={`rgb(${card.rimRgb})`}
                    strokeWidth="0.9"
                    strokeOpacity="0.55"
                  />
                </svg>

                {/* Integrated bottom-right angular cut + precision three-stripe accent */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 64 28"
                  className="pointer-events-none absolute bottom-0 right-0 z-30 h-7 w-16 opacity-80 transition-opacity duration-500 group-hover:opacity-100"
                >
                  <path
                    d="M63 1 V2 A25 25 0 0 1 38 27 H26"
                    fill="none"
                    stroke={`rgb(${card.glintRgb})`}
                    strokeWidth="1.2"
                  />
                  <path d="M12 24 L17 17" stroke={`rgba(${card.rimRgb}, 0.45)`} strokeWidth="2" />
                  <path d="M19 24 L24 17" stroke={`rgba(${card.rimRgb}, 0.72)`} strokeWidth="2" />
                  <path d="M26 24 L31 17" stroke={`rgba(${card.glintRgb}, 0.95)`} strokeWidth="2" />
                </svg>

                {/* Subtle symmetrical mid-side metallic reflection ticks */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-[46%] z-30 h-12 w-[1.5px] -translate-y-1/2 opacity-60 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background: `linear-gradient(180deg, transparent 0%, rgba(${card.glintRgb}, 0.85) 50%, transparent 100%)`,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 top-[46%] z-30 h-12 w-[1.5px] -translate-y-1/2 opacity-60 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background: `linear-gradient(180deg, transparent 0%, rgba(${card.glintRgb}, 0.85) 50%, transparent 100%)`,
                  }}
                />

                {/* Restrained top specular edge highlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `radial-gradient(ellipse 68% 36% at 50% 0%, rgba(${card.glintRgb}, 0.08) 0%, transparent 64%)`,
                  }}
                />

                {/* Top vehicle photograph frame with subtle tinted dark studio halo + corner badge */}
                <div className="relative p-3 pb-0">
                  <div
                    className="relative aspect-[16/9] w-full overflow-hidden rounded-[18px] bg-[#000000]"
                    style={{ border: `1px solid rgba(${card.rimRgb}, 0.24)` }}
                  >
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
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="h-px w-5 shrink-0 transition-all duration-300 group-hover:w-7"
                      style={{ backgroundColor: `rgba(${card.glintRgb}, 0.78)` }}
                    />
                    <p
                      className={`text-[10px] font-medium uppercase tracking-[0.28em] ${card.eyebrowClass}`}
                    >
                      {card.eyebrow}
                    </p>
                  </div>
                  <h3 className="mt-2 font-sans text-2xl font-semibold uppercase tracking-[0.04em] text-foreground lg:text-[28px]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                    {card.description}
                  </p>

                  {/* Dominant 3-level specification hierarchy */}
                  <div className="mt-7 pb-7">
                    {/* Primary hero metric */}
                    <div
                      className="border-t pt-5 pb-6"
                      style={{ borderColor: `rgba(${card.rimRgb}, 0.2)` }}
                    >
                      <span
                        className={`block font-sans text-[56px] leading-[0.88] font-bold tabular-nums tracking-[-0.04em] sm:text-[64px] md:text-[50px] lg:text-[58px] xl:text-[68px] ${card.valueClass}`}
                      >
                        {card.metrics[0].value}
                      </span>
                      <span
                        className={`mt-3 block text-[10px] font-medium uppercase tracking-[0.28em] sm:text-[11px] ${card.labelClass}`}
                      >
                        {card.metrics[0].label}
                      </span>
                      <p className="mt-1.5 text-[13px] leading-5 text-muted-foreground/90 xl:text-sm">
                        {card.metrics[0].caption}
                      </p>
                    </div>

                    {/* Secondary bold metrics */}
                    <div
                      className="grid grid-cols-2 gap-5 border-t pt-5 md:grid-cols-1 md:gap-6 lg:grid-cols-2 lg:gap-4"
                      style={{ borderColor: `rgba(${card.rimRgb}, 0.2)` }}
                    >
                      {card.metrics.slice(1).map((metric) => (
                        <div key={`${card.id}-${metric.label}`} className="min-w-0">
                          <span
                            className={`block font-sans text-[44px] leading-[0.9] font-bold tabular-nums tracking-[-0.035em] sm:text-[50px] md:text-[42px] lg:text-[44px] xl:text-[54px] ${card.valueClass}`}
                          >
                            {metric.value}
                          </span>
                          <span
                            className={`mt-2.5 block text-[10px] font-medium uppercase tracking-[0.26em] ${card.labelClass}`}
                          >
                            {metric.label}
                          </span>
                          <p className="mt-1 text-[12px] leading-5 text-muted-foreground/85 xl:text-[13px]">
                            {metric.caption}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom vehicle identifier & action row */}
                  <div
                    className="mt-auto flex items-end justify-between gap-3 border-t pt-5"
                    style={{ borderColor: `rgba(${card.rimRgb}, 0.18)` }}
                  >
                    <div className="mt-1 min-w-0">
                      <p className="truncate font-serif text-lg italic text-foreground lg:text-xl">
                        {card.modelName}
                      </p>
                      <p className="mt-0.5 truncate text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                        {card.originLabel}
                      </p>
                    </div>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-[9px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${card.actionAccentClass}`}
                    >
                      {card.actionLabel}
                      <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </RevealOnScroll>
    </section>
  );
}
