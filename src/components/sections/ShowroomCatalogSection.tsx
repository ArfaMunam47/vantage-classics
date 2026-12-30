import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import collectionCamaro from "@/assets/images/catalog_camaro_ss_void_1798596727539.jpg";
import collectionMustang from "@/assets/collection-mustang.jpg";
import alfa33Studio from "@/assets/images/catalog_alfa_33_1798067631204.jpg";
import bmw507Studio from "@/assets/images/catalog_bmw_507_1798067630075.jpg";
import cobra427Studio from "@/assets/images/catalog_cobra_427_1798067629627.jpg";
import daytonaStudio from "@/assets/images/catalog_ferrari_daytona_1798067631637.jpg";
import ghibliStudio from "@/assets/images/catalog_maserati_ghibli_1798067629212.jpg";
import toyota2000gtStudio from "@/assets/images/catalog_toyota_2000gt_1798067630641.jpg";
import mercedes300slStudio from "@/assets/images/showcase_300sl_1797630259518.jpg";
import porscheRsStudio from "@/assets/images/showcase_911rs_left_1797630277110.jpg";
import corvetteStudio from "@/assets/images/showcase_corvette_1797630259519.jpg";
import db5Studio from "@/assets/images/showcase_db5_void_1797630275620.jpg";
import etypeStudio from "@/assets/images/showcase_etype_void_1797630276815.jpg";
import gt40Studio from "@/assets/images/showcase_gt40_1797630258117.jpg";
import lussoStudio from "@/assets/images/showcase_lusso_void_1797630278125.jpg";
import miuraStudio from "@/assets/images/showcase_miura_1797630257459.jpg";
import { RevealOnScroll } from "./RevealOnScroll";

interface CatalogVehicle {
  readonly id: string;
  readonly name: string;
  readonly maker: string;
  readonly year: string;
  readonly category: string;
  readonly origin: string;
  readonly description: string;
  readonly image: string;
  readonly alt: string;
  readonly targetHref: "#collection" | "#showcase" | "#experience" | "#contact";
  readonly targetLabel: string;
  readonly softenEdges?: boolean;
}

interface FeaturedVehicle extends CatalogVehicle {
  readonly generation: string;
  readonly cardSurface: string;
  readonly borderClass: string;
  readonly floorGlow: string;
  readonly labelColor: string;
  readonly flipX?: boolean;
}

const POPULAR_VEHICLES: readonly FeaturedVehicle[] = [
  {
    id: "popular-cobra-427",
    name: "Shelby Cobra 427",
    maker: "Shelby American",
    generation: "427 S/C · Roadster",
    year: "1965",
    category: "Featured Icon",
    origin: "Los Angeles · USA",
    description:
      "Hand-formed alloy bodywork draped over wide side pipes and spoked knock-off wheels—raw mid-sixties presence in its purest open-top form.",
    image: cobra427Studio,
    alt: "Deep wine-burgundy 1965 Shelby Cobra 427 S/C roadster in side profile",
    targetHref: "#contact",
    targetLabel: "Enquire Privately",
    cardSurface:
      "linear-gradient(155deg, rgba(88, 24, 38, 0.56) 0%, rgba(28, 10, 15, 0.88) 54%, rgba(8, 5, 7, 0.96) 100%)",
    borderClass: "border-[#9c4c5c]/28 hover:border-[#c97686]/55",
    floorGlow:
      "radial-gradient(ellipse 68% 44% at 50% 62%, rgba(168, 52, 76, 0.28), transparent 72%)",
    labelColor: "text-[#dfa4b0]",
  },
  {
    id: "popular-bmw-507",
    name: "BMW 507 Roadster",
    maker: "BMW",
    generation: "Series II · Grand Tourer",
    year: "1957",
    category: "Collector Selection",
    origin: "Munich · Germany",
    description:
      "Effortless sweeping fenders, sculpted chrome gills, and crisp steel-blue paintwork widely revered as one of the finest roadsters ever penned.",
    image: bmw507Studio,
    alt: "Cool silver-blue 1957 BMW 507 roadster in side profile",
    targetHref: "#contact",
    targetLabel: "Enquire Privately",
    cardSurface:
      "linear-gradient(155deg, rgba(46, 68, 92, 0.54) 0%, rgba(16, 23, 32, 0.88) 54%, rgba(6, 9, 13, 0.96) 100%)",
    borderClass: "border-[#6e8cad]/28 hover:border-[#9eb9d6]/55",
    floorGlow:
      "radial-gradient(ellipse 68% 44% at 50% 62%, rgba(114, 152, 194, 0.26), transparent 72%)",
    labelColor: "text-[#b2cce6]",
  },
  {
    id: "popular-maserati-ghibli",
    name: "Maserati Ghibli",
    maker: "Maserati",
    generation: "4.7 · Fastback Coupé",
    year: "1969",
    category: "Archive Highlight",
    origin: "Modena · Italy",
    description:
      "Razor-clean wedge proportions finished in graphite charcoal over warm champagne wire wheels—quintessential Italian grand touring drama.",
    image: ghibliStudio,
    alt: "Dark graphite charcoal 1969 Maserati Ghibli 4.7 fastback coupe in side profile",
    targetHref: "#contact",
    targetLabel: "Enquire Privately",
    cardSurface:
      "linear-gradient(155deg, rgba(66, 54, 40, 0.52) 0%, rgba(22, 18, 14, 0.88) 54%, rgba(8, 7, 6, 0.96) 100%)",
    borderClass: "border-[#a68c6a]/28 hover:border-[#d1b792]/55",
    floorGlow:
      "radial-gradient(ellipse 68% 44% at 50% 62%, rgba(178, 146, 98, 0.22), transparent 72%)",
    labelColor: "text-[#dec8a6]",
    flipX: true,
  },
];

const COLLECTION_VEHICLES: readonly CatalogVehicle[] = [
  {
    id: "col-mustang-fastback",
    name: "Mustang Fastback",
    maker: "Ford",
    year: "1968",
    category: "Fastback",
    origin: "Dearborn · USA",
    description: "Long hood, sloped roofline, and unmistakable American grand-touring posture.",
    image: collectionMustang,
    alt: "Black 1968 Ford Mustang Fastback in a dark studio",
    targetHref: "#experience",
    targetLabel: "Open Configurator",
    softenEdges: true,
  },
  {
    id: "col-mercedes-300sl",
    name: "300 SL Gullwing",
    maker: "Mercedes-Benz",
    year: "1955",
    category: "Grand Tourer",
    origin: "Stuttgart · Germany",
    description:
      "Tubular spaceframe engineering clothed in one of motoring's most sculptural silhouettes.",
    image: mercedes300slStudio,
    alt: "Silver 1955 Mercedes-Benz 300 SL Gullwing in side profile",
    targetHref: "#showcase",
    targetLabel: "View in Gallery",
  },
  {
    id: "col-aston-db5",
    name: "Aston Martin DB5",
    maker: "Aston Martin",
    year: "1964",
    category: "Grand Tourer",
    origin: "Newport Pagnell · UK",
    description:
      "Coachbuilt British elegance uniting poise, balanced proportion, and quiet authority.",
    image: db5Studio,
    alt: "Silver 1964 Aston Martin DB5 in side profile",
    targetHref: "#showcase",
    targetLabel: "View in Gallery",
  },
  {
    id: "col-ferrari-lusso",
    name: "250 GT Lusso",
    maker: "Ferrari",
    year: "1963",
    category: "Berlinetta",
    origin: "Maranello · Italy",
    description:
      "Delicate glasshouse lines over the final road-going evolution of the 250 GT chassis.",
    image: lussoStudio,
    alt: "Obsidian black 1963 Ferrari 250 GT Lusso in side profile",
    targetHref: "#experience",
    targetLabel: "Open Configurator",
  },
  {
    id: "col-lamborghini-miura",
    name: "Miura P400 S",
    maker: "Lamborghini",
    year: "1969",
    category: "Mid-Engine",
    origin: "Sant'Agata · Italy",
    description:
      "Low-slung curves that redefined exotic proportions and mid-engine design forever.",
    image: miuraStudio,
    alt: "Classic 1969 Lamborghini Miura P400 S in side profile",
    targetHref: "#showcase",
    targetLabel: "View in Gallery",
  },
  {
    id: "col-porsche-911rs",
    name: "911 Carrera RS",
    maker: "Porsche",
    year: "1973",
    category: "Homologation",
    origin: "Stuttgart · Germany",
    description: "Lightweight air-cooled clarity anchored by the iconic ducktail silhouette.",
    image: porscheRsStudio,
    alt: "Classic 1973 Porsche 911 Carrera RS 2.7 in side profile",
    targetHref: "#experience",
    targetLabel: "Open Configurator",
  },
  {
    id: "col-ford-gt40",
    name: "Ford GT40 Mk II",
    maker: "Ford",
    year: "1966",
    category: "Endurance",
    origin: "Dearborn / Slough",
    description:
      "Purpose-built around a forty-inch roofline to master twenty-four-hour endurance racing.",
    image: gt40Studio,
    alt: "Midnight slate 1966 Ford GT40 Mk II in side profile",
    targetHref: "#showcase",
    targetLabel: "View in Gallery",
  },
  {
    id: "col-jaguar-etype",
    name: "Jaguar E-Type",
    maker: "Jaguar",
    year: "1961",
    category: "Series 1 Coupé",
    origin: "Coventry · UK",
    description: "Unending bonnet lines and delicate chrome trim crafted for pure visual harmony.",
    image: etypeStudio,
    alt: "Classic 1961 Jaguar E-Type Series 1 coupe in side profile",
    targetHref: "#showcase",
    targetLabel: "View in Gallery",
  },
  {
    id: "col-chevrolet-corvette",
    name: "Corvette Sting Ray",
    maker: "Chevrolet",
    year: "1963",
    category: "Split-Window",
    origin: "Detroit · USA",
    description: "Sharp perimeter creases and a tapered tail that ushered in a bold American era.",
    image: corvetteStudio,
    alt: "Classic 1963 Chevrolet Corvette Sting Ray in side profile",
    targetHref: "#showcase",
    targetLabel: "View in Gallery",
  },
  {
    id: "col-camaro-ss",
    name: "Camaro SS",
    maker: "Chevrolet",
    year: "1967",
    category: "Muscle Coupé",
    origin: "Detroit · USA",
    description:
      "A first-generation American coupé defined by its crisp stance and taut proportions.",
    image: collectionCamaro,
    alt: "Deep burgundy 1967 Chevrolet Camaro SS coupe in side profile on pure black",
    targetHref: "#collection",
    targetLabel: "View in Collection",
  },
  {
    id: "col-shelby-cobra",
    name: "Shelby Cobra 427",
    maker: "Shelby American",
    year: "1965",
    category: "Roadster",
    origin: "Los Angeles · USA",
    description: "Flared alloy wings, side exhausts, and stripped-back roadster authenticity.",
    image: cobra427Studio,
    alt: "Deep burgundy 1965 Shelby Cobra 427 S/C in side profile",
    targetHref: "#contact",
    targetLabel: "Enquire Privately",
  },
  {
    id: "col-bmw-507",
    name: "BMW 507",
    maker: "BMW",
    year: "1957",
    category: "Roadster",
    origin: "Munich · Germany",
    description: "Sweeping aluminum bodywork balanced by understated period brightwork.",
    image: bmw507Studio,
    alt: "Silver-blue 1957 BMW 507 roadster in side profile",
    targetHref: "#contact",
    targetLabel: "Enquire Privately",
  },
  {
    id: "col-maserati-ghibli",
    name: "Maserati Ghibli",
    maker: "Maserati",
    year: "1969",
    category: "Grand Tourer",
    origin: "Modena · Italy",
    description: "Chiseled fastback lines paired with slender glasshouse glazing and wire wheels.",
    image: ghibliStudio,
    alt: "Charcoal 1969 Maserati Ghibli 4.7 in side profile",
    targetHref: "#contact",
    targetLabel: "Enquire Privately",
  },
  {
    id: "col-toyota-2000gt",
    name: "Toyota 2000GT",
    maker: "Toyota",
    year: "1967",
    category: "Fastback Coupé",
    origin: "Iwata · Japan",
    description:
      "Fluid long-hood grand tourer sculpted with restrained precision and poised detail.",
    image: toyota2000gtStudio,
    alt: "Pearl-ivory 1967 Toyota 2000GT coupe in side profile",
    targetHref: "#contact",
    targetLabel: "Enquire Privately",
  },
  {
    id: "col-alfa-33",
    name: "Alfa 33 Stradale",
    maker: "Alfa Romeo",
    year: "1968",
    category: "Sport Prototype",
    origin: "Milan · Italy",
    description:
      "Curved canopy glass and racing-derived bodywork shaped into automotive sculpture.",
    image: alfa33Studio,
    alt: "Crimson-red 1968 Alfa Romeo 33 Stradale in side profile",
    targetHref: "#contact",
    targetLabel: "Enquire Privately",
  },
  {
    id: "col-ferrari-daytona",
    name: "365 GTB/4 Daytona",
    maker: "Ferrari",
    year: "1971",
    category: "Grand Tourer",
    origin: "Maranello · Italy",
    description:
      "Wedge-nose poise and clean fastback sweep representing the height of V12 touring.",
    image: daytonaStudio,
    alt: "Midnight slate-blue 1971 Ferrari 365 GTB/4 Daytona in side profile",
    targetHref: "#contact",
    targetLabel: "Enquire Privately",
  },
];

const PURE_BLACK_BLEND_MASK = {
  mixBlendMode: "lighten",
  WebkitMaskImage:
    "radial-gradient(ellipse 92% 86% at 50% 54%, #000 62%, rgba(0,0,0,0.45) 86%, transparent 100%)",
  maskImage:
    "radial-gradient(ellipse 92% 86% at 50% 54%, #000 62%, rgba(0,0,0,0.45) 86%, transparent 100%)",
} as const;

interface CollectionAccent {
  readonly rim: string;
  readonly glint: string;
}

const DEFAULT_COLLECTION_ACCENT: CollectionAccent = {
  rim: "188, 198, 212",
  glint: "238, 242, 248",
};

const COLLECTION_CARD_ACCENTS: Record<string, CollectionAccent> = {
  "col-mustang-fastback": { rim: "188, 198, 212", glint: "238, 242, 248" },
  "col-mercedes-300sl": { rim: "204, 212, 224", glint: "244, 247, 252" },
  "col-aston-db5": { rim: "198, 196, 186", glint: "238, 236, 226" },
  "col-ferrari-lusso": { rim: "164, 170, 180", glint: "222, 228, 236" },
  "col-lamborghini-miura": { rim: "176, 184, 194", glint: "226, 232, 240" },
  "col-porsche-911rs": { rim: "166, 176, 188", glint: "220, 228, 238" },
  "col-ford-gt40": { rim: "132, 152, 174", glint: "198, 212, 228" },
  "col-jaguar-etype": { rim: "178, 184, 192", glint: "228, 232, 238" },
  "col-chevrolet-corvette": { rim: "206, 212, 220", glint: "246, 248, 252" },
  "col-camaro-ss": { rim: "178, 74, 86", glint: "228, 146, 154" },
  "col-shelby-cobra": { rim: "182, 70, 90", glint: "232, 146, 160" },
  "col-bmw-507": { rim: "146, 178, 208", glint: "208, 228, 246" },
  "col-maserati-ghibli": { rim: "188, 168, 136", glint: "234, 218, 192" },
  "col-toyota-2000gt": { rim: "212, 196, 164", glint: "246, 236, 214" },
  "col-alfa-33": { rim: "196, 72, 76", glint: "240, 148, 146" },
  "col-ferrari-daytona": { rim: "118, 154, 194", glint: "188, 214, 240" },
};

const COLLECTION_PROFILE_VERTICAL_MASK = {
  mixBlendMode: "lighten",
  WebkitMaskImage:
    "linear-gradient(to bottom, transparent 0%, #000 9%, #000 73%, rgba(0,0,0,0.35) 78%, transparent 83%)",
  maskImage:
    "linear-gradient(to bottom, transparent 0%, #000 9%, #000 73%, rgba(0,0,0,0.35) 78%, transparent 83%)",
} as const;

const COLLECTION_STUDIO_VERTICAL_MASK = {
  mixBlendMode: "lighten",
  WebkitMaskImage:
    "linear-gradient(to bottom, transparent 0%, #000 10%, #000 71%, rgba(0,0,0,0.35) 76%, transparent 81%)",
  maskImage:
    "linear-gradient(to bottom, transparent 0%, #000 10%, #000 71%, rgba(0,0,0,0.35) 76%, transparent 81%)",
} as const;

const COLLECTION_PROFILE_HORIZONTAL_MASK = {
  WebkitMaskImage: "linear-gradient(to right, transparent 0%, #000 5%, #000 95%, transparent 100%)",
  maskImage: "linear-gradient(to right, transparent 0%, #000 5%, #000 95%, transparent 100%)",
} as const;

const COLLECTION_STUDIO_RADIAL_MASK = {
  WebkitMaskImage:
    "radial-gradient(ellipse 84% 92% at 50% 44%, #000 52%, rgba(0,0,0,0.32) 78%, transparent 95%)",
  maskImage:
    "radial-gradient(ellipse 84% 92% at 50% 44%, #000 52%, rgba(0,0,0,0.32) 78%, transparent 95%)",
} as const;

const UNIFORM_COLLECTION_SHADOW_POOL = {
  background:
    "radial-gradient(ellipse 46% 52% at 50% 50%, rgba(204, 214, 228, 0.16) 0%, rgba(138, 148, 166, 0.075) 42%, rgba(62, 68, 78, 0.025) 70%, transparent 100%)",
  filter: "blur(5px)",
} as const;

const UNIFORM_COLLECTION_CONTACT_SHADOW = {
  background:
    "radial-gradient(ellipse 48% 50% at 50% 50%, rgba(0, 0, 0, 0.88) 0%, rgba(0, 0, 0, 0.44) 50%, transparent 100%)",
  filter: "blur(2px)",
} as const;

export function ShowroomCatalogSection() {
  const [selectedVehicle, setSelectedVehicle] = useState<CatalogVehicle | null>(null);

  useEffect(() => {
    if (!selectedVehicle) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedVehicle(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedVehicle]);

  return (
    <section
      id="our-collection"
      aria-labelledby="dream-title"
      className="relative isolate scroll-mt-16 overflow-x-clip bg-[#000000] py-24 text-foreground md:py-32"
    >
      {/* Subtle metallic divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.14) 50%, transparent 100%)",
        }}
      />

      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* MAIN INTRODUCTION */}
        <RevealOnScroll className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-3xl">
            <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-silver/75">
              The Collection
            </p>
            <h2
              id="dream-title"
              className="mt-4 text-[clamp(2.4rem,5.2vw,4.5rem)] font-light uppercase leading-[1.03] tracking-[0.015em] text-foreground [text-wrap:balance]"
            >
              Drive the Car{" "}
              <span className="block font-serif text-[1.12em] font-normal normal-case italic text-silver">
                of Your Dreams
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-[14px] leading-[1.75] text-muted-foreground sm:text-[15px]">
              Discover an exceptional collection of automotive icons, timeless classics and
              extraordinary machines.
            </p>
          </div>

          {/* Right-side refined navigation controls */}
          <div className="flex shrink-0 flex-col items-start lg:items-end lg:pb-1">
            <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-silver/60">
              <span aria-hidden="true" className="h-px w-7 bg-white/25" />
              <span>The Classic Collection</span>
            </div>

            <div className="mt-4 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-5">
              <a
                href="#collection"
                className="group/explore inline-flex min-h-[44px] items-center justify-center gap-2.5 whitespace-nowrap rounded-sm border border-white/25 bg-transparent px-6 py-2.5 text-[10.5px] font-medium uppercase tracking-[0.22em] text-foreground transition-[border-color,background-color,color] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-silver/70 hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver motion-reduce:transition-none"
              >
                <span>Explore Collection</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-silver/85 transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/explore:-translate-y-0.5 group-hover/explore:translate-x-0.5 group-hover/explore:text-white motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#complete-archive"
                className="group/all inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap border-b border-white/22 px-1 py-2 text-[10.5px] font-medium uppercase tracking-[0.22em] text-foreground/78 transition-[border-color,color] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-silver/75 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver motion-reduce:transition-none"
              >
                <span>View All Vehicles</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-silver/70 transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/all:-translate-y-0.5 group-hover/all:translate-x-0.5 group-hover/all:text-silver motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </RevealOnScroll>

        {/* PART 1: POPULAR CARS — 3 COLOR-ACCENTED SHOWROOM CARDS */}
        <div className="mt-16 md:mt-20">
          <RevealOnScroll className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-sans text-2xl font-medium tracking-[0.01em] text-foreground sm:text-[28px]">
                Popular Cars
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Explore the vehicles capturing attention across our collection.
              </p>
            </div>
            <p className="text-[10px] uppercase tracking-[0.26em] text-silver/65 tabular-nums">
              03 Featured Icons
            </p>
          </RevealOnScroll>

          <div className="mt-8 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
            {POPULAR_VEHICLES.map((car) => (
              <article
                key={car.id}
                className={`group relative flex h-full flex-col overflow-hidden rounded-[22px] border p-6 transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 motion-reduce:transition-none sm:p-7 ${car.borderClass}`}
                style={{ background: car.cardSurface }}
              >
                {/* Soft inner ambient rim light */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "linear-gradient(150deg, rgba(255,255,255,0.08) 0%, transparent 42%)",
                  }}
                />

                {/* Top quiet metadata row (zero pills) */}
                <div className="relative z-10 flex items-center justify-between gap-3 text-[10px] uppercase tracking-[0.24em]">
                  <span className={car.labelColor}>{car.category}</span>
                  <span className="text-foreground/55 tabular-nums">{car.year}</span>
                </div>

                {/* Isolated floating studio vehicle — pure black dissolves cleanly over tinted card */}
                <div className="relative z-10 my-5 aspect-[16/9] w-full overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{ background: car.floorGlow }}
                  />
                  <div className={`relative h-full w-full ${car.flipX ? "-scale-x-100" : ""}`}>
                    <img
                      src={car.image}
                      alt={car.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      style={PURE_BLACK_BLEND_MASK}
                    />
                  </div>
                </div>

                {/* Vehicle identity & details */}
                <div className="relative z-10 flex flex-1 flex-col">
                  <h4 className="font-serif text-[28px] font-normal leading-tight text-foreground transition-colors duration-200 group-hover:text-white">
                    {car.name}
                  </h4>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-silver/70">
                    {car.maker} <span className="mx-1.5 text-white/25">·</span> {car.generation}
                  </p>
                  <p className="mt-3.5 text-[13px] leading-[1.68] text-foreground/72">
                    {car.description}
                  </p>

                  <div className="mt-auto border-t border-white/[0.12] pt-5">
                    <button
                      type="button"
                      onClick={() => setSelectedVehicle(car)}
                      className="group/btn inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-[10px] font-medium uppercase tracking-[0.26em] text-foreground transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
                    >
                      <span>View Details</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-silver transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 motion-reduce:transition-none"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Hairline bridge into the 4x4 catalog */}
        <div
          aria-hidden="true"
          className="my-20 h-px w-full md:my-24"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.06) 70%, transparent 100%)",
          }}
        />

        {/* PART 2: OUR COLLECTION — 4-COLUMN × 4-ROW (16 VEHICLES) */}
        <div id="complete-archive" className="scroll-mt-20">
          <RevealOnScroll className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-silver/70">
                Complete Archive <span className="mx-2 text-white/25">/</span> 16 Classics
              </p>
              <h3 className="mt-3 text-[clamp(2rem,3.8vw,3.3rem)] font-light uppercase leading-[1.04] tracking-[0.03em] text-foreground">
                Our{" "}
                <span className="font-serif text-[1.1em] font-normal normal-case italic text-silver">
                  Collection
                </span>
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
                Every automobile has a story. Discover the icons that define automotive excellence.
              </p>
            </div>
          </RevealOnScroll>

          {/* 4 columns × 4 rows on desktop */}
          <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-14">
            {COLLECTION_VEHICLES.map((vehicle) => {
              const accent = COLLECTION_CARD_ACCENTS[vehicle.id] ?? DEFAULT_COLLECTION_ACCENT;
              return (
                <article
                  key={vehicle.id}
                  className="group relative flex flex-col rounded-2xl p-[1px]"
                  style={{
                    background: `radial-gradient(62% 28% at 50% 0%, rgba(${accent.glint}, 0.88) 0%, rgba(${accent.rim}, 0.38) 54%, transparent 100%), linear-gradient(180deg, rgba(${accent.rim}, 0.44) 0%, rgba(${accent.rim}, 0.16) 50%, rgba(${accent.rim}, 0.24) 100%)`,
                    boxShadow: `0 0 0 0 rgba(${accent.rim}, 0), 0 10px 28px -18px rgba(${accent.rim}, 0.35)`,
                  }}
                >
                  {/* Hover-intensified metallic rim gradient */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 motion-reduce:transition-none"
                    style={{
                      background: `radial-gradient(68% 34% at 50% 0%, rgba(${accent.glint}, 1) 0%, rgba(${accent.rim}, 0.64) 56%, transparent 100%), linear-gradient(180deg, rgba(${accent.rim}, 0.7) 0%, rgba(${accent.rim}, 0.32) 50%, rgba(${accent.rim}, 0.42) 100%)`,
                    }}
                  />

                  {/* Subtle controlled outer ambient glow (resting + hover intensification) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-45 transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 motion-reduce:transition-none"
                    style={{
                      boxShadow: `0 0 18px -4px rgba(${accent.rim}, 0.32), 0 0 36px -10px rgba(${accent.rim}, 0.22)`,
                    }}
                  />

                  {/* Pure black interior card surface */}
                  <div className="relative z-10 flex h-full flex-col overflow-hidden rounded-[15px] bg-[#000000] p-4">
                    {/* Symmetrical top-centre border metallic highlight & soft reflection spill */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-0 h-[1.5px] w-[42%] max-w-[136px] -translate-x-1/2 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-[54%] motion-reduce:transition-none"
                      style={{
                        background: `linear-gradient(90deg, transparent 0%, rgba(${accent.glint}, 0.96) 50%, transparent 100%)`,
                        boxShadow: `0 0 10px rgba(${accent.rim}, 0.58), 0 0 22px rgba(${accent.rim}, 0.28)`,
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-0 h-16 w-[66%] -translate-x-1/2 opacity-75 transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 motion-reduce:transition-none"
                      style={{
                        background: `radial-gradient(ellipse 68% 100% at 50% 0%, rgba(${accent.rim}, 0.14) 0%, rgba(${accent.rim}, 0.04) 48%, transparent 100%)`,
                      }}
                    />

                    {/* Uniform pure black studio vehicle stage with consistent diffused shadow */}
                    <button
                      type="button"
                      onClick={() => setSelectedVehicle(vehicle)}
                      aria-label={`View details for ${vehicle.year} ${vehicle.maker} ${vehicle.name}`}
                      className="relative flex aspect-[16/10] w-full cursor-pointer items-center justify-center overflow-hidden bg-[#000000] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
                    >
                      {/* Shared diffused studio floor pool beneath every vehicle */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-[3%] bottom-[14%] z-0 h-[22%]"
                        style={UNIFORM_COLLECTION_SHADOW_POOL}
                      />

                      {/* Vehicle image blended cleanly with raw-photo floor erased */}
                      <div
                        className="relative z-[1] h-full w-full"
                        style={
                          vehicle.softenEdges
                            ? COLLECTION_STUDIO_VERTICAL_MASK
                            : COLLECTION_PROFILE_VERTICAL_MASK
                        }
                      >
                        <img
                          src={vehicle.image}
                          alt={vehicle.alt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain object-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                          style={
                            vehicle.softenEdges
                              ? COLLECTION_STUDIO_RADIAL_MASK
                              : COLLECTION_PROFILE_HORIZONTAL_MASK
                          }
                        />
                      </div>

                      {/* Shared soft contact shadow grounding every vehicle's tires */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-[12%] bottom-[25%] z-[2] h-[6%]"
                        style={UNIFORM_COLLECTION_CONTACT_SHADOW}
                      />
                    </button>

                    {/* Minimal editorial caption directly beneath each floating vehicle */}
                    <div
                      className="mt-3 flex flex-1 flex-col border-t pt-3.5 transition-colors duration-300"
                      style={{ borderColor: `rgba(${accent.rim}, 0.16)` }}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <h4 className="truncate font-sans text-[15px] font-medium tracking-[0.01em] text-foreground/92 transition-colors duration-200 group-hover:text-white">
                          {vehicle.name}
                        </h4>
                        <span className="shrink-0 text-[10px] tracking-[0.18em] text-silver/70 tabular-nums">
                          {vehicle.year}
                        </span>
                      </div>

                      <p className="mt-1 truncate text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                        {vehicle.category} <span className="mx-1 text-white/20">·</span>{" "}
                        {vehicle.maker}
                      </p>

                      <div className="mt-3">
                        <button
                          type="button"
                          onClick={() => setSelectedVehicle(vehicle)}
                          className="group/link inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-foreground/72 transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
                        >
                          <span>View Details</span>
                          <ArrowUpRight
                            className="h-3 w-3 text-silver/80 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transition-none"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive vehicle preview dialog */}
      {selectedVehicle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="catalog-vehicle-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/84 p-4 backdrop-blur-md"
          onClick={() => setSelectedVehicle(null)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-white/[0.15] bg-[rgba(11,12,16,0.95)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_32px_90px_rgba(0,0,0,0.92)] backdrop-blur-2xl sm:p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-silver/75">
                  {selectedVehicle.maker} <span className="mx-1.5 text-white/25">/</span>{" "}
                  {selectedVehicle.year}
                </p>
                <h3
                  id="catalog-vehicle-title"
                  className="mt-1 font-serif text-3xl font-normal italic text-foreground"
                >
                  {selectedVehicle.name}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close vehicle details"
                onClick={() => setSelectedVehicle(null)}
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/14 text-muted-foreground transition-colors hover:border-white/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative my-5 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#000000]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[3%] bottom-[12%] z-0 h-[22%]"
                style={UNIFORM_COLLECTION_SHADOW_POOL}
              />
              <div
                className="relative z-[1] h-full w-full"
                style={
                  selectedVehicle.softenEdges
                    ? COLLECTION_STUDIO_VERTICAL_MASK
                    : COLLECTION_PROFILE_VERTICAL_MASK
                }
              >
                <img
                  src={selectedVehicle.image}
                  alt={selectedVehicle.alt}
                  className="h-full w-full object-contain object-center"
                  style={
                    selectedVehicle.softenEdges
                      ? COLLECTION_STUDIO_RADIAL_MASK
                      : COLLECTION_PROFILE_HORIZONTAL_MASK
                  }
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[12%] bottom-[23%] z-[2] h-[6%]"
                style={UNIFORM_COLLECTION_CONTACT_SHADOW}
              />
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] uppercase tracking-[0.24em] text-silver/75">
              <span>{selectedVehicle.category}</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span>{selectedVehicle.origin}</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {selectedVehicle.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] pt-5">
              <a
                href="#contact"
                onClick={() => setSelectedVehicle(null)}
                className="inline-flex min-h-[42px] items-center rounded-full border border-white/18 bg-white/[0.04] px-5 py-2 text-[10px] uppercase tracking-[0.24em] text-foreground transition-colors hover:border-silver/50 hover:bg-white/[0.1]"
              >
                Enquire
              </a>
              <a
                href={selectedVehicle.targetHref}
                onClick={() => setSelectedVehicle(null)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-foreground px-6 py-2 text-[10px] font-medium uppercase tracking-[0.24em] text-background transition-colors hover:bg-silver"
              >
                <span>{selectedVehicle.targetLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
