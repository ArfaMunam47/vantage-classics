import collectionCamaro from "@/assets/images/catalog_camaro_ss_void_1798596727539.jpg";
import collectionMustang from "@/assets/collection-mustang.jpg";
import collectionPorsche from "@/assets/collection-porsche.jpg";
import collection300sl from "@/assets/collection-300sl.jpg";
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
import ivoryDb5 from "@/assets/images/showroom_ivory_db5_1798599086921.jpg";
import ivoryLusso from "@/assets/images/showroom_ivory_lusso_1798599088634.jpg";
import ivory911rs from "@/assets/images/showroom_ivory_911rs_1798599087945.jpg";
import ivory300sl from "@/assets/images/showroom_ivory_300sl_1798599089577.jpg";
import ivoryMiura from "@/assets/images/showroom_ivory_miura_1798599089022.jpg";
import ivoryEtype from "@/assets/images/showroom_ivory_etype_1798599089480.jpg";
import ivoryGt40 from "@/assets/images/showroom_ivory_gt40_1798601626294.jpg";
import ivoryCorvette from "@/assets/images/showroom_ivory_corvette_1798601628593.jpg";
import ivoryCamaro from "@/assets/images/showroom_ivory_camaro_1798601628487.jpg";
import ivoryCobra from "@/assets/images/showroom_ivory_cobra_1798601628780.jpg";
import ivoryBmw507 from "@/assets/images/showroom_ivory_bmw507_1798601629045.jpg";
import ivoryGhibli from "@/assets/images/showroom_ivory_ghibli_1798601630162.jpg";
import ivory2000gt from "@/assets/images/showroom_ivory_2000gt_1798673408596.jpg";
import ivoryAlfa33 from "@/assets/images/showroom_ivory_alfa33_1798673410169.jpg";
import ivoryDaytona from "@/assets/images/showroom_ivory_daytona_1798673409249.jpg";

export type StageMode = "3d" | "ivory-studio" | "obsidian-studio";

export interface VehicleDetailStudy {
  readonly id: string;
  readonly label: string;
  readonly image: string;
  readonly alt: string;
  readonly objectPosition?: string;
  readonly scale?: number;
  readonly isIvory?: boolean;
  readonly cropTopSoftbox?: boolean;
}

export interface VehicleSpecs {
  readonly engine: string;
  readonly power?: string;
  readonly transmission?: string;
  readonly layout?: string;
  readonly topSpeed?: string;
  readonly production?: string;
}

export interface VehicleRecord {
  readonly id: string;
  readonly name: string;
  readonly displayModel: string;
  readonly maker: string;
  readonly year: string;
  readonly category: string;
  readonly origin: string;
  readonly stageMode: StageMode;
  readonly modelUrl?: string;
  readonly heroImage: string;
  readonly heroAlt: string;
  readonly profileImage: string;
  readonly profileAlt: string;
  readonly ivoryBgHex?: string;
  readonly cropTopSoftbox?: boolean;
  readonly softenProfileEdges?: boolean;
  readonly defaultPaintId: string;
  readonly defaultWheelId: string;
  readonly description: string;
  readonly history: string;
  readonly engineering: string;
  readonly performance: string;
  readonly provenance: string;
  readonly highlights: readonly string[];
  readonly specs: VehicleSpecs;
  readonly studies: readonly VehicleDetailStudy[];
}

export interface ExteriorFinishOption {
  readonly id: string;
  readonly name: string;
  readonly finishType: string;
  readonly hex: string;
  readonly metalness: number;
  readonly roughness: number;
  readonly clearcoat: number;
  readonly clearcoatRoughness: number;
  readonly note: string;
}

export type WheelDesignId = "wire" | "five-spoke" | "multi-spoke" | "chrome" | "graphite";

export interface WheelStyleOption {
  readonly id: string;
  readonly name: string;
  readonly design: WheelDesignId;
  readonly finishLabel: string;
  readonly note: string;
  readonly rimColor: string;
  readonly spokeColor: string;
  readonly metalness: number;
  readonly roughness: number;
}

export interface DetailOption {
  readonly id: string;
  readonly label: string;
  readonly note: string;
  readonly color: string;
  readonly metalness: number;
  readonly roughness: number;
  readonly swatch: string;
}

export interface InteriorLeatherOption {
  readonly id: string;
  readonly name: string;
  readonly hex: string;
  readonly accentHex: string;
  readonly stitchHex: string;
  readonly roughness: number;
  readonly note: string;
}

export interface InteriorTrimOption {
  readonly id: string;
  readonly name: string;
  readonly hex: string;
  readonly grainHex: string;
  readonly roughness: number;
  readonly metalness: number;
  readonly note: string;
}

export const EXTERIOR_FINISHES: readonly ExteriorFinishOption[] = [
  {
    id: "obsidian-black",
    name: "Obsidian Black",
    finishType: "Gloss Lacquer",
    hex: "#111214",
    metalness: 0.72,
    roughness: 0.24,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    note: "Mirror-deep coachbuilt black engineered to catch studio highlights.",
  },
  {
    id: "british-racing-green",
    name: "British Racing Green",
    finishType: "Heritage Metallic",
    hex: "#133223",
    metalness: 0.68,
    roughness: 0.28,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    note: "Rich motorsport green evoking mid-century endurance paddocks.",
  },
  {
    id: "silver-metallic",
    name: "Silver Metallic",
    finishType: "Liquid Metallic",
    hex: "#b6bcc4",
    metalness: 0.88,
    roughness: 0.24,
    clearcoat: 0.95,
    clearcoatRoughness: 0.09,
    note: "Crisp aluminum-toned silver showcasing every fender crease.",
  },
  {
    id: "champagne-silver",
    name: "Champagne Silver",
    finishType: "Warm Metallic",
    hex: "#c4b69f",
    metalness: 0.82,
    roughness: 0.26,
    clearcoat: 0.96,
    clearcoatRoughness: 0.09,
    note: "Soft brushed champagne undertone tailored for private collections.",
  },
  {
    id: "midnight-blue",
    name: "Midnight Blue",
    finishType: "Deep Metallic",
    hex: "#16243a",
    metalness: 0.74,
    roughness: 0.26,
    clearcoat: 1.0,
    clearcoatRoughness: 0.07,
    note: "Quiet ink-blue depth that shifts toward slate under direct light.",
  },
  {
    id: "burgundy",
    name: "Burgundy",
    finishType: "Oxblood Lacquer",
    hex: "#4a1721",
    metalness: 0.7,
    roughness: 0.27,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    note: "Velvet wine-red finish with restrained dark-crimson warmth.",
  },
  {
    id: "ivory-white",
    name: "Ivory White",
    finishType: "Period Solid",
    hex: "#e7e2d6",
    metalness: 0.14,
    roughness: 0.3,
    clearcoat: 0.9,
    clearcoatRoughness: 0.1,
    note: "Subtle warm parchment white echoing classic touring liveries.",
  },
  {
    id: "deep-graphite",
    name: "Deep Graphite",
    finishType: "Satin Metallic",
    hex: "#32363d",
    metalness: 0.8,
    roughness: 0.3,
    clearcoat: 0.85,
    clearcoatRoughness: 0.14,
    note: "Architectural gunmetal grey balancing taut contrast and restraint.",
  },
];

export const WHEEL_OPTIONS: readonly WheelStyleOption[] = [
  {
    id: "classic-wire",
    name: "Classic Wire Wheels",
    design: "wire",
    finishLabel: "Polished Spoke",
    note: "Delicate radial lacing paired with period center-lock knock-off caps.",
    rimColor: "#d5dae0",
    spokeColor: "#c5cbd4",
    metalness: 0.96,
    roughness: 0.18,
  },
  {
    id: "forged-five-spoke",
    name: "Forged Five-Spoke",
    design: "five-spoke",
    finishLabel: "Brushed Alloy",
    note: "Sculpted five-spoke geometry built for crisp vintage stance.",
    rimColor: "#d2d7de",
    spokeColor: "#25282e",
    metalness: 0.88,
    roughness: 0.28,
  },
  {
    id: "heritage-multi-spoke",
    name: "Heritage Multi-Spoke",
    design: "multi-spoke",
    finishLabel: "Champagne Alloy",
    note: "Twelve-spoke touring lattice with warm brushed silver highlights.",
    rimColor: "#cec7b9",
    spokeColor: "#aea593",
    metalness: 0.86,
    roughness: 0.26,
  },
  {
    id: "polished-chrome",
    name: "Polished Chrome",
    design: "chrome",
    finishLabel: "Mirror Brightwork",
    note: "Full-dish period chrome surface capturing clean showroom reflections.",
    rimColor: "#e4e7ec",
    spokeColor: "#d6dbe2",
    metalness: 1.0,
    roughness: 0.1,
  },
  {
    id: "dark-graphite",
    name: "Dark Graphite",
    design: "graphite",
    finishLabel: "Satin Gunmetal",
    note: "Low-sheen dark alloy contrast emphasizing tire profile and brake clearance.",
    rimColor: "#50555e",
    spokeColor: "#2b2e34",
    metalness: 0.78,
    roughness: 0.36,
  },
];

export const TRIM_FINISH_OPTIONS: readonly DetailOption[] = [
  {
    id: "chrome",
    label: "Chrome Trim",
    note: "Mirror-polished window surrounds, grille, handles, and brightwork.",
    color: "#e2e6ec",
    metalness: 1.0,
    roughness: 0.12,
    swatch: "linear-gradient(135deg, #f3f5f8 0%, #9aa1ab 55%, #e6eaf0 100%)",
  },
  {
    id: "black",
    label: "Black Trim",
    note: "Stealth satin-black anodizing across grille, gaskets, and exterior trim.",
    color: "#1b1d21",
    metalness: 0.48,
    roughness: 0.42,
    swatch: "linear-gradient(135deg, #34373e 0%, #121316 100%)",
  },
  {
    id: "champagne",
    label: "Brushed Champagne",
    note: "Warm muted brass-silver toning inspired by bespoke coachbuilt finishes.",
    color: "#c5b08f",
    metalness: 0.9,
    roughness: 0.24,
    swatch: "linear-gradient(135deg, #e0cfa9 0%, #8f7b5d 60%, #cdb894 100%)",
  },
];

export const MIRROR_FINISH_OPTIONS: readonly DetailOption[] = [
  {
    id: "chrome",
    label: "Chrome",
    note: "Period bullet-style mirrors in polished brightwork.",
    color: "#e2e6ec",
    metalness: 1.0,
    roughness: 0.12,
    swatch: "linear-gradient(135deg, #f4f6f9 0%, #9fa6b2 100%)",
  },
  {
    id: "body",
    label: "Body-Matched",
    note: "Painted mirror housings blended to the chosen exterior finish.",
    color: "#000000",
    metalness: 0.72,
    roughness: 0.26,
    swatch: "linear-gradient(135deg, #6b7280 0%, #374151 100%)",
  },
  {
    id: "satin-black",
    label: "Satin Black",
    note: "Contrast matte-satin racing mirror finish.",
    color: "#1b1d21",
    metalness: 0.35,
    roughness: 0.5,
    swatch: "linear-gradient(135deg, #2d3036 0%, #141518 100%)",
  },
];

export const BUMPER_OPTIONS: readonly {
  readonly id: "chrome" | "body" | "deleted";
  readonly label: string;
  readonly note: string;
}[] = [
  { id: "chrome", label: "Classic Chrome", note: "Original brightwork front and rear bumpers." },
  { id: "body", label: "Body-Matched", note: "Flush monochrome painted bumper blades." },
  { id: "deleted", label: "Bumper Delete", note: "Stripped endurance-inspired silhouette." },
];

export const HEADLIGHT_OPTIONS: readonly {
  readonly id: "halogen" | "xenon";
  readonly label: string;
  readonly note: string;
  readonly lensColor: string;
  readonly emissive: string;
  readonly intensity: number;
}[] = [
  {
    id: "halogen",
    label: "Classic Warm Halogen",
    note: "Soft 3200K period tungsten glow behind fluted glass.",
    lensColor: "#f7dfb6",
    emissive: "#ffb86b",
    intensity: 1.6,
  },
  {
    id: "xenon",
    label: "Clear Daylight Optic",
    note: "Neutral 5600K crystal-clear projector optics.",
    lensColor: "#eef4fb",
    emissive: "#d9e8ff",
    intensity: 1.35,
  },
];

export const INTERIOR_LEATHER_OPTIONS: readonly InteriorLeatherOption[] = [
  {
    id: "black-leather",
    name: "Black Leather",
    hex: "#18191d",
    accentHex: "#2d3038",
    stitchHex: "#6f737d",
    roughness: 0.62,
    note: "Full-grain charcoal aniline hide with tonal double stitching.",
  },
  {
    id: "tan-leather",
    name: "Tan Leather",
    hex: "#8e603b",
    accentHex: "#b07d52",
    stitchHex: "#d6b896",
    roughness: 0.64,
    note: "Warm saddle-brown hide reminiscent of classic grand touring cabins.",
  },
  {
    id: "burgundy-leather",
    name: "Burgundy Leather",
    hex: "#501c24",
    accentHex: "#732c36",
    stitchHex: "#c28c92",
    roughness: 0.6,
    note: "Deep oxblood upholstery with subtle satin patina.",
  },
  {
    id: "cream-leather",
    name: "Cream Leather",
    hex: "#d5cbb9",
    accentHex: "#e6dfd2",
    stitchHex: "#8d8272",
    roughness: 0.68,
    note: "Soft parchment ivory leather pairing warmly with dark bodywork.",
  },
];

export const INTERIOR_TRIM_OPTIONS: readonly InteriorTrimOption[] = [
  {
    id: "classic-wood",
    name: "Classic Wood Trim",
    hex: "#7c4f2b",
    grainHex: "#4d2f17",
    roughness: 0.34,
    metalness: 0.05,
    note: "Lacquered mahogany rim and dashboard veneer.",
  },
  {
    id: "dark-walnut",
    name: "Dark Walnut Trim",
    hex: "#3d291c",
    grainHex: "#21150e",
    roughness: 0.42,
    metalness: 0.05,
    note: "Deep open-pore burled walnut with satin sheen.",
  },
  {
    id: "brushed-obsidian",
    name: "Brushed Obsidian",
    hex: "#26282e",
    grainHex: "#17181c",
    roughness: 0.28,
    metalness: 0.72,
    note: "Dark anodized metallic fascia with restrained sheen.",
  },
];

export const VEHICLE_CATALOG: readonly VehicleRecord[] = [
  {
    id: "col-mustang-fastback",
    name: "Mustang Fastback",
    displayModel: "Mustang Fastback",
    maker: "Ford",
    year: "1968",
    category: "Fastback",
    origin: "Dearborn · USA",
    stageMode: "3d",
    modelUrl: "/models/mustang-fastback.glb",
    heroImage: collectionMustang,
    heroAlt: "1968 Ford Mustang Fastback in studio lighting",
    profileImage: collectionMustang,
    profileAlt: "1968 Ford Mustang Fastback side profile",
    softenProfileEdges: true,
    defaultPaintId: "obsidian-black",
    defaultWheelId: "forged-five-spoke",
    description:
      "Long hood, swept fastback roofline, and unmistakable American grand-touring posture—presented as an interactive 3D studio chassis.",
    history:
      "Introduced as the definitive late-sixties silhouette of the first-generation Mustang, the 1967–1968 Fastback deepened the beltline, widened the track, and turned a pony car into a timeless touring icon.",
    engineering:
      "Unibody steel architecture supporting a long front engine bay, rear live axle geometry, and balanced cockpit placement set low beneath the sloping rear glass.",
    performance:
      "Engineered for effortless highway pace and commanding mid-range torque, paired with four-speed manual or automatic drivetrains in period grand-touring specification.",
    provenance:
      "Interactive 3D asset sourced from our studio collection (1967 Shelby GT500 fastback chassis model, live-reconfigurable in real time inside this showroom).",
    highlights: [
      "Live 360° interactive 3D model with manual pointer & touch orbit",
      "Real-time clearcoat paint, wheel rim, trim, bumper, and interior switching",
      "Swept fastback roofline with sculpted side scoops and recessed tail panel",
      "Period cockpit with steering wheel and cabin detail accessible via Interior view",
    ],
    specs: {
      engine: "Period V8 Fastback Architecture",
      layout: "Front-Engine · Rear-Wheel Drive",
      transmission: "4-Speed Manual (Period Spec)",
    },
    studies: [],
  },
  {
    id: "col-aston-db5",
    name: "Aston Martin DB5",
    displayModel: "DB5",
    maker: "Aston Martin",
    year: "1964",
    category: "Grand Tourer",
    origin: "Newport Pagnell · UK",
    stageMode: "ivory-studio",
    heroImage: ivoryDb5,
    heroAlt: "Silver Birch 1964 Aston Martin DB5 coupe on a warm ivory showroom floor",
    profileImage: db5Studio,
    profileAlt: "1964 Aston Martin DB5 in side profile",
    ivoryBgHex: "#f7f3ea",
    defaultPaintId: "silver-metallic",
    defaultWheelId: "classic-wire",
    description:
      "Hand-formed Touring Superleggera aluminum bodywork paired with the quiet authority of an all-alloy 4.0L straight-six.",
    history:
      "Built in Newport Pagnell between 1963 and 1965, the DB5 refined the grand touring formula established by the DB4, quickly becoming an enduring symbol of understated British coachbuilding.",
    engineering:
      "Lightweight alloy panels draped over a tubular Superleggera frame, crowned by Tadek Marek's DOHC 4.0-liter inline-six breathing through triple SU carburetors.",
    performance:
      "Rated at 282 bhp in standard form with a refined ZF five-speed gearbox, combining calm continental cruising with decisive overtaking pace.",
    provenance:
      "Archival studio presentation showcasing the classic Silver Birch specification with polished chrome wire wheels and period brightwork.",
    highlights: [
      "Superleggera hand-rolled aluminum coachwork",
      "Covered headlamps and signature slatted aluminum grille",
      "Triple-carburetor 4.0L DOHC inline-six engine",
      "Center-lock chrome wire wheels with knock-off spinners",
    ],
    specs: {
      engine: "4.0L Inline-6",
      power: "282 bhp",
      transmission: "5-Speed Manual (ZF)",
      layout: "Front-Engine · Rear-Wheel Drive",
    },
    studies: [
      {
        id: "three-quarter",
        label: "Three-Quarter",
        image: ivoryDb5,
        alt: "1964 Aston Martin DB5 front three-quarter view on ivory floor",
        isIvory: true,
        objectPosition: "50% 56%",
        scale: 1.0,
      },
      {
        id: "profile",
        label: "Side Profile",
        image: db5Studio,
        alt: "1964 Aston Martin DB5 side profile",
        isIvory: false,
        objectPosition: "50% 52%",
        scale: 1.04,
      },
      {
        id: "front-study",
        label: "Front Grille",
        image: ivoryDb5,
        alt: "Close-up of Aston Martin DB5 grille and headlamp",
        isIvory: true,
        objectPosition: "80% 58%",
        scale: 1.65,
      },
      {
        id: "wheel-study",
        label: "Wheel Detail",
        image: ivoryDb5,
        alt: "Close-up of Aston Martin DB5 chrome wire wheel",
        isIvory: true,
        objectPosition: "36% 68%",
        scale: 1.9,
      },
      {
        id: "rear-study",
        label: "Cabin & Rear",
        image: ivoryDb5,
        alt: "Close-up of Aston Martin DB5 glasshouse and roofline",
        isIvory: true,
        objectPosition: "28% 46%",
        scale: 1.55,
      },
    ],
  },
  {
    id: "col-ferrari-lusso",
    name: "250 GT Lusso",
    displayModel: "250 GT Lusso",
    maker: "Ferrari",
    year: "1963",
    category: "Berlinetta",
    origin: "Maranello · Italy",
    stageMode: "ivory-studio",
    heroImage: ivoryLusso,
    heroAlt: "Obsidian black 1963 Ferrari 250 GT Lusso on a warm ivory showroom floor",
    profileImage: lussoStudio,
    profileAlt: "Obsidian black 1963 Ferrari 250 GT Lusso in side profile",
    ivoryBgHex: "#f7f3ea",
    defaultPaintId: "obsidian-black",
    defaultWheelId: "classic-wire",
    description:
      "Delicate glasshouse lines over the final road-going evolution of the legendary 250 GT Colombo V12 chassis.",
    history:
      "Designed by Pininfarina and built by Scaglietti, the Lusso served as the serene, beautifully proportioned swan song for Ferrari's celebrated 250 series road cars.",
    engineering:
      "Steel body with aluminum doors, hood, and trunk lid mounted to a 2,400 mm wheelbase chassis powered by the 3.0-liter Colombo V12.",
    performance:
      "Smooth, free-revving 12-cylinder poise delivering approximately 240 bhp through a four-speed manual transmission.",
    provenance:
      "Presented in deep obsidian lacquer with delicate chrome window frames, bumperettes, and spoked Borrani-style wire wheels.",
    highlights: [
      "Pininfarina fastback silhouette with airy slender pillars",
      "Final road-going 250 GT chassis evolution",
      "3.0L Colombo short-block V12 architecture",
      "Symmetrical recessed instrument binnacle with wood-rimmed wheel",
    ],
    specs: {
      engine: "3.0L V12 (Colombo)",
      power: "240 bhp",
      transmission: "4-Speed Manual",
      layout: "Front-Engine · Rear-Wheel Drive",
    },
    studies: [
      {
        id: "three-quarter",
        label: "Three-Quarter",
        image: ivoryLusso,
        alt: "1963 Ferrari 250 GT Lusso three-quarter view on ivory floor",
        isIvory: true,
        objectPosition: "50% 56%",
        scale: 1.0,
      },
      {
        id: "profile",
        label: "Side Profile",
        image: lussoStudio,
        alt: "1963 Ferrari 250 GT Lusso side profile",
        isIvory: false,
        objectPosition: "50% 52%",
        scale: 1.04,
      },
      {
        id: "front-study",
        label: "Front Nose",
        image: ivoryLusso,
        alt: "Close-up of Ferrari 250 GT Lusso nose and chrome grille",
        isIvory: true,
        objectPosition: "84% 58%",
        scale: 1.68,
      },
      {
        id: "wheel-study",
        label: "Wire Wheels",
        image: ivoryLusso,
        alt: "Close-up of Ferrari 250 GT Lusso chrome wire wheels",
        isIvory: true,
        objectPosition: "48% 68%",
        scale: 1.9,
      },
      {
        id: "rear-study",
        label: "Fastback Line",
        image: ivoryLusso,
        alt: "Close-up of Ferrari 250 GT Lusso roofline",
        isIvory: true,
        objectPosition: "26% 48%",
        scale: 1.55,
      },
    ],
  },
  {
    id: "col-porsche-911rs",
    name: "911 Carrera RS",
    displayModel: "911 Carrera RS",
    maker: "Porsche",
    year: "1973",
    category: "Homologation",
    origin: "Stuttgart · Germany",
    stageMode: "ivory-studio",
    heroImage: ivory911rs,
    heroAlt: "Slate metallic 1973 Porsche 911 Carrera RS 2.7 on a warm ivory showroom floor",
    profileImage: porscheRsStudio,
    profileAlt: "1973 Porsche 911 Carrera RS 2.7 in side profile",
    ivoryBgHex: "#f4f1ea",
    cropTopSoftbox: true,
    defaultPaintId: "deep-graphite",
    defaultWheelId: "forged-five-spoke",
    description:
      "Lightweight air-cooled clarity anchored by the iconic ducktail silhouette and forged five-spoke wheels.",
    history:
      "Created to homologate the 911 for international Group 4 competition, the 1973 Carrera RS 2.7 quickly surpassed its initial 500-car run and became the benchmark classic 911.",
    engineering:
      "Enlarged 2.7-liter air-cooled flat-six with mechanical fuel injection, flared rear arches, front oil-cooler apron, and aerodynamic ducktail spoiler.",
    performance:
      "210 bhp pushing minimal curb weight with sharp throttle immediacy, direct rack-and-pinion feedback, and enduring balance.",
    provenance:
      "Archival studio edition highlighting clean minimal flanks, ducktail decklid, and black-centered forged alloy wheels.",
    highlights: [
      "Iconic wind-tunnel-developed rear ducktail spoiler",
      "Air-cooled 2.7L flat-six with mechanical fuel injection",
      "Black-centered forged five-spoke alloy wheels",
      "Lightweight homologation stance with flared rear wings",
    ],
    specs: {
      engine: "2.7L Flat-6",
      power: "210 bhp",
      transmission: "5-Speed Manual (Type 915)",
      layout: "Rear-Engine · Rear-Wheel Drive",
    },
    studies: [
      {
        id: "three-quarter",
        label: "Three-Quarter",
        image: ivory911rs,
        alt: "1973 Porsche 911 Carrera RS front three-quarter view",
        isIvory: true,
        cropTopSoftbox: true,
        objectPosition: "50% 62%",
        scale: 1.04,
      },
      {
        id: "profile",
        label: "Side Profile",
        image: porscheRsStudio,
        alt: "1973 Porsche 911 Carrera RS side profile",
        isIvory: false,
        objectPosition: "50% 52%",
        scale: 1.04,
      },
      {
        id: "front-study",
        label: "Nose & Lights",
        image: ivory911rs,
        alt: "Close-up of Porsche 911 Carrera RS front fender",
        isIvory: true,
        cropTopSoftbox: true,
        objectPosition: "78% 66%",
        scale: 1.68,
      },
      {
        id: "wheel-study",
        label: "Forged Wheels",
        image: ivory911rs,
        alt: "Close-up of Porsche 911 forged five-spoke wheel",
        isIvory: true,
        cropTopSoftbox: true,
        objectPosition: "58% 72%",
        scale: 1.9,
      },
      {
        id: "rear-study",
        label: "Ducktail Study",
        image: ivory911rs,
        alt: "Close-up of Porsche 911 Carrera RS ducktail spoiler",
        isIvory: true,
        cropTopSoftbox: true,
        objectPosition: "22% 58%",
        scale: 1.65,
      },
    ],
  },
  {
    id: "col-mercedes-300sl",
    name: "300 SL Gullwing",
    displayModel: "300 SL Gullwing",
    maker: "Mercedes-Benz",
    year: "1955",
    category: "Grand Tourer",
    origin: "Stuttgart · Germany",
    stageMode: "ivory-studio",
    heroImage: ivory300sl,
    heroAlt: "Silver 1955 Mercedes-Benz 300 SL Gullwing coupe on a warm ivory showroom floor",
    profileImage: mercedes300slStudio,
    profileAlt: "1955 Mercedes-Benz 300 SL Gullwing in side profile",
    ivoryBgHex: "#f7f4ee",
    defaultPaintId: "silver-metallic",
    defaultWheelId: "polished-chrome",
    description:
      "Tubular spaceframe engineering clothed in one of motoring's most sculptural and enduring silhouettes.",
    history:
      "Derived directly from the victorious W194 competition cars of 1952, the road-going 300 SL introduced top-hinged gullwing doors out of pure structural necessity.",
    engineering:
      "Multi-tubular welded steel spaceframe with high sills, housing a canted 3.0-liter inline-six featuring early mechanical direct fuel injection.",
    performance:
      "215 bhp in standard touring tune, delivering grand-prix-inspired high-speed stability on the open autobahn.",
    provenance:
      "Studio showcase in classic silver metallic with sculpted side vent strakes and period silver hubcaps.",
    highlights: [
      "Signature high-sill tubular spaceframe architecture",
      "Mechanically direct-injected 3.0L inline-six",
      "Sculpted fender eyebrow arches and side vent strakes",
      "Period steel wheels with polished center star caps",
    ],
    specs: {
      engine: "3.0L Inline-6",
      power: "215 bhp",
      transmission: "4-Speed Manual",
      layout: "Front-Engine · Rear-Wheel Drive",
    },
    studies: [
      {
        id: "three-quarter",
        label: "Three-Quarter",
        image: ivory300sl,
        alt: "1955 Mercedes-Benz 300 SL Gullwing three-quarter view",
        isIvory: true,
        objectPosition: "50% 56%",
        scale: 1.0,
      },
      {
        id: "profile",
        label: "Side Profile",
        image: mercedes300slStudio,
        alt: "1955 Mercedes-Benz 300 SL side profile",
        isIvory: false,
        objectPosition: "50% 52%",
        scale: 1.04,
      },
      {
        id: "front-study",
        label: "Front Grille",
        image: ivory300sl,
        alt: "Close-up of Mercedes-Benz 300 SL front grille",
        isIvory: true,
        objectPosition: "86% 58%",
        scale: 1.7,
      },
      {
        id: "wheel-study",
        label: "Strake & Wheel",
        image: ivory300sl,
        alt: "Close-up of Mercedes-Benz 300 SL side strakes and wheel",
        isIvory: true,
        objectPosition: "52% 62%",
        scale: 1.85,
      },
      {
        id: "rear-study",
        label: "Roofline",
        image: ivory300sl,
        alt: "Close-up of Mercedes-Benz 300 SL gullwing roofline",
        isIvory: true,
        objectPosition: "32% 48%",
        scale: 1.58,
      },
    ],
  },
  {
    id: "col-lamborghini-miura",
    name: "Miura P400 S",
    displayModel: "Miura P400 S",
    maker: "Lamborghini",
    year: "1969",
    category: "Mid-Engine",
    origin: "Sant'Agata · Italy",
    stageMode: "ivory-studio",
    heroImage: ivoryMiura,
    heroAlt: "Graphite 1969 Lamborghini Miura P400 S on a warm ivory showroom floor",
    profileImage: miuraStudio,
    profileAlt: "1969 Lamborghini Miura P400 S in side profile",
    ivoryBgHex: "#f7f3eb",
    defaultPaintId: "deep-graphite",
    defaultWheelId: "heritage-multi-spoke",
    description:
      "Low-slung curves that redefined exotic proportions and mid-engine grand touring design forever.",
    history:
      "Penning the template for the modern mid-engine supercar, the Miura stunned Geneva upon debut and evolved into the sharper, better-appointed P400 S for 1969.",
    engineering:
      "Transverse mid-mounted 3.9-liter quad-cam V12 sharing a unified gearbox casing beneath Bertone's razor-low louvered rear clamshell.",
    performance:
      "370 bhp screaming directly behind the cabin, pairing light Italian poise with unmistakable V12 urgency.",
    provenance:
      "Presented in deep metallic graphite charcoal paired with subtle champagne-silver Campagnolo alloy wheels.",
    highlights: [
      "Transverse mid-mounted 3.9L quad-cam V12 layout",
      "Iconic louvered rear deck and lash-framed headlamps",
      "Bright chrome window surrounds introduced on the S",
      "Warm champagne-silver slotted alloy wheels",
    ],
    specs: {
      engine: "3.9L V12",
      power: "370 bhp",
      transmission: "5-Speed Manual",
      layout: "Mid-Engine · Rear-Wheel Drive",
    },
    studies: [
      {
        id: "three-quarter",
        label: "Three-Quarter",
        image: ivoryMiura,
        alt: "1969 Lamborghini Miura P400 S three-quarter view",
        isIvory: true,
        objectPosition: "50% 56%",
        scale: 1.0,
      },
      {
        id: "profile",
        label: "Side Profile",
        image: miuraStudio,
        alt: "1969 Lamborghini Miura P400 S side profile",
        isIvory: false,
        objectPosition: "50% 52%",
        scale: 1.04,
      },
      {
        id: "front-study",
        label: "Front Nose",
        image: ivoryMiura,
        alt: "Close-up of Lamborghini Miura headlamps and low nose",
        isIvory: true,
        objectPosition: "80% 58%",
        scale: 1.7,
      },
      {
        id: "wheel-study",
        label: "Alloy Wheels",
        image: ivoryMiura,
        alt: "Close-up of Lamborghini Miura champagne alloy wheel",
        isIvory: true,
        objectPosition: "52% 68%",
        scale: 1.9,
      },
      {
        id: "rear-study",
        label: "Louvers",
        image: ivoryMiura,
        alt: "Close-up of Lamborghini Miura rear louvered deck",
        isIvory: true,
        objectPosition: "24% 48%",
        scale: 1.6,
      },
    ],
  },
  {
    id: "col-jaguar-etype",
    name: "Jaguar E-Type",
    displayModel: "E-Type Series 1",
    maker: "Jaguar",
    year: "1961",
    category: "Series 1 Coupé",
    origin: "Coventry · UK",
    stageMode: "ivory-studio",
    heroImage: ivoryEtype,
    heroAlt:
      "British Racing Green 1961 Jaguar E-Type Series 1 coupe on a warm ivory showroom floor",
    profileImage: etypeStudio,
    profileAlt: "1961 Jaguar E-Type Series 1 in side profile",
    ivoryBgHex: "#f7f3ea",
    defaultPaintId: "british-racing-green",
    defaultWheelId: "classic-wire",
    description:
      "Unending bonnet lines, covered headlamps, and delicate chrome trim crafted for pure visual harmony.",
    history:
      "Unveiled at the 1961 Geneva Motor Show, Malcolm Sayer's aerodynamic masterpiece offered exotic grand-touring speed at a fraction of its Italian rivals' cost.",
    engineering:
      "Monocoque central tub paired with a tubular front subframe cradling the 3.8-liter XK inline-six, independent rear suspension, and inboard disc brakes.",
    performance:
      "265 bhp propelling sleek aluminum-and-steel curves to effortless long-distance velocity with agile touring balance.",
    provenance:
      "Finished in glossy British Racing Green lacquer with glass-covered Series 1 headlamps and chrome wire spoke wheels.",
    highlights: [
      "Aerodynamically derived long clamshell bonnet",
      "Glass-faired Series 1 headlamps and slim bumper blades",
      "3.8L XK DOHC inline-six engine with triple carburetors",
      "Independent rear suspension with inboard rear disc brakes",
    ],
    specs: {
      engine: "3.8L Inline-6 (XK)",
      power: "265 bhp",
      transmission: "4-Speed Manual",
      layout: "Front-Engine · Rear-Wheel Drive",
    },
    studies: [
      {
        id: "three-quarter",
        label: "Three-Quarter",
        image: ivoryEtype,
        alt: "1961 Jaguar E-Type Series 1 three-quarter view",
        isIvory: true,
        objectPosition: "50% 56%",
        scale: 1.0,
      },
      {
        id: "profile",
        label: "Side Profile",
        image: etypeStudio,
        alt: "1961 Jaguar E-Type Series 1 side profile",
        isIvory: false,
        objectPosition: "50% 52%",
        scale: 1.04,
      },
      {
        id: "front-study",
        label: "Bonnet Study",
        image: ivoryEtype,
        alt: "Close-up of Jaguar E-Type covered headlamp and nose",
        isIvory: true,
        objectPosition: "22% 58%",
        scale: 1.65,
      },
      {
        id: "wheel-study",
        label: "Wire Wheels",
        image: ivoryEtype,
        alt: "Close-up of Jaguar E-Type chrome wire wheel",
        isIvory: true,
        objectPosition: "44% 68%",
        scale: 1.9,
      },
      {
        id: "rear-study",
        label: "Cabin & Tail",
        image: ivoryEtype,
        alt: "Close-up of Jaguar E-Type coupe roofline",
        isIvory: true,
        objectPosition: "76% 48%",
        scale: 1.58,
      },
    ],
  },
  {
    id: "col-ford-gt40",
    name: "Ford GT40 Mk II",
    displayModel: "GT40 Mk II",
    maker: "Ford",
    year: "1966",
    category: "Endurance",
    origin: "Dearborn / Slough",
    stageMode: "ivory-studio",
    heroImage: ivoryGt40,
    heroAlt: "Midnight slate-blue 1966 Ford GT40 Mk II on a warm ivory showroom floor",
    profileImage: gt40Studio,
    profileAlt: "1966 Ford GT40 Mk II side profile",
    ivoryBgHex: "#f6f2e9",
    defaultPaintId: "midnight-blue",
    defaultWheelId: "heritage-multi-spoke",
    description:
      "Purpose-built around a forty-inch roofline to master twenty-four-hour international endurance racing.",
    history:
      "Born to conquer Le Mans, the Mk II combined British chassis engineering with big-block American torque to dominate the 1966 endurance season.",
    engineering:
      "Steel monocoque tub clad in lightweight fiberglass bodywork, low frontal area, and mid-mounted V8 cooling architecture.",
    performance:
      "Tuned for relentless sustained speed over long straights, pairing stable aerodynamics with monumental braking reserves.",
    provenance:
      "Warm-ivory studio showcase preserving the midnight slate-blue endurance specification.",
    highlights: [
      "Low 40-inch overall roof height for minimal drag",
      "Mid-mounted endurance V8 chassis architecture",
      "Wrap-around doors extending into the roof section",
      "Center-lock period racing wheels",
    ],
    specs: {
      engine: "Period Endurance V8",
      layout: "Mid-Engine · Rear-Wheel Drive",
    },
    studies: [
      {
        id: "three-quarter",
        label: "Three-Quarter",
        image: ivoryGt40,
        alt: "1966 Ford GT40 Mk II front three-quarter view on ivory floor",
        isIvory: true,
        objectPosition: "50% 56%",
        scale: 1.0,
      },
      {
        id: "profile",
        label: "Side Profile",
        image: gt40Studio,
        alt: "1966 Ford GT40 Mk II side profile",
        isIvory: false,
        objectPosition: "50% 52%",
        scale: 1.04,
      },
      {
        id: "front-study",
        label: "Nose & Intake",
        image: ivoryGt40,
        alt: "Close-up of Ford GT40 Mk II nose and headlamps",
        isIvory: true,
        objectPosition: "80% 58%",
        scale: 1.65,
      },
      {
        id: "wheel-study",
        label: "Wheel Detail",
        image: ivoryGt40,
        alt: "Close-up of Ford GT40 Mk II racing wheel",
        isIvory: true,
        objectPosition: "52% 68%",
        scale: 1.9,
      },
      {
        id: "rear-study",
        label: "Rear Deck",
        image: ivoryGt40,
        alt: "Close-up of Ford GT40 Mk II rear haunch and intake",
        isIvory: true,
        objectPosition: "22% 52%",
        scale: 1.6,
      },
    ],
  },
  {
    id: "col-chevrolet-corvette",
    name: "Corvette Sting Ray",
    displayModel: "Corvette Sting Ray",
    maker: "Chevrolet",
    year: "1963",
    category: "Split-Window",
    origin: "Detroit · USA",
    stageMode: "ivory-studio",
    heroImage: ivoryCorvette,
    heroAlt:
      "Silver 1963 Chevrolet Corvette Sting Ray split-window coupe on a warm ivory showroom floor",
    profileImage: corvetteStudio,
    profileAlt: "1963 Chevrolet Corvette Sting Ray side profile",
    ivoryBgHex: "#f6f2e9",
    defaultPaintId: "silver-metallic",
    defaultWheelId: "forged-five-spoke",
    description:
      "Sharp perimeter creases and a tapered tail that ushered in a bold new American grand-touring era.",
    history:
      "Unique to the 1963 model year, the split-window Sting Ray coupe translated Bill Mitchell's dramatic XP-720 styling study directly into production.",
    engineering:
      "Fiberglass body panels bonded to a rigid ladder frame paired with Chevrolet's first fully independent Corvette rear suspension.",
    performance:
      "Lightweight composite bodywork balanced with responsive small-block V8 delivery and sharper cornering composure than its predecessors.",
    provenance:
      "Warm-ivory studio showcase highlighting the single-year split-window silver finish.",
    highlights: [
      "Single-year 1963 split rear window silhouette",
      "Hidden rotating headlamps and crisp beltline crease",
      "Independent rear suspension geometry",
      "Tapered boattail fastback rear profile",
    ],
    specs: {
      engine: "Small-Block V8 (Period)",
      layout: "Front-Engine · Rear-Wheel Drive",
    },
    studies: [
      {
        id: "three-quarter",
        label: "Three-Quarter",
        image: ivoryCorvette,
        alt: "1963 Chevrolet Corvette Sting Ray three-quarter view on ivory floor",
        isIvory: true,
        objectPosition: "50% 56%",
        scale: 1.0,
      },
      {
        id: "profile",
        label: "Side Profile",
        image: corvetteStudio,
        alt: "1963 Chevrolet Corvette Sting Ray side profile",
        isIvory: false,
        objectPosition: "50% 52%",
        scale: 1.04,
      },
      {
        id: "front-study",
        label: "Front Fender",
        image: ivoryCorvette,
        alt: "Close-up of Corvette Sting Ray front nose and bumpers",
        isIvory: true,
        objectPosition: "78% 58%",
        scale: 1.65,
      },
      {
        id: "wheel-study",
        label: "Wheel Detail",
        image: ivoryCorvette,
        alt: "Close-up of Corvette Sting Ray knock-off wheel",
        isIvory: true,
        objectPosition: "52% 68%",
        scale: 1.9,
      },
      {
        id: "rear-study",
        label: "Split-Window",
        image: ivoryCorvette,
        alt: "Close-up of Corvette Sting Ray roof and rear quarter",
        isIvory: true,
        objectPosition: "28% 48%",
        scale: 1.6,
      },
    ],
  },
  {
    id: "col-camaro-ss",
    name: "Camaro SS",
    displayModel: "Camaro SS",
    maker: "Chevrolet",
    year: "1967",
    category: "Muscle Coupé",
    origin: "Detroit · USA",
    stageMode: "ivory-studio",
    heroImage: ivoryCamaro,
    heroAlt: "Deep oxblood burgundy 1967 Chevrolet Camaro SS coupe on a warm ivory showroom floor",
    profileImage: collectionCamaro,
    profileAlt: "1967 Chevrolet Camaro SS side profile",
    ivoryBgHex: "#f6f2e9",
    defaultPaintId: "burgundy",
    defaultWheelId: "forged-five-spoke",
    description:
      "A first-generation American coupé defined by its crisp stance, sculpted haunches, and taut proportions.",
    history:
      "Arriving for the 1967 model year, the first-generation Camaro paired clean European-influenced proportions with unmistakable American muscularity.",
    engineering:
      "Front-subframe unibody construction offering stiffer chassis dynamics and clean front-end geometry for period SS performance packages.",
    performance:
      "Built around torquey V8 propulsion, firm SS suspension calibration, and period five-spoke sport wheels.",
    provenance: "Warm-ivory studio showcase finished in deep oxblood burgundy metallic lacquer.",
    highlights: [
      "Clean first-generation 1967 pillarless coupe lines",
      "Distinctive recessed grille and vent-window glasshouse",
      "Deep metallic burgundy lacquer finish",
      "Classic five-spoke period muscle stance",
    ],
    specs: {
      engine: "Period V8 (SS Specification)",
      layout: "Front-Engine · Rear-Wheel Drive",
    },
    studies: [
      {
        id: "three-quarter",
        label: "Three-Quarter",
        image: ivoryCamaro,
        alt: "1967 Chevrolet Camaro SS three-quarter view on ivory floor",
        isIvory: true,
        objectPosition: "50% 56%",
        scale: 1.0,
      },
      {
        id: "profile",
        label: "Side Profile",
        image: collectionCamaro,
        alt: "1967 Chevrolet Camaro SS side profile",
        isIvory: false,
        objectPosition: "50% 52%",
        scale: 1.04,
      },
      {
        id: "front-study",
        label: "Front Grille",
        image: ivoryCamaro,
        alt: "Close-up of Camaro SS front grille and chrome bumper",
        isIvory: true,
        objectPosition: "80% 58%",
        scale: 1.65,
      },
      {
        id: "wheel-study",
        label: "Alloy Wheels",
        image: ivoryCamaro,
        alt: "Close-up of Camaro SS five-spoke wheel",
        isIvory: true,
        objectPosition: "56% 68%",
        scale: 1.9,
      },
      {
        id: "rear-study",
        label: "Rear Haunch",
        image: ivoryCamaro,
        alt: "Close-up of Camaro SS pillarless roofline",
        isIvory: true,
        objectPosition: "26% 50%",
        scale: 1.6,
      },
    ],
  },
  {
    id: "col-shelby-cobra",
    name: "Shelby Cobra 427",
    displayModel: "Cobra 427 S/C",
    maker: "Shelby American",
    year: "1965",
    category: "Roadster",
    origin: "Los Angeles · USA",
    stageMode: "ivory-studio",
    heroImage: ivoryCobra,
    heroAlt: "Deep wine-burgundy 1965 Shelby Cobra 427 S/C roadster on a warm ivory showroom floor",
    profileImage: cobra427Studio,
    profileAlt: "1965 Shelby Cobra 427 S/C side profile",
    ivoryBgHex: "#f6f2e9",
    defaultPaintId: "burgundy",
    defaultWheelId: "classic-wire",
    description:
      "Hand-formed alloy bodywork draped over wide side pipes and spoked knock-off wheels—raw mid-sixties presence in its purest open-top form.",
    history:
      "Combining a widened, coil-spring AC chassis with immense American V8 thrust, the 427 Cobra remains one of the most visceral roadsters ever conceived.",
    engineering:
      "Larger-diameter tubular frame with coil-spring independent suspension at all four corners wrapped in widened aluminum fenders.",
    performance:
      "Celebrated for explosive acceleration and unfiltered mechanical feedback, accented by signature side-exit exhausts.",
    provenance:
      "Warm-ivory studio showcase finished in deep wine-burgundy with brushed side pipes.",
    highlights: [
      "Widened hand-formed aluminum roadster fenders",
      "Exposed side-exit exhaust pipes",
      "Coil-spring tubular competition chassis",
      "Spoked knock-off wheels and minimal windscreen",
    ],
    specs: {
      engine: "7.0L (427 cu in) V8",
      layout: "Front-Engine · Rear-Wheel Drive",
    },
    studies: [
      {
        id: "three-quarter",
        label: "Three-Quarter",
        image: ivoryCobra,
        alt: "1965 Shelby Cobra 427 S/C three-quarter view on ivory floor",
        isIvory: true,
        objectPosition: "50% 56%",
        scale: 1.0,
      },
      {
        id: "profile",
        label: "Side Profile",
        image: cobra427Studio,
        alt: "1965 Shelby Cobra 427 side profile",
        isIvory: false,
        objectPosition: "50% 52%",
        scale: 1.04,
      },
      {
        id: "front-study",
        label: "Front Fender",
        image: ivoryCobra,
        alt: "Close-up of Shelby Cobra 427 front arch and nose",
        isIvory: true,
        objectPosition: "78% 58%",
        scale: 1.65,
      },
      {
        id: "wheel-study",
        label: "Side Pipe & Wheel",
        image: ivoryCobra,
        alt: "Close-up of Shelby Cobra 427 exhaust and knock-off wheel",
        isIvory: true,
        objectPosition: "52% 68%",
        scale: 1.85,
      },
      {
        id: "rear-study",
        label: "Cockpit Line",
        image: ivoryCobra,
        alt: "Close-up of Shelby Cobra 427 windscreen and rear arch",
        isIvory: true,
        objectPosition: "32% 48%",
        scale: 1.6,
      },
    ],
  },
  {
    id: "col-bmw-507",
    name: "BMW 507",
    displayModel: "507 Roadster",
    maker: "BMW",
    year: "1957",
    category: "Roadster",
    origin: "Munich · Germany",
    stageMode: "ivory-studio",
    heroImage: ivoryBmw507,
    heroAlt: "Silver-blue 1957 BMW 507 Series II roadster on a warm ivory showroom floor",
    profileImage: bmw507Studio,
    profileAlt: "1957 BMW 507 side profile",
    ivoryBgHex: "#f6f2e9",
    defaultPaintId: "silver-metallic",
    defaultWheelId: "polished-chrome",
    description:
      "Effortless sweeping fenders, sculpted chrome gills, and crisp steel-blue paintwork widely revered as one of the finest roadsters ever penned.",
    history:
      "Styled by Albrecht von Goertz for the discerning international touring market, only a limited number of 507 roadsters were hand-built between 1956 and 1959.",
    engineering:
      "Aluminum bodywork over a boxed steel chassis powered by BMW's smooth all-alloy overhead-valve V8.",
    performance:
      "Balanced continental touring manners pairing effortless torque with poised, timeless open-top elegance.",
    provenance: "Warm-ivory studio showcase in cool silver-blue metallic over saddle leather.",
    highlights: [
      "Iconic Albrecht von Goertz twin-kidney front fascia",
      "Hand-shaped aluminum flanks with sculpted chrome gills",
      "All-alloy OHV V8 grand-touring powertrain",
      "Low wrap-around roadster windscreen",
    ],
    specs: {
      engine: "3.2L All-Alloy V8",
      layout: "Front-Engine · Rear-Wheel Drive",
    },
    studies: [
      {
        id: "three-quarter",
        label: "Three-Quarter",
        image: ivoryBmw507,
        alt: "1957 BMW 507 roadster three-quarter view on ivory floor",
        isIvory: true,
        objectPosition: "50% 56%",
        scale: 1.0,
      },
      {
        id: "profile",
        label: "Side Profile",
        image: bmw507Studio,
        alt: "1957 BMW 507 side profile",
        isIvory: false,
        objectPosition: "50% 52%",
        scale: 1.04,
      },
      {
        id: "front-study",
        label: "Front Grille",
        image: ivoryBmw507,
        alt: "Close-up of BMW 507 twin-kidney grille and headlamp",
        isIvory: true,
        objectPosition: "80% 58%",
        scale: 1.65,
      },
      {
        id: "wheel-study",
        label: "Gills & Wheel",
        image: ivoryBmw507,
        alt: "Close-up of BMW 507 side chrome gills and wire wheel",
        isIvory: true,
        objectPosition: "50% 62%",
        scale: 1.85,
      },
      {
        id: "rear-study",
        label: "Cockpit & Tail",
        image: ivoryBmw507,
        alt: "Close-up of BMW 507 tan leather cockpit and rear wing",
        isIvory: true,
        objectPosition: "30% 48%",
        scale: 1.6,
      },
    ],
  },
  {
    id: "col-maserati-ghibli",
    name: "Maserati Ghibli",
    displayModel: "Ghibli 4.7",
    maker: "Maserati",
    year: "1969",
    category: "Grand Tourer",
    origin: "Modena · Italy",
    stageMode: "ivory-studio",
    heroImage: ivoryGhibli,
    heroAlt:
      "Dark graphite charcoal 1969 Maserati Ghibli 4.7 fastback coupe on a warm ivory showroom floor",
    profileImage: ghibliStudio,
    profileAlt: "1969 Maserati Ghibli 4.7 side profile",
    ivoryBgHex: "#f6f2e9",
    cropTopSoftbox: true,
    defaultPaintId: "deep-graphite",
    defaultWheelId: "heritage-multi-spoke",
    description:
      "Chiseled fastback lines paired with slender glasshouse glazing and warm champagne wire wheels—quintessential Italian grand touring drama.",
    history:
      "Penned by a young Giorgetto Giugiaro at Ghia, the Ghibli defined late-sixties Italian wedge elegance with effortless long-hood proportions.",
    engineering:
      "Low-slung tubular chassis fitted with a dry-sump quad-cam 4.7-liter V8 allowing the bonnet to sit remarkably close to the ground.",
    performance:
      "Grand touring velocity paired with composed long-wheelbase stability and an unmistakable Modena V8 soundtrack.",
    provenance:
      "Warm-ivory studio showcase finished in graphite charcoal over champagne wire wheels.",
    highlights: [
      "Giorgetto Giugiaro shark-nose fastback design",
      "Dry-sump quad-cam 4.7L Modena V8",
      "Slender chrome-framed glasshouse",
      "Warm champagne-finished wire wheels",
    ],
    specs: {
      engine: "4.7L Quad-Cam V8",
      layout: "Front-Engine · Rear-Wheel Drive",
    },
    studies: [
      {
        id: "three-quarter",
        label: "Three-Quarter",
        image: ivoryGhibli,
        alt: "1969 Maserati Ghibli 4.7 three-quarter view on ivory floor",
        isIvory: true,
        cropTopSoftbox: true,
        objectPosition: "50% 58%",
        scale: 1.03,
      },
      {
        id: "profile",
        label: "Side Profile",
        image: ghibliStudio,
        alt: "1969 Maserati Ghibli 4.7 side profile",
        isIvory: false,
        objectPosition: "50% 52%",
        scale: 1.04,
      },
      {
        id: "front-study",
        label: "Wedge Nose",
        image: ivoryGhibli,
        alt: "Close-up of Maserati Ghibli trident grille and wedge nose",
        isIvory: true,
        cropTopSoftbox: true,
        objectPosition: "80% 60%",
        scale: 1.65,
      },
      {
        id: "wheel-study",
        label: "Wire Wheels",
        image: ivoryGhibli,
        alt: "Close-up of Maserati Ghibli champagne wire wheel",
        isIvory: true,
        cropTopSoftbox: true,
        objectPosition: "52% 68%",
        scale: 1.9,
      },
      {
        id: "rear-study",
        label: "Fastback Line",
        image: ivoryGhibli,
        alt: "Close-up of Maserati Ghibli fastback roofline",
        isIvory: true,
        cropTopSoftbox: true,
        objectPosition: "24% 50%",
        scale: 1.6,
      },
    ],
  },
  {
    id: "col-toyota-2000gt",
    name: "Toyota 2000GT",
    displayModel: "2000GT",
    maker: "Toyota",
    year: "1967",
    category: "Fastback Coupé",
    origin: "Iwata · Japan",
    stageMode: "ivory-studio",
    heroImage: ivory2000gt,
    heroAlt: "Pearl-ivory 1967 Toyota 2000GT coupe on a warm ivory showroom floor",
    profileImage: toyota2000gtStudio,
    profileAlt: "1967 Toyota 2000GT side profile",
    ivoryBgHex: "#f5f0e5",
    defaultPaintId: "ivory-white",
    defaultWheelId: "heritage-multi-spoke",
    description:
      "Fluid long-hood grand tourer sculpted with restrained precision, delicate glazing, and jewellike detail.",
    history:
      "Built in extremely limited numbers with Yamaha, the 2000GT announced Japan's arrival among the world's finest grand touring manufacturers.",
    engineering:
      "Backbone steel frame, independent double-wishbone suspension at all corners, four-wheel disc brakes, and a twin-cam inline-six.",
    performance:
      "Prized for sublime steering delicacy, high-revving refinement, and exquisite interior craftsmanship.",
    provenance: "Warm-ivory studio showcase finished in period pearl-ivory metallic lacquer.",
    highlights: [
      "Hand-built limited-production grand touring coupe",
      "Twin-cam inline-six developed with Yamaha",
      "Retractable headlamps and sculpted fender mirrors",
      "Backbone chassis with all-independent suspension",
    ],
    specs: {
      engine: "2.0L DOHC Inline-6",
      layout: "Front-Engine · Rear-Wheel Drive",
    },
    studies: [
      {
        id: "three-quarter",
        label: "Three-Quarter",
        image: ivory2000gt,
        alt: "1967 Toyota 2000GT front three-quarter view on ivory floor",
        isIvory: true,
        objectPosition: "50% 56%",
        scale: 1.0,
      },
      {
        id: "profile",
        label: "Side Profile",
        image: toyota2000gtStudio,
        alt: "1967 Toyota 2000GT side profile",
        isIvory: false,
        objectPosition: "50% 52%",
        scale: 1.04,
      },
      {
        id: "front-study",
        label: "Front Grille",
        image: ivory2000gt,
        alt: "Close-up of Toyota 2000GT headlamps and split grille",
        isIvory: true,
        objectPosition: "80% 58%",
        scale: 1.65,
      },
      {
        id: "wheel-study",
        label: "Alloy Wheels",
        image: ivory2000gt,
        alt: "Close-up of Toyota 2000GT magnesium-style wheel",
        isIvory: true,
        objectPosition: "60% 66%",
        scale: 1.9,
      },
      {
        id: "rear-study",
        label: "Fastback Line",
        image: ivory2000gt,
        alt: "Close-up of Toyota 2000GT roofline and rear quarter",
        isIvory: true,
        objectPosition: "28% 48%",
        scale: 1.6,
      },
    ],
  },
  {
    id: "col-alfa-33",
    name: "Alfa 33 Stradale",
    displayModel: "33 Stradale",
    maker: "Alfa Romeo",
    year: "1968",
    category: "Sport Prototype",
    origin: "Milan · Italy",
    stageMode: "ivory-studio",
    heroImage: ivoryAlfa33,
    heroAlt: "Crimson-red 1968 Alfa Romeo 33 Stradale on a warm ivory showroom floor",
    profileImage: alfa33Studio,
    profileAlt: "1968 Alfa Romeo 33 Stradale side profile",
    ivoryBgHex: "#f5f0e5",
    cropTopSoftbox: true,
    defaultPaintId: "burgundy",
    defaultWheelId: "heritage-multi-spoke",
    description:
      "Curved canopy glass and racing-derived bodywork shaped into pure Italian automotive sculpture.",
    history:
      "Hand-built by Carrozzeria Marazzi on the Tipo 33 sports-prototype chassis, only a handful of Stradale coupes were ever completed, each subtly unique.",
    engineering:
      "Aluminum-magnesium chassis frame with twin-tube fuel-cell sills and a compact mid-mounted 2.0-liter V8 derived straight from racing.",
    performance:
      "Featherweight balance and soaring V8 revs made it one of the most evocative road-going prototypes of its era.",
    provenance: "Warm-ivory studio showcase finished in deep crimson red over bronze wheels.",
    highlights: [
      "Wrap-around butterfly canopy doors and curved glass",
      "Direct Tipo 33 competition-derived chassis",
      "Mid-mounted 2.0L quad-cam racing V8",
      "Sculptural low-slung Italian prototype fenders",
    ],
    specs: {
      engine: "2.0L Racing V8",
      layout: "Mid-Engine · Rear-Wheel Drive",
    },
    studies: [
      {
        id: "three-quarter",
        label: "Three-Quarter",
        image: ivoryAlfa33,
        alt: "1968 Alfa Romeo 33 Stradale front three-quarter view on ivory floor",
        isIvory: true,
        cropTopSoftbox: true,
        objectPosition: "50% 60%",
        scale: 1.03,
      },
      {
        id: "profile",
        label: "Side Profile",
        image: alfa33Studio,
        alt: "1968 Alfa Romeo 33 Stradale side profile",
        isIvory: false,
        objectPosition: "50% 52%",
        scale: 1.04,
      },
      {
        id: "front-study",
        label: "Front Nose",
        image: ivoryAlfa33,
        alt: "Close-up of Alfa Romeo 33 Stradale faired headlamps and scudetto grille",
        isIvory: true,
        cropTopSoftbox: true,
        objectPosition: "80% 62%",
        scale: 1.68,
      },
      {
        id: "wheel-study",
        label: "Bronze Wheels",
        image: ivoryAlfa33,
        alt: "Close-up of Alfa Romeo 33 Stradale perforated bronze wheel",
        isIvory: true,
        cropTopSoftbox: true,
        objectPosition: "54% 68%",
        scale: 1.9,
      },
      {
        id: "rear-study",
        label: "Canopy Line",
        image: ivoryAlfa33,
        alt: "Close-up of Alfa Romeo 33 Stradale curved canopy glass and rear intake",
        isIvory: true,
        cropTopSoftbox: true,
        objectPosition: "28% 52%",
        scale: 1.62,
      },
    ],
  },
  {
    id: "col-ferrari-daytona",
    name: "365 GTB/4 Daytona",
    displayModel: "365 GTB/4 Daytona",
    maker: "Ferrari",
    year: "1971",
    category: "Grand Tourer",
    origin: "Maranello · Italy",
    stageMode: "ivory-studio",
    heroImage: ivoryDaytona,
    heroAlt: "Midnight slate-blue 1971 Ferrari 365 GTB/4 Daytona on a warm ivory showroom floor",
    profileImage: daytonaStudio,
    profileAlt: "1971 Ferrari 365 GTB/4 Daytona side profile",
    ivoryBgHex: "#f5f0e5",
    defaultPaintId: "midnight-blue",
    defaultWheelId: "forged-five-spoke",
    description:
      "Wedge-nose poise and clean fastback sweep representing the height of classic front-engine V12 touring.",
    history:
      "Debuting in 1968 as Ferrari's answer to the mid-engine shift, the 365 GTB/4 championed the classic long-hood V12 transaxle layout to iconic effect.",
    engineering:
      "Tubular steel frame carrying a 4.4-liter quad-cam V12 up front paired with a rear-mounted five-speed transaxle for poised weight distribution.",
    performance:
      "Effortless transcontinental velocity backed by legendary front-engine balance and crisp five-spoke alloy poise.",
    provenance: "Warm-ivory studio showcase finished in midnight slate-blue over tan leather.",
    highlights: [
      "Sharp Pininfarina wedge-nose fastback silhouette",
      "4.4L quad-cam Colombo V12 with rear transaxle",
      "Crisp five-spoke Cromodora-style alloy wheels",
      "Sculpted recessed beltline groove running end to end",
    ],
    specs: {
      engine: "4.4L Quad-Cam V12",
      layout: "Front-Engine · Rear Transaxle",
    },
    studies: [
      {
        id: "three-quarter",
        label: "Three-Quarter",
        image: ivoryDaytona,
        alt: "1971 Ferrari 365 GTB/4 Daytona front three-quarter view on ivory floor",
        isIvory: true,
        objectPosition: "50% 56%",
        scale: 1.0,
      },
      {
        id: "profile",
        label: "Side Profile",
        image: daytonaStudio,
        alt: "1971 Ferrari 365 GTB/4 Daytona side profile",
        isIvory: false,
        objectPosition: "50% 52%",
        scale: 1.04,
      },
      {
        id: "front-study",
        label: "Wedge Nose",
        image: ivoryDaytona,
        alt: "Close-up of Ferrari 365 GTB/4 Daytona Plexiglas nose and grille",
        isIvory: true,
        objectPosition: "82% 58%",
        scale: 1.68,
      },
      {
        id: "wheel-study",
        label: "Alloy Wheels",
        image: ivoryDaytona,
        alt: "Close-up of Ferrari 365 GTB/4 Daytona five-spoke wheel",
        isIvory: true,
        objectPosition: "54% 66%",
        scale: 1.9,
      },
      {
        id: "rear-study",
        label: "Fastback Tail",
        image: ivoryDaytona,
        alt: "Close-up of Ferrari 365 GTB/4 Daytona fastback roofline",
        isIvory: true,
        objectPosition: "28% 48%",
        scale: 1.58,
      },
    ],
  },
];

const ID_ALIASES: Record<string, string> = {
  "popular-cobra-427": "col-shelby-cobra",
  "popular-bmw-507": "col-bmw-507",
  "popular-maserati-ghibli": "col-maserati-ghibli",
  "mustang-fastback": "col-mustang-fastback",
  "911-coupe": "col-porsche-911rs",
  "300sl-gullwing": "col-mercedes-300sl",
  "camaro-ss": "col-camaro-ss",
};

export function findVehicleById(id: string): VehicleRecord | undefined {
  const canonicalId = ID_ALIASES[id] ?? id;
  return VEHICLE_CATALOG.find((v) => v.id === canonicalId);
}

export function getAdjacentVehicles(currentId: string): {
  prev: VehicleRecord;
  next: VehicleRecord;
  index: number;
  total: number;
} {
  const idx = VEHICLE_CATALOG.findIndex((v) => v.id === currentId);
  const safeIdx = idx >= 0 ? idx : 0;
  const total = VEHICLE_CATALOG.length;
  const prev = VEHICLE_CATALOG[(safeIdx - 1 + total) % total]!;
  const next = VEHICLE_CATALOG[(safeIdx + 1) % total]!;
  return { prev, next, index: safeIdx, total };
}

export function getRelatedVehicles(currentId: string, count = 4): VehicleRecord[] {
  const idx = VEHICLE_CATALOG.findIndex((v) => v.id === currentId);
  const start = idx >= 0 ? idx : 0;
  const total = VEHICLE_CATALOG.length;
  const result: VehicleRecord[] = [];
  for (let offset = 1; offset < total && result.length < count; offset++) {
    const candidate = VEHICLE_CATALOG[(start + offset) % total];
    if (candidate && candidate.id !== currentId) {
      result.push(candidate);
    }
  }
  return result;
}

export const STUDIO_MEDIA_REFS = {
  collectionPorsche,
  collection300sl,
};
