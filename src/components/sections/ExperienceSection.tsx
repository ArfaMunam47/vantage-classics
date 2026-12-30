import {
  Check,
  ChevronDown,
  Copy,
  Disc3,
  Eye,
  Layers,
  LayoutGrid,
  Palette,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import collectionPorsche from "@/assets/collection-porsche.jpg";
import collection300sl from "@/assets/collection-300sl.jpg";
import db5Studio from "@/assets/images/showcase_db5_void_1797630275620.jpg";
import etypeStudio from "@/assets/images/showcase_etype_void_1797630276815.jpg";
import lussoStudio from "@/assets/images/showcase_lusso_void_1797630278125.jpg";
import porscheRsStudio from "@/assets/images/showcase_911rs_left_1797630277110.jpg";
import mercedes300slStudio from "@/assets/images/showcase_300sl_1797630259518.jpg";
import miuraStudio from "@/assets/images/showcase_miura_1797630257459.jpg";
import gt40Studio from "@/assets/images/showcase_gt40_1797630258117.jpg";
import corvetteStudio from "@/assets/images/showcase_corvette_1797630259519.jpg";

type ConfigTab = "overview" | "exterior" | "wheels" | "trim" | "interior";

interface VehicleView {
  readonly id: string;
  readonly label: string;
  readonly image: string;
  readonly alt: string;
  readonly fit: "contain" | "cover";
  readonly position?: string;
  readonly masked?: boolean;
  readonly scale?: number;
}

interface ConfigVehicle {
  readonly id: string;
  readonly maker: string;
  readonly model: string;
  readonly variant: string;
  readonly year: string;
  readonly origin: string;
  readonly engine: string;
  readonly power: string;
  readonly description: string;
  readonly pcdSpec: string;
  readonly diameterSpec: string;
  readonly defaultWheelId: string;
  readonly views: readonly VehicleView[];
}

interface PaintOption {
  readonly id: string;
  readonly name: string;
  readonly finish: string;
  readonly swatch: string;
  readonly note: string;
}

interface WheelOption {
  readonly id: string;
  readonly name: string;
  readonly series: string;
  readonly design: "fuchs" | "wire" | "forged" | "disc";
  readonly finish: string;
}

interface TrimOption {
  readonly id: string;
  readonly name: string;
  readonly finish: string;
  readonly note: string;
  readonly swatch: string;
  readonly accentLine: string;
}

interface InteriorOption {
  readonly id: string;
  readonly name: string;
  readonly material: string;
  readonly swatch: string;
  readonly note: string;
}

const CONFIG_VEHICLES: readonly ConfigVehicle[] = [
  {
    id: "porsche-911",
    maker: "Porsche",
    model: "911 Carrera RS",
    variant: "2.7 Touring",
    year: "1973",
    origin: "Stuttgart",
    engine: "2.7L Flat-6",
    power: "210 bhp",
    description:
      "Built for homologation and stripped to the essentials—clean stance, ducktail profile, and air-cooled precision.",
    pcdSpec: "5 × 130",
    diameterSpec: '15"',
    defaultWheelId: "fuchs-classic",
    views: [
      {
        id: "side",
        label: "Side Profile",
        image: porscheRsStudio,
        alt: "1973 Porsche 911 Carrera RS side profile on pure black background",
        fit: "contain",
        masked: true,
      },
      {
        id: "three-quarter",
        label: "Three-Quarter",
        image: collectionPorsche,
        alt: "Silver early Porsche 911 front three-quarter studio view",
        fit: "contain",
        masked: false,
      },
      {
        id: "profile-detail",
        label: "Stance Detail",
        image: porscheRsStudio,
        alt: "Close-up of Porsche 911 Carrera RS wheel and rear ducktail silhouette",
        fit: "cover",
        position: "74% 62%",
        masked: true,
        scale: 1.45,
      },
    ],
  },
  {
    id: "mercedes-300sl",
    maker: "Mercedes-Benz",
    model: "300 SL",
    variant: "Gullwing Coupé",
    year: "1955",
    origin: "Stuttgart",
    engine: "3.0L Inline-6",
    power: "215 bhp",
    description:
      "A tubular spaceframe road car born directly from grand prix engineering, defined by its arched roofline and side strakes.",
    pcdSpec: "5 × 112",
    diameterSpec: '15"',
    defaultWheelId: "aero-disc",
    views: [
      {
        id: "side",
        label: "Side Profile",
        image: mercedes300slStudio,
        alt: "1955 Mercedes-Benz 300 SL Gullwing side profile on pure black background",
        fit: "contain",
        masked: true,
      },
      {
        id: "three-quarter",
        label: "Three-Quarter",
        image: collection300sl,
        alt: "Silver Mercedes-Benz 300 SL front three-quarter studio view",
        fit: "contain",
        masked: false,
      },
      {
        id: "profile-detail",
        label: "Strake Detail",
        image: mercedes300slStudio,
        alt: "Close-up of Mercedes-Benz 300 SL side vent strakes and wheel",
        fit: "cover",
        position: "34% 64%",
        masked: true,
        scale: 1.5,
      },
    ],
  },
  {
    id: "aston-db5",
    maker: "Aston Martin",
    model: "DB5",
    variant: "Vantage Coupé",
    year: "1964",
    origin: "Newport Pagnell",
    engine: "4.0L Inline-6",
    power: "282 bhp",
    description:
      "Hand-formed Touring Superleggera aluminum bodywork paired with the quiet authority of an all-alloy straight-six.",
    pcdSpec: "Center Lock",
    diameterSpec: '15"',
    defaultWheelId: "touring-wire",
    views: [
      {
        id: "side",
        label: "Side Profile",
        image: db5Studio,
        alt: "1964 Aston Martin DB5 side profile on pure black background",
        fit: "contain",
        masked: true,
      },
      {
        id: "front-detail",
        label: "Wheel Study",
        image: db5Studio,
        alt: "Close-up of Aston Martin DB5 wire wheel and fender vent",
        fit: "cover",
        position: "25% 64%",
        masked: true,
        scale: 1.55,
      },
      {
        id: "rear-detail",
        label: "Fastback Line",
        image: db5Studio,
        alt: "Close-up of Aston Martin DB5 roofline and rear wheel arch",
        fit: "cover",
        position: "74% 58%",
        masked: true,
        scale: 1.45,
      },
    ],
  },
  {
    id: "jaguar-etype",
    maker: "Jaguar",
    model: "E-Type",
    variant: "Series 1 Fixed Head",
    year: "1961",
    origin: "Coventry",
    engine: "3.8L Inline-6",
    power: "265 bhp",
    description:
      "Sculpted by aerodynamic mathematics rather than ornament, its long bonnet remains one of motoring's purest forms.",
    pcdSpec: "Center Lock",
    diameterSpec: '15"',
    defaultWheelId: "touring-wire",
    views: [
      {
        id: "side",
        label: "Side Profile",
        image: etypeStudio,
        alt: "1961 Jaguar E-Type Series 1 side profile on pure black background",
        fit: "contain",
        masked: true,
      },
      {
        id: "front-detail",
        label: "Bonnet Study",
        image: etypeStudio,
        alt: "Close-up of Jaguar E-Type Series 1 bonnet louvers and front wheel",
        fit: "cover",
        position: "28% 60%",
        masked: true,
        scale: 1.5,
      },
      {
        id: "rear-detail",
        label: "Tail Study",
        image: etypeStudio,
        alt: "Close-up of Jaguar E-Type Series 1 coupe roofline and rear overhang",
        fit: "cover",
        position: "74% 58%",
        masked: true,
        scale: 1.45,
      },
    ],
  },
  {
    id: "ferrari-lusso",
    maker: "Ferrari",
    model: "250 GT Lusso",
    variant: "Berlinetta",
    year: "1963",
    origin: "Maranello",
    engine: "3.0L Colombo V12",
    power: "240 bhp",
    description:
      "The final evolution of the 250 GT road line—delicate glasshouse proportions draped over a Colombo V12 chassis.",
    pcdSpec: "Center Lock",
    diameterSpec: '15"',
    defaultWheelId: "touring-wire",
    views: [
      {
        id: "side",
        label: "Side Profile",
        image: lussoStudio,
        alt: "1963 Ferrari 250 GT Lusso side profile on pure black background",
        fit: "contain",
        masked: true,
      },
      {
        id: "front-detail",
        label: "Fender Study",
        image: lussoStudio,
        alt: "Close-up of Ferrari 250 GT Lusso wing vent and spoked wheel",
        fit: "cover",
        position: "28% 62%",
        masked: true,
        scale: 1.5,
      },
      {
        id: "rear-detail",
        label: "Glasshouse",
        image: lussoStudio,
        alt: "Close-up of Ferrari 250 GT Lusso tapered rear roofline",
        fit: "cover",
        position: "72% 56%",
        masked: true,
        scale: 1.45,
      },
    ],
  },
  {
    id: "lamborghini-miura",
    maker: "Lamborghini",
    model: "Miura P400 S",
    variant: "Coupé",
    year: "1968",
    origin: "Sant'Agata",
    engine: "3.9L V12",
    power: "370 bhp",
    description:
      "Low-slung Bertone bodywork wrapping a transverse mid-mounted V12—the silhouette that defined the modern grand tourer.",
    pcdSpec: "Center Lock",
    diameterSpec: '15"',
    defaultWheelId: "forged-alloy",
    views: [
      {
        id: "side",
        label: "Side Profile",
        image: miuraStudio,
        alt: "1968 Lamborghini Miura P400 S side profile on pure black background",
        fit: "contain",
        masked: true,
      },
      {
        id: "front-detail",
        label: "Wedge Study",
        image: miuraStudio,
        alt: "Close-up of Lamborghini Miura front arch and Campagnolo wheel",
        fit: "cover",
        position: "26% 64%",
        masked: true,
        scale: 1.5,
      },
      {
        id: "rear-detail",
        label: "Rear Louvers",
        image: miuraStudio,
        alt: "Close-up of Lamborghini Miura rear haunch and slatted engine cover",
        fit: "cover",
        position: "74% 58%",
        masked: true,
        scale: 1.45,
      },
    ],
  },
  {
    id: "ford-gt40",
    maker: "Ford",
    model: "GT40 Mk II",
    variant: "Endurance Coupé",
    year: "1966",
    origin: "Dearborn / Slough",
    engine: "7.0L V8",
    power: "485 bhp",
    description:
      "Purpose-built around a forty-inch roofline to conquer twenty-four-hour endurance racing at unwavering velocity.",
    pcdSpec: "Center Lock",
    diameterSpec: '15"',
    defaultWheelId: "forged-alloy",
    views: [
      {
        id: "side",
        label: "Side Profile",
        image: gt40Studio,
        alt: "1966 Ford GT40 Mk II side profile on pure black background",
        fit: "contain",
        masked: true,
      },
      {
        id: "front-detail",
        label: "Nose Study",
        image: gt40Studio,
        alt: "Close-up of Ford GT40 Mk II low nose and front wheel",
        fit: "cover",
        position: "28% 64%",
        masked: true,
        scale: 1.5,
      },
      {
        id: "rear-detail",
        label: "Intake Study",
        image: gt40Studio,
        alt: "Close-up of Ford GT40 Mk II side scoop and rear wheel",
        fit: "cover",
        position: "74% 58%",
        masked: true,
        scale: 1.45,
      },
    ],
  },
  {
    id: "corvette-stingray",
    maker: "Chevrolet",
    model: "Corvette Sting Ray",
    variant: "Split-Window Coupé",
    year: "1963",
    origin: "Detroit",
    engine: "5.4L Small-Block V8",
    power: "360 bhp",
    description:
      "A single-year fastback study of tapered fenders and crisp center creases that became an enduring American benchmark.",
    pcdSpec: "5 × 4.75",
    diameterSpec: '15"',
    defaultWheelId: "aero-disc",
    views: [
      {
        id: "side",
        label: "Side Profile",
        image: corvetteStudio,
        alt: "1963 Chevrolet Corvette Sting Ray side profile on pure black background",
        fit: "contain",
        masked: true,
      },
      {
        id: "front-detail",
        label: "Flank Study",
        image: corvetteStudio,
        alt: "Close-up of Corvette Sting Ray side vents and turbine wheel",
        fit: "cover",
        position: "28% 64%",
        masked: true,
        scale: 1.5,
      },
      {
        id: "rear-detail",
        label: "Split Window",
        image: corvetteStudio,
        alt: "Close-up of Corvette Sting Ray tapered fastback tail",
        fit: "cover",
        position: "74% 58%",
        masked: true,
        scale: 1.45,
      },
    ],
  },
];

const PAINT_OPTIONS: readonly PaintOption[] = [
  {
    id: "obsidian",
    name: "Obsidian Black",
    finish: "Deep Gloss",
    swatch: "linear-gradient(135deg, #1b1d22 0%, #050506 60%, #2a2e35 100%)",
    note: "Mirror-depth lacquer preference",
  },
  {
    id: "silver-birch",
    name: "Birch Silver",
    finish: "Metallic",
    swatch: "linear-gradient(135deg, #d7dbe2 0%, #8e949f 55%, #bfc4cd 100%)",
    note: "Period touring metallic",
  },
  {
    id: "graphite-slate",
    name: "Slate Graphite",
    finish: "Satin Metallic",
    swatch: "linear-gradient(135deg, #5c626d 0%, #282b31 60%, #4b5059 100%)",
    note: "Low-luster charcoal finish",
  },
  {
    id: "warm-pewter",
    name: "Warm Pewter",
    finish: "Clearcoat",
    swatch: "linear-gradient(135deg, #8e867c 0%, #4e4943 60%, #7a736a 100%)",
    note: "Muted archival tone",
  },
];

const WHEEL_OPTIONS: readonly WheelOption[] = [
  {
    id: "fuchs-classic",
    name: "Forged 5-Spoke",
    series: "Touring Spec",
    design: "fuchs",
    finish: "Black / Machined Lip",
  },
  {
    id: "touring-wire",
    name: "72-Spoke Wire",
    series: "Center-Lock",
    design: "wire",
    finish: "Polished Chrome",
  },
  {
    id: "forged-alloy",
    name: "Campagnolo Alloy",
    series: "Competition",
    design: "forged",
    finish: "Brushed Silver",
  },
  {
    id: "aero-disc",
    name: "Archival Disc",
    series: "Grand Tourer",
    design: "disc",
    finish: "Satin Alloy",
  },
];

const TRIM_OPTIONS: readonly TrimOption[] = [
  {
    id: "chrome-brightwork",
    name: "Chrome Trim",
    finish: "Mirror Brightwork",
    note: "Classic polished window & bumper surrounds",
    swatch:
      "linear-gradient(125deg, #d7dce3 0%, #f7f9fc 22%, #8e96a3 46%, #eef1f6 70%, #646b77 100%)",
    accentLine:
      "linear-gradient(90deg, transparent 0%, rgba(235,240,248,0.68) 50%, transparent 100%)",
  },
  {
    id: "gloss-black",
    name: "Gloss Black",
    finish: "Shadowline Pack",
    note: "Deep obsidian lacquer exterior detailing",
    swatch:
      "linear-gradient(125deg, #3c4048 0%, #101115 28%, #282c34 52%, #050507 78%, #2c3038 100%)",
    accentLine: "linear-gradient(90deg, transparent 0%, rgba(72,78,88,0.85) 50%, transparent 100%)",
  },
  {
    id: "brushed-metal",
    name: "Brushed Metal",
    finish: "Machined Alloy",
    note: "Fine directional satin aluminum grain",
    swatch:
      "repeating-linear-gradient(90deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px, transparent 1px, transparent 3px), linear-gradient(125deg, #cfd4dc 0%, #8f96a2 42%, #c2c8d1 68%, #6c737f 100%)",
    accentLine:
      "linear-gradient(90deg, transparent 0%, rgba(190,196,206,0.58) 50%, transparent 100%)",
  },
  {
    id: "satin-finish",
    name: "Satin Finish",
    finish: "Muted Titanium",
    note: "Low-sheen architectural metallic trim",
    swatch: "linear-gradient(125deg, #989fa9 0%, #5c626c 44%, #828993 74%, #3f444c 100%)",
    accentLine:
      "linear-gradient(90deg, transparent 0%, rgba(145,152,164,0.52) 50%, transparent 100%)",
  },
];

const INTERIOR_OPTIONS: readonly InteriorOption[] = [
  {
    id: "obsidian-hide",
    name: "Obsidian Leather",
    material: "Full-Grain Hide",
    swatch: "linear-gradient(135deg, #25272d 0%, #0d0e11 100%)",
    note: "Hand-stitched tonal seam",
  },
  {
    id: "saddle-tan",
    name: "Cognac Saddle",
    material: "Vegetable-Tanned",
    swatch: "linear-gradient(135deg, #7f5738 0%, #442b19 100%)",
    note: "Classic grand-tourer patina",
  },
  {
    id: "charcoal-alcantara",
    name: "Charcoal Wool",
    material: "Period Weave",
    swatch: "linear-gradient(135deg, #4b4e54 0%, #24262a 100%)",
    note: "Lightweight touring trim",
  },
  {
    id: "dove-silver",
    name: "Dove Grey",
    material: "Supple Nappa",
    swatch: "linear-gradient(135deg, #a6acb5 0%, #5f656e 100%)",
    note: "High-contrast cabin spec",
  },
];

const NAV_TABS: readonly {
  readonly id: ConfigTab;
  readonly label: string;
  readonly Icon: typeof LayoutGrid;
}[] = [
  { id: "overview", label: "Archive", Icon: LayoutGrid },
  { id: "wheels", label: "Wheels", Icon: Disc3 },
  { id: "exterior", label: "Exterior", Icon: Palette },
  { id: "trim", label: "Trim", Icon: Layers },
  { id: "interior", label: "Interior", Icon: SlidersHorizontal },
];

const SIDE_MASK_STYLE = {
  maskImage:
    "linear-gradient(to right, transparent 0%, #000 3.5%, #000 96.5%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 12%, #000 84%, transparent 96%)",
  maskComposite: "intersect",
  WebkitMaskImage:
    "linear-gradient(to right, transparent 0%, #000 3.5%, #000 96.5%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 12%, #000 84%, transparent 96%)",
  WebkitMaskComposite: "source-in",
} as const;

function WheelGlyph({ design }: { readonly design: WheelOption["design"] }) {
  return (
    <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden="true">
      <circle
        cx="32"
        cy="32"
        r="28"
        fill="#0c0d10"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="2"
      />
      <circle
        cx="32"
        cy="32"
        r="21"
        fill="#17191e"
        stroke="rgba(220,226,235,0.75)"
        strokeWidth="2.2"
      />
      {design === "fuchs" && (
        <>
          {[0, 72, 144, 216, 288].map((deg) => (
            <path
              key={deg}
              d="M28.5 32 L26.5 13.5 C29.5 11.5 34.5 11.5 37.5 13.5 L35.5 32 Z"
              fill="#cfd5df"
              transform={`rotate(${deg} 32 32)`}
            />
          ))}
        </>
      )}
      {design === "wire" && (
        <>
          {Array.from({ length: 16 }).map((_, idx) => {
            const deg = idx * 22.5;
            return (
              <line
                key={deg}
                x1="32"
                y1="32"
                x2="32"
                y2="12"
                stroke="rgba(218,224,234,0.72)"
                strokeWidth="0.9"
                transform={`rotate(${deg} 32 32)`}
              />
            );
          })}
          {Array.from({ length: 8 }).map((_, idx) => {
            const deg = idx * 45 + 11;
            return (
              <line
                key={`i-${deg}`}
                x1="28"
                y1="32"
                x2="38"
                y2="12.5"
                stroke="rgba(180,188,200,0.5)"
                strokeWidth="0.8"
                transform={`rotate(${deg} 32 32)`}
              />
            );
          })}
        </>
      )}
      {design === "forged" && (
        <>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <rect
              key={deg}
              x="29.5"
              y="12.5"
              width="5"
              height="18"
              rx="1.2"
              fill="#c2c8d2"
              transform={`rotate(${deg} 32 32)`}
            />
          ))}
          {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((deg) => (
            <circle
              key={`h-${deg}`}
              cx="32"
              cy="17"
              r="1.9"
              fill="#0c0d10"
              transform={`rotate(${deg} 32 32)`}
            />
          ))}
        </>
      )}
      {design === "disc" && (
        <>
          <circle
            cx="32"
            cy="32"
            r="18"
            fill="#2d3139"
            stroke="rgba(220,226,235,0.5)"
            strokeWidth="1.2"
          />
          <circle cx="32" cy="32" r="13" fill="#b4bac5" opacity="0.85" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <rect
              key={deg}
              x="30.8"
              y="12.5"
              width="2.4"
              height="4.5"
              rx="1"
              fill="#0c0d10"
              transform={`rotate(${deg} 32 32)`}
            />
          ))}
        </>
      )}
      <circle
        cx="32"
        cy="32"
        r="6"
        fill="#0d0e11"
        stroke="rgba(235,239,245,0.85)"
        strokeWidth="1.4"
      />
      <circle cx="32" cy="32" r="2.2" fill="#d8dde6" />
    </svg>
  );
}

function TrimSwatchPreview({ swatch }: { readonly swatch: string }) {
  return (
    <div
      aria-hidden="true"
      className="relative h-8 w-full overflow-hidden rounded-lg border border-white/15 bg-black/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
    >
      <div className="h-full w-full" style={{ background: swatch }} />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.24) 0%, transparent 45%, rgba(0,0,0,0.28) 100%)",
        }}
      />
    </div>
  );
}

export function ExperienceSection() {
  const [activeVehicleIndex, setActiveVehicleIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<ConfigTab>("wheels");
  const [activeViewIndex, setActiveViewIndex] = useState(0);
  const [selectedPaintId, setSelectedPaintId] = useState(PAINT_OPTIONS[1]!.id);
  const [selectedWheelId, setSelectedWheelId] = useState(CONFIG_VEHICLES[0]!.defaultWheelId);
  const [selectedTrimId, setSelectedTrimId] = useState(TRIM_OPTIONS[0]!.id);
  const [selectedInteriorId, setSelectedInteriorId] = useState(INTERIOR_OPTIONS[0]!.id);
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [copiedSpec, setCopiedSpec] = useState(false);
  const heroImgRef = useRef<HTMLImageElement>(null);

  const vehicle = CONFIG_VEHICLES[activeVehicleIndex] ?? CONFIG_VEHICLES[0]!;
  const currentView = vehicle.views[activeViewIndex] ?? vehicle.views[0]!;
  const alternateViewIndex = vehicle.views.length > 1 ? (activeViewIndex === 0 ? 1 : 0) : 0;
  const alternateView = vehicle.views[alternateViewIndex] ?? currentView;

  const selectedPaint =
    PAINT_OPTIONS.find((item) => item.id === selectedPaintId) ?? PAINT_OPTIONS[0]!;
  const selectedWheel =
    WHEEL_OPTIONS.find((item) => item.id === selectedWheelId) ?? WHEEL_OPTIONS[0]!;
  const selectedWheelIdx = Math.max(
    0,
    WHEEL_OPTIONS.findIndex((item) => item.id === selectedWheelId),
  );
  const visibleWheelPair =
    selectedWheelIdx >= 2 ? WHEEL_OPTIONS.slice(2, 4) : WHEEL_OPTIONS.slice(0, 2);
  const selectedTrim = TRIM_OPTIONS.find((item) => item.id === selectedTrimId) ?? TRIM_OPTIONS[0]!;
  const selectedInterior =
    INTERIOR_OPTIONS.find((item) => item.id === selectedInteriorId) ?? INTERIOR_OPTIONS[0]!;

  // Preload views for the selected vehicle so view changes stay razor-sharp without flickering
  useEffect(() => {
    for (const view of vehicle.views) {
      const img = new Image();
      img.decoding = "sync";
      img.src = view.image;
      if (typeof img.decode === "function") {
        img.decode().catch(() => {});
      }
    }
  }, [vehicle]);

  // Subtle non-blur opacity settle when switching vehicles or camera views
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    heroImgRef.current?.animate?.([{ opacity: 0.2 }, { opacity: 1 }], {
      duration: 420,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    });
  }, [activeVehicleIndex, activeViewIndex]);

  // Close enquiry overlay on Escape
  useEffect(() => {
    if (!showEnquiry) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowEnquiry(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showEnquiry]);

  const selectVehicle = (index: number) => {
    const next = CONFIG_VEHICLES[index];
    if (!next) return;
    setActiveVehicleIndex(index);
    setActiveViewIndex(0);
    setSelectedWheelId(next.defaultWheelId);
  };

  const copySpecification = async () => {
    const summary = [
      `Vantage Classics — Enquiry Specification`,
      `Vehicle: ${vehicle.year} ${vehicle.maker} ${vehicle.model} (${vehicle.variant})`,
      `Powertrain: ${vehicle.engine} · ${vehicle.power}`,
      `Exterior Finish: ${selectedPaint.name} (${selectedPaint.finish})`,
      `Wheels: ${selectedWheel.name} — ${selectedWheel.finish} (${vehicle.pcdSpec}, ${vehicle.diameterSpec})`,
      `Exterior Trim: ${selectedTrim.name} (${selectedTrim.finish})`,
      `Interior Trim: ${selectedInterior.name} — ${selectedInterior.material}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summary);
      setCopiedSpec(true);
      window.setTimeout(() => setCopiedSpec(false), 2200);
    } catch {
      setCopiedSpec(false);
    }
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative scroll-mt-16 overflow-x-clip bg-[#000000] py-16 text-foreground md:py-24"
    >
      {/* Subtle scoped ambient illumination strictly behind the glass shell while keeping the canvas pure black */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 46% 36% at 62% 52%, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.015) 45%, transparent 72%)",
        }}
      />

      <div className="relative mx-auto flex max-w-[1440px] items-center gap-4 px-4 sm:px-6 lg:gap-5 lg:px-10">
        {/* Detached floating left vertical smoked-glass icon rail (desktop) */}
        <aside
          aria-label="Configuration categories"
          className="hidden shrink-0 flex-col items-center gap-2 rounded-full border border-white/12 bg-white/[0.045] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_20px_60px_rgba(0,0,0,0.85)] backdrop-blur-2xl lg:flex"
        >
          {NAV_TABS.map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                title={label}
                aria-label={label}
                aria-pressed={active}
                onClick={() => setActiveTab(id)}
                className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver ${
                  active
                    ? "border-white/30 bg-foreground text-background shadow-[0_0_24px_rgba(255,255,255,0.12)]"
                    : "border-transparent bg-transparent text-muted-foreground hover:border-white/12 hover:bg-white/[0.07] hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" strokeWidth={1.6} />
              </button>
            );
          })}
        </aside>

        {/* Main smoked-glass configurator shell with 4-layer monochromatic metallic-grey border */}
        <div
          className="relative w-full rounded-[26px] p-[1px] sm:rounded-[30px]"
          style={{
            background:
              "linear-gradient(155deg, rgba(204,210,220,0.46) 0%, rgba(92,98,108,0.28) 28%, rgba(138,144,154,0.34) 52%, rgba(68,72,80,0.26) 78%, rgba(168,174,184,0.4) 100%)",
            boxShadow:
              "0 0 0 1px rgba(136,142,152,0.12), 0 0 42px -10px rgba(182,188,200,0.16), 0 30px 96px rgba(0,0,0,0.94)",
          }}
        >
          <div className="relative w-full overflow-hidden rounded-[25px] bg-[#090909] shadow-[inset_0_1px_0_rgba(226,232,240,0.24),inset_0_-1px_0_rgba(160,166,176,0.08),inset_1px_0_0_rgba(206,212,222,0.09),inset_-1px_0_0_rgba(206,212,222,0.09)] backdrop-blur-2xl sm:rounded-[29px]">
            {/* Layer 4 — subtle dimensional upper and side metallic edge reflections */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 z-20 h-px w-[58%] -translate-x-1/2"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(218,224,232,0.52) 50%, transparent 100%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-[14%] z-20 h-[32%] w-px"
              style={{
                background:
                  "linear-gradient(180deg, transparent 0%, rgba(196,202,212,0.36) 50%, transparent 100%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[16%] right-0 z-20 h-[26%] w-px"
              style={{
                background:
                  "linear-gradient(180deg, transparent 0%, rgba(176,182,192,0.28) 50%, transparent 100%)",
              }}
            />
            {/* Restrained specular top-edge reflection so smoked glass reads cleanly against pure #000000 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.01) 30%, transparent 56%)",
              }}
            />

            <div className="relative z-10 flex flex-col p-5 sm:p-7 lg:p-8">
              {/* TOP BAR */}
              <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-serif text-xl italic text-foreground">Vantage</span>
                  <span className="text-[9px] uppercase tracking-[0.34em] text-muted-foreground">
                    Configurator
                  </span>
                </div>

                <nav
                  aria-label="Configurator sections"
                  className="flex flex-wrap items-center gap-1 rounded-full border border-white/[0.09] bg-black/35 p-1 backdrop-blur-xl"
                >
                  {NAV_TABS.map(({ id, label }) => {
                    const active = activeTab === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setActiveTab(id)}
                        aria-current={active ? "page" : undefined}
                        className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[10px] uppercase tracking-[0.22em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver sm:px-4 ${
                          active
                            ? "bg-white/[0.12] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </nav>

                <button
                  type="button"
                  aria-label="Switch archive vehicle"
                  title="Switch archive vehicle"
                  onClick={() => setActiveTab(activeTab === "overview" ? "wheels" : "overview")}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-foreground/85 transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.1] hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
                >
                  <LayoutGrid className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </header>

              {/* MAIN BODY: Left customization column + Right hero vehicle stage */}
              <div className="mt-6 grid items-stretch gap-7 lg:mt-7 lg:grid-cols-[345px_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[365px_minmax(0,1fr)]">
                {/* LEFT CONFIGURATION COLUMN */}
                <div className="order-2 flex flex-col justify-between gap-6 lg:order-1">
                  <div>
                    {/* Vehicle identity header */}
                    <div className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-silver shadow-[0_0_0_4px_rgba(255,255,255,0.08)]"
                      />
                      <div className="min-w-0">
                        <h2
                          id="experience-title"
                          className="font-sans text-2xl leading-[1.1] font-light uppercase tracking-[0.02em] text-foreground sm:text-3xl"
                        >
                          <span className="text-foreground/85">{vehicle.maker}</span>{" "}
                          <span className="font-serif font-normal normal-case italic text-silver">
                            {vehicle.model}
                          </span>
                        </h2>
                        <p className="mt-1.5 text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                          {vehicle.year} · {vehicle.variant} · {vehicle.power}
                        </p>
                      </div>
                    </div>

                    {/* Active configuration panel */}
                    <div className="mt-6 transition-opacity duration-300">
                      {activeTab === "wheels" && (
                        <div className="space-y-5">
                          {/* Wheels header + real spec readouts */}
                          <div>
                            <div className="mb-3 flex items-center justify-between">
                              <h3 className="text-[11px] uppercase tracking-[0.26em] text-foreground/90">
                                Wheels
                              </h3>
                              <span className="text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                                {selectedWheel.finish}
                              </span>
                            </div>

                            <div className="mb-3 grid grid-cols-2 gap-2.5">
                              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.045] px-3 py-2.5">
                                <div>
                                  <p className="text-[8px] uppercase tracking-[0.22em] text-muted-foreground">
                                    Fitment
                                  </p>
                                  <p className="mt-0.5 text-xs font-medium tracking-wide text-foreground">
                                    {vehicle.pcdSpec}
                                  </p>
                                </div>
                                <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                              </div>
                              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.045] px-3 py-2.5">
                                <div>
                                  <p className="text-[8px] uppercase tracking-[0.22em] text-muted-foreground">
                                    Diameter
                                  </p>
                                  <p className="mt-0.5 text-xs font-medium tracking-wide text-foreground">
                                    {vehicle.diameterSpec}
                                  </p>
                                </div>
                                <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2.5">
                              {visibleWheelPair.map((wheel) => {
                                const active = wheel.id === selectedWheelId;
                                return (
                                  <button
                                    key={wheel.id}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => setSelectedWheelId(wheel.id)}
                                    className={`group flex cursor-pointer flex-col items-start rounded-2xl border p-3 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver ${
                                      active
                                        ? "border-silver/55 bg-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                                        : "border-white/10 bg-white/[0.04] hover:border-white/22 hover:bg-white/[0.07]"
                                    }`}
                                  >
                                    <div className="flex w-full items-center justify-between gap-2">
                                      <span className="truncate text-[10px] font-medium text-foreground">
                                        {wheel.name}
                                      </span>
                                      <span
                                        className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border ${
                                          active
                                            ? "border-foreground bg-foreground text-background"
                                            : "border-white/25"
                                        }`}
                                      >
                                        {active && (
                                          <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                                        )}
                                      </span>
                                    </div>
                                    <span className="text-[8px] uppercase tracking-[0.2em] text-muted-foreground">
                                      {wheel.series}
                                    </span>
                                    <div className="mt-2.5 flex w-full justify-center">
                                      <WheelGlyph design={wheel.design} />
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Exterior Trim row directly underneath */}
                          <div>
                            <div className="mb-3 flex items-center justify-between">
                              <h3 className="text-[11px] uppercase tracking-[0.26em] text-foreground/90">
                                Exterior Trim
                              </h3>
                              <span className="text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                                {selectedTrim.name}
                              </span>
                            </div>
                            <div className="grid grid-cols-2 gap-2.5">
                              {TRIM_OPTIONS.slice(0, 2).map((trim) => {
                                const active = trim.id === selectedTrimId;
                                return (
                                  <button
                                    key={trim.id}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => setSelectedTrimId(trim.id)}
                                    className={`flex cursor-pointer flex-col items-start rounded-2xl border p-3 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver ${
                                      active
                                        ? "border-silver/55 bg-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                                        : "border-white/10 bg-white/[0.04] hover:border-white/22 hover:bg-white/[0.07]"
                                    }`}
                                  >
                                    <div className="flex w-full items-center justify-between gap-2">
                                      <span className="truncate text-[10px] font-medium text-foreground">
                                        {trim.name}
                                      </span>
                                      <span
                                        className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border ${
                                          active
                                            ? "border-foreground bg-foreground text-background"
                                            : "border-white/25"
                                        }`}
                                      >
                                        {active && (
                                          <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                                        )}
                                      </span>
                                    </div>
                                    <span className="text-[8px] uppercase tracking-[0.2em] text-muted-foreground">
                                      {trim.finish}
                                    </span>
                                    <div className="mt-3 w-full">
                                      <TrimSwatchPreview swatch={trim.swatch} />
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      )}

                      {activeTab === "overview" && (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <h3 className="text-[11px] uppercase tracking-[0.26em] text-foreground/90">
                              Select Vehicle
                            </h3>
                            <span className="text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                              {CONFIG_VEHICLES.length} Classics
                            </span>
                          </div>
                          <div className="grid max-h-[260px] grid-cols-2 gap-2.5 overflow-y-auto pr-1">
                            {CONFIG_VEHICLES.map((item, idx) => {
                              const active = idx === activeVehicleIndex;
                              const thumb = item.views[0]!;
                              return (
                                <button
                                  key={item.id}
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() => selectVehicle(idx)}
                                  className={`flex cursor-pointer flex-col rounded-2xl border p-2.5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver ${
                                    active
                                      ? "border-silver/55 bg-white/[0.1]"
                                      : "border-white/10 bg-white/[0.035] hover:border-white/22 hover:bg-white/[0.07]"
                                  }`}
                                >
                                  <div className="aspect-[16/9] w-full overflow-hidden rounded-lg bg-black/80">
                                    <img
                                      src={thumb.image}
                                      alt={thumb.alt}
                                      className="h-full w-full object-contain"
                                    />
                                  </div>
                                  <p className="mt-2 truncate text-[10px] font-medium text-foreground">
                                    {item.model}
                                  </p>
                                  <p className="text-[8px] uppercase tracking-[0.2em] text-muted-foreground">
                                    {item.maker} · {item.year}
                                  </p>
                                </button>
                              );
                            })}
                          </div>
                          <p className="text-xs leading-6 text-muted-foreground">
                            {vehicle.description}
                          </p>
                        </div>
                      )}

                      {activeTab === "exterior" && (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <h3 className="text-[11px] uppercase tracking-[0.26em] text-foreground/90">
                              Exterior Finish
                            </h3>
                            <span className="text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                              Enquiry Preference
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2.5">
                            {PAINT_OPTIONS.map((paint) => {
                              const active = paint.id === selectedPaintId;
                              return (
                                <button
                                  key={paint.id}
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() => setSelectedPaintId(paint.id)}
                                  className={`flex cursor-pointer flex-col rounded-2xl border p-3 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver ${
                                    active
                                      ? "border-silver/55 bg-white/[0.1]"
                                      : "border-white/10 bg-white/[0.04] hover:border-white/22 hover:bg-white/[0.07]"
                                  }`}
                                >
                                  <div className="flex w-full items-center justify-between gap-2">
                                    <span
                                      className="h-8 w-8 rounded-full border border-white/20 shadow-inner"
                                      style={{ background: paint.swatch }}
                                      aria-hidden="true"
                                    />
                                    <span
                                      className={`flex h-3.5 w-3.5 items-center justify-center rounded-full border ${
                                        active
                                          ? "border-foreground bg-foreground text-background"
                                          : "border-white/25"
                                      }`}
                                    >
                                      {active && (
                                        <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                                      )}
                                    </span>
                                  </div>
                                  <p className="mt-3 text-[11px] font-medium text-foreground">
                                    {paint.name}
                                  </p>
                                  <p className="text-[8px] uppercase tracking-[0.2em] text-muted-foreground">
                                    {paint.finish}
                                  </p>
                                </button>
                              );
                            })}
                          </div>
                          <p className="text-xs leading-6 text-muted-foreground">
                            Archive photography retains each vehicle&apos;s authentic factory
                            finish; your preferred exterior specification is included in your
                            enquiry brief.
                          </p>
                        </div>
                      )}

                      {activeTab === "trim" && (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <h3 className="text-[11px] uppercase tracking-[0.26em] text-foreground/90">
                              Exterior Trim
                            </h3>
                            <span className="text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                              {selectedTrim.finish}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2.5">
                            {TRIM_OPTIONS.map((trim) => {
                              const active = trim.id === selectedTrimId;
                              return (
                                <button
                                  key={trim.id}
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() => setSelectedTrimId(trim.id)}
                                  className={`flex cursor-pointer flex-col items-start rounded-2xl border p-3 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver ${
                                    active
                                      ? "border-silver/55 bg-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                                      : "border-white/10 bg-white/[0.04] hover:border-white/22 hover:bg-white/[0.07]"
                                  }`}
                                >
                                  <div className="flex w-full items-center justify-between gap-2">
                                    <span className="truncate text-[10px] font-medium text-foreground">
                                      {trim.name}
                                    </span>
                                    <span
                                      className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border ${
                                        active
                                          ? "border-foreground bg-foreground text-background"
                                          : "border-white/25"
                                      }`}
                                    >
                                      {active && (
                                        <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                                      )}
                                    </span>
                                  </div>
                                  <span className="text-[8px] uppercase tracking-[0.2em] text-muted-foreground">
                                    {trim.finish}
                                  </span>
                                  <div className="mt-3 w-full">
                                    <TrimSwatchPreview swatch={trim.swatch} />
                                  </div>
                                  <span className="mt-2.5 text-[10px] leading-snug text-muted-foreground/85">
                                    {trim.note}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                          <p className="text-xs leading-6 text-muted-foreground">
                            Archive photography retains each vehicle&apos;s authentic factory
                            brightwork; your chosen trim finish is recorded in the enquiry brief.
                          </p>
                        </div>
                      )}

                      {activeTab === "interior" && (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <h3 className="text-[11px] uppercase tracking-[0.26em] text-foreground/90">
                              Interior Upholstery
                            </h3>
                            <span className="text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                              Cabin Trim
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2.5">
                            {INTERIOR_OPTIONS.map((trim) => {
                              const active = trim.id === selectedInteriorId;
                              return (
                                <button
                                  key={trim.id}
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() => setSelectedInteriorId(trim.id)}
                                  className={`flex cursor-pointer flex-col rounded-2xl border p-3 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver ${
                                    active
                                      ? "border-silver/55 bg-white/[0.1]"
                                      : "border-white/10 bg-white/[0.04] hover:border-white/22 hover:bg-white/[0.07]"
                                  }`}
                                >
                                  <div className="flex w-full items-center justify-between gap-2">
                                    <span
                                      className="h-8 w-8 rounded-lg border border-white/20"
                                      style={{ background: trim.swatch }}
                                      aria-hidden="true"
                                    />
                                    <span
                                      className={`flex h-3.5 w-3.5 items-center justify-center rounded-full border ${
                                        active
                                          ? "border-foreground bg-foreground text-background"
                                          : "border-white/25"
                                      }`}
                                    >
                                      {active && (
                                        <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                                      )}
                                    </span>
                                  </div>
                                  <p className="mt-3 text-[11px] font-medium text-foreground">
                                    {trim.name}
                                  </p>
                                  <p className="text-[8px] uppercase tracking-[0.2em] text-muted-foreground">
                                    {trim.material}
                                  </p>
                                </button>
                              );
                            })}
                          </div>
                          <div className="grid grid-cols-2 gap-2 border-t border-white/[0.08] pt-4 text-[10px]">
                            <div>
                              <p className="uppercase tracking-[0.22em] text-muted-foreground">
                                Engine
                              </p>
                              <p className="mt-1 text-foreground">{vehicle.engine}</p>
                            </div>
                            <div>
                              <p className="uppercase tracking-[0.22em] text-muted-foreground">
                                Origin
                              </p>
                              <p className="mt-1 text-foreground">{vehicle.origin}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Compact active wheel row switcher dots when on Wheels tab */}
                  {activeTab === "wheels" && (
                    <div className="flex items-center justify-between border-t border-white/[0.08] pt-3">
                      <span className="text-[9px] uppercase tracking-[0.24em] text-muted-foreground">
                        More wheel specs
                      </span>
                      <div className="flex items-center gap-1.5">
                        {WHEEL_OPTIONS.map((wheel) => {
                          const active = wheel.id === selectedWheelId;
                          return (
                            <button
                              key={wheel.id}
                              type="button"
                              title={wheel.name}
                              aria-label={`Select ${wheel.name}`}
                              onClick={() => setSelectedWheelId(wheel.id)}
                              className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                                active ? "w-5 bg-silver" : "w-1.5 bg-white/25 hover:bg-white/55"
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* RIGHT HERO VEHICLE STAGE */}
                <div className="order-1 flex flex-col justify-between gap-4 lg:order-2">
                  <div className="relative flex min-h-[270px] flex-1 items-center justify-center sm:min-h-[360px] lg:min-h-[430px]">
                    {/* Subtle top-right alternate studio angle preview tile (mirrors Reference Image 1) */}
                    <button
                      type="button"
                      onClick={() => setActiveViewIndex(alternateViewIndex)}
                      title={`Switch to ${alternateView.label}`}
                      aria-label={`Switch view to ${alternateView.label}`}
                      className="group absolute top-0 right-0 z-20 hidden w-32 cursor-pointer overflow-hidden rounded-2xl border border-white/15 bg-black/70 p-1 shadow-[0_14px_40px_rgba(0,0,0,0.85)] backdrop-blur-xl transition-all duration-300 hover:border-silver/60 sm:block lg:w-36"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-black">
                        <img
                          src={alternateView.image}
                          alt={alternateView.alt}
                          className="h-full w-full object-cover opacity-85 transition-opacity duration-300 group-hover:opacity-100"
                          style={{
                            objectPosition: alternateView.position ?? "center",
                          }}
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-black/25 text-foreground/90">
                          <Eye className="h-3.5 w-3.5" strokeWidth={1.7} />
                        </span>
                      </div>
                    </button>

                    {/* Whisper-soft grounded reflection strictly behind the vehicle */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-[12%] left-1/2 h-[22%] w-[72%] -translate-x-1/2 rounded-[50%]"
                      style={{
                        background:
                          "radial-gradient(ellipse at center, rgba(255,255,255,0.065) 0%, transparent 72%)",
                      }}
                    />

                    {/* Main high-resolution vehicle image */}
                    <div
                      className="relative aspect-[1376/768] w-full max-w-[880px] overflow-hidden"
                      style={currentView.masked ? SIDE_MASK_STYLE : undefined}
                    >
                      <img
                        ref={heroImgRef}
                        src={currentView.image}
                        alt={currentView.alt}
                        draggable={false}
                        loading="eager"
                        decoding="sync"
                        className={`h-full w-full select-none transition-transform duration-700 ease-out ${
                          currentView.fit === "cover" ? "object-cover" : "object-contain"
                        }`}
                        style={{
                          objectPosition: currentView.position ?? "center",
                          transform: currentView.scale ? `scale(${currentView.scale})` : "scale(1)",
                        }}
                      />
                    </div>

                    {/* Minimal view indicator caption centered below vehicle */}
                    <div className="pointer-events-none absolute bottom-1 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap text-[9px] uppercase tracking-[0.28em] text-muted-foreground">
                      <span className="h-px w-5 bg-white/20" aria-hidden="true" />
                      <span>{currentView.label}</span>
                      <span className="h-px w-5 bg-white/20" aria-hidden="true" />
                    </div>
                  </div>

                  {/* BOTTOM BAR: View thumbnails + Selected spec summary + Price/Enquiry & Action */}
                  <div className="relative flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 -top-px h-px transition-all duration-300"
                      style={{ background: selectedTrim.accentLine }}
                    />
                    {/* Small vehicle-view thumbnails */}
                    <div
                      className="flex items-center gap-2.5"
                      role="group"
                      aria-label="Vehicle camera views"
                    >
                      {vehicle.views.map((view, idx) => {
                        const active = idx === activeViewIndex;
                        return (
                          <button
                            key={view.id}
                            type="button"
                            aria-pressed={active}
                            aria-label={view.label}
                            title={view.label}
                            onClick={() => setActiveViewIndex(idx)}
                            className={`group relative cursor-pointer overflow-hidden rounded-xl border bg-black/80 p-1 transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver ${
                              active
                                ? "border-silver/70 shadow-[0_0_20px_rgba(255,255,255,0.08)]"
                                : "border-white/12 opacity-65 hover:border-white/30 hover:opacity-100"
                            }`}
                          >
                            <div className="aspect-[16/10] w-16 overflow-hidden rounded-lg bg-black sm:w-20">
                              <img
                                src={view.image}
                                alt={view.alt}
                                className="h-full w-full object-cover"
                                style={{
                                  objectPosition: view.position ?? "center",
                                }}
                              />
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Price / Enquiry area + primary action button */}
                    <div className="flex items-center gap-5">
                      <div className="text-right">
                        <p className="font-sans text-base font-medium tracking-tight text-foreground sm:text-lg">
                          By Enquiry
                        </p>
                        <p className="text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                          {selectedPaint.name} · {selectedInterior.name}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowEnquiry(true)}
                        className="cursor-pointer rounded-full bg-foreground px-6 py-2.5 text-[10px] font-medium uppercase tracking-[0.24em] text-background transition-all duration-300 hover:bg-silver focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
                      >
                        Enquire
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Scoped smoked-glass Enquiry Specification Overlay */}
            {showEnquiry && (
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="config-enquiry-title"
                className="absolute inset-0 z-40 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xl sm:p-8"
                onClick={() => setShowEnquiry(false)}
              >
                <div
                  className="w-full max-w-md rounded-3xl border border-white/15 bg-[rgba(14,15,19,0.88)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_30px_80px_rgba(0,0,0,0.9)] backdrop-blur-2xl sm:p-7"
                  onClick={(event) => event.stopPropagation()}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.28em] text-muted-foreground">
                        Archive Specification
                      </p>
                      <h3
                        id="config-enquiry-title"
                        className="mt-1.5 font-sans text-xl font-light uppercase text-foreground"
                      >
                        {vehicle.maker}{" "}
                        <span className="font-serif normal-case italic text-silver">
                          {vehicle.model}
                        </span>
                      </h3>
                    </div>
                    <button
                      type="button"
                      aria-label="Close specification sheet"
                      onClick={() => setShowEnquiry(false)}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/12 text-muted-foreground transition-colors hover:border-white/30 hover:text-foreground"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <dl className="mt-5 divide-y divide-white/[0.08] border-y border-white/[0.08] text-xs">
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="uppercase tracking-[0.2em] text-muted-foreground">Vehicle</dt>
                      <dd className="text-foreground">
                        {vehicle.year} · {vehicle.variant}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="uppercase tracking-[0.2em] text-muted-foreground">Exterior</dt>
                      <dd className="text-foreground">{selectedPaint.name}</dd>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="uppercase tracking-[0.2em] text-muted-foreground">Wheels</dt>
                      <dd className="text-foreground">
                        {selectedWheel.name} ({vehicle.diameterSpec})
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="uppercase tracking-[0.2em] text-muted-foreground">Trim</dt>
                      <dd className="text-foreground">{selectedTrim.name}</dd>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="uppercase tracking-[0.2em] text-muted-foreground">Interior</dt>
                      <dd className="text-foreground">{selectedInterior.name}</dd>
                    </div>
                  </dl>

                  <p className="mt-4 text-xs leading-6 text-muted-foreground">
                    Pricing is shared privately upon enquiry. Copy this specification brief to
                    include with your archive request.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={copySpecification}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-[10px] uppercase tracking-[0.22em] text-foreground transition-colors hover:border-white/30 hover:bg-white/[0.1]"
                    >
                      {copiedSpec ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-silver" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Spec
                        </>
                      )}
                    </button>
                    <a
                      href="#contact"
                      onClick={() => setShowEnquiry(false)}
                      className="inline-flex items-center rounded-full bg-foreground px-5 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-background transition-colors hover:bg-silver"
                    >
                      Contact Archive
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
