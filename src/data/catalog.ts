export type TradeCategoryId = "stairs" | "roofing" | "electrical" | "solar-hvac";

export interface CategoryMeta {
  id: TradeCategoryId;
  name: string;
  shortName: string;
  href: string;
  description: string;
  accent: string;
  badgeText: string;
}

export interface ToolMeta {
  slug: string;
  href: string;
  category: TradeCategoryId;
  title: string;
  shortTitle: string;
  description: string;
  has3D: boolean;
  codeStandard: string;
  badge?: string;
}

export const SITE_URL = "https://www.buildspec3d.com";
export const SITE_NAME = "BuildSpec3D";

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "stairs",
    name: "Stairs & Stringers",
    shortName: "Stairs 3D",
    href: "/stairs",
    description:
      "Interactive 3D stair stringer, landing, deck stair, and poured concrete step calculators built to US IRC dimensions.",
    accent: "blue",
    badgeText: "IRC 3D Carpentry",
  },
  {
    id: "roofing",
    name: "Roofing & Framing",
    shortName: "Roofing 3D",
    href: "/roofing",
    description:
      "3D roof pitch, common/hip rafter length, roofing square, bundle, and standing-seam metal roofing estimators.",
    accent: "amber",
    badgeText: "Roof Framing & Slope",
  },
  {
    id: "electrical",
    name: "US NEC Electrical",
    shortName: "Electrical",
    href: "/electrical",
    description:
      "Voltage drop, NEC Chapter 9 conduit fill, wire gauge ampacity, Watts-to-Amps, and backup generator sizing tools.",
    accent: "emerald",
    badgeText: "NEC 2023 Tables",
  },
  {
    id: "solar-hvac",
    name: "Solar & Energy",
    shortName: "Solar & kWh",
    href: "/solar-hvac",
    description:
      "US rooftop solar array sizing, battery backup planning, and monthly appliance electricity cost calculators.",
    accent: "sky",
    badgeText: "Solar & kWh",
  },
];

export const TOOLS: ToolMeta[] = [
  // Stairs
  {
    slug: "stringer-calculator",
    href: "/stairs/stringer-calculator",
    category: "stairs",
    title: "3D Stair Stringer Calculator",
    shortTitle: "Stair Stringer 3D",
    description:
      "Calculate exact step count, riser height, tread depth, stringer board length, and IRC compliance with a live 3D cut preview.",
    has3D: true,
    codeStandard: "IRC R311.7",
    badge: "3D Interactive",
  },
  {
    slug: "stair-calculator-with-landing",
    href: "/stairs/stair-calculator-with-landing",
    category: "stairs",
    title: "Stair Calculator with Landing (3D L-Shape & Straight)",
    shortTitle: "Stairs with Landing",
    description:
      "Design straight-run or L-shaped 90-degree stairs with an intermediate landing platform, double stringers, and full lumber cut list.",
    has3D: true,
    codeStandard: "IRC R311.7.6",
    badge: "3D Interactive",
  },
  {
    slug: "deck-stairs-calculator",
    href: "/stairs/deck-stairs-calculator",
    category: "stairs",
    title: "Deck Stair Stringer Calculator",
    shortTitle: "Deck Stairs 3D",
    description:
      "Size pressure-treated 2×12 exterior deck stringers, double-rim hanger drops, and deck-board treads from ground to deck surface.",
    has3D: true,
    codeStandard: "IRC R311.7 / DCA6",
    badge: "3D Interactive",
  },
  {
    slug: "concrete-steps-calculator",
    href: "/stairs/concrete-steps-calculator",
    category: "stairs",
    title: "Concrete Steps & Porch Stairs Calculator",
    shortTitle: "Concrete Steps 3D",
    description:
      "Calculate poured concrete volume in cubic yards and 60 lb / 80 lb concrete bag counts for solid porch and entryway steps in 3D.",
    has3D: true,
    codeStandard: "IRC R311.7 / ACI",
    badge: "3D + Concrete Bags",
  },

  // Roofing
  {
    slug: "pitch-calculator",
    href: "/roofing/pitch-calculator",
    category: "roofing",
    title: "3D Roof Pitch & Slope Calculator",
    shortTitle: "Roof Pitch 3D",
    description:
      "Convert rise and run into x:12 roof pitch, roof angle in degrees, slope multiplier factor, and visual 3D gable geometry.",
    has3D: true,
    codeStandard: "ASCE / IRC R802",
    badge: "3D Interactive",
  },
  {
    slug: "rafter-length-calculator",
    href: "/roofing/rafter-length-calculator",
    category: "roofing",
    title: "3D Rafter Length & Birdsmouth Calculator",
    shortTitle: "Rafter Length 3D",
    description:
      "Compute common rafter length, plumb cut angle, seat cut, overhang tail, ridge deduction, and 3D rafter spacing layout.",
    has3D: true,
    codeStandard: "IRC R802.4",
    badge: "3D Cut Sheet",
  },
  {
    slug: "shingle-calculator",
    href: "/roofing/shingle-calculator",
    category: "roofing",
    title: "Roof Shingle & Bundle Calculator",
    shortTitle: "Shingle Bundles",
    description:
      "Estimate roofing squares, architectural shingle bundles, underlayment rolls, ridge cap, and drip edge with pitch adjustment.",
    has3D: true,
    codeStandard: "ASTM D3462",
    badge: "Pitch-Adjusted",
  },
  {
    slug: "roof-square-calculator",
    href: "/roofing/roof-square-calculator",
    category: "roofing",
    title: "Roof Square & Pitch Area Calculator",
    shortTitle: "Roof Square Area",
    description:
      "Turn house footprint dimensions and roof pitch into true sloped surface area in sq ft and 100 sq ft roofing squares.",
    has3D: true,
    codeStandard: "1 Square = 100 sq ft",
  },
  {
    slug: "metal-roofing-calculator",
    href: "/roofing/metal-roofing-calculator",
    category: "roofing",
    title: "Metal Roofing Panel & Sheet Calculator",
    shortTitle: "Metal Roofing 3D",
    description:
      "Calculate corrugated or standing-seam metal roof panel counts, panel cut lengths, exposed screw counts, and ridge cap pieces.",
    has3D: true,
    codeStandard: "36\" & 16\" Seam Panels",
  },

  // Electrical
  {
    slug: "voltage-drop-calculator",
    href: "/electrical/voltage-drop-calculator",
    category: "electrical",
    title: "Voltage Drop Calculator (NEC Copper & Aluminum)",
    shortTitle: "Voltage Drop",
    description:
      "Calculate single-phase and 3-phase voltage drop percentage, recommended AWG wire upsize, and safe NEC 3% / 5% branch limits.",
    has3D: false,
    codeStandard: "NEC 210.19 / Ch. 9",
    badge: "NEC 3% Check",
  },
  {
    slug: "conduit-fill-calculator",
    href: "/electrical/conduit-fill-calculator",
    category: "electrical",
    title: "Conduit Fill Calculator (EMT, PVC, RMC)",
    shortTitle: "Conduit Fill",
    description:
      "Verify NEC Chapter 9 Table 1 conduit fill percentage (40% max for 3+ wires) with a live visual conduit cross-section diagram.",
    has3D: false,
    codeStandard: "NEC Chapter 9",
    badge: "Live Cross-Section",
  },
  {
    slug: "wire-gauge-calculator",
    href: "/electrical/wire-gauge-calculator",
    category: "electrical",
    title: "Wire Gauge & AWG Size Calculator",
    shortTitle: "Wire Gauge AWG",
    description:
      "Determine minimum copper or aluminum AWG conductor size combining NEC 310.16 ampacity and long-run voltage drop.",
    has3D: false,
    codeStandard: "NEC 310.16",
  },
  {
    slug: "nec-ampacity-chart",
    href: "/electrical/nec-ampacity-chart",
    category: "electrical",
    title: "Interactive NEC Wire Ampacity Chart (Table 310.16)",
    shortTitle: "NEC Ampacity Chart",
    description:
      "Searchable 60°C, 75°C, and 90°C copper and aluminum wire ampacity lookup table with ambient temperature and conductor derating.",
    has3D: false,
    codeStandard: "NEC 310.16 / 310.15",
  },
  {
    slug: "watts-to-amps-calculator",
    href: "/electrical/watts-to-amps-calculator",
    category: "electrical",
    title: "Watts to Amps & Amps to Watts Calculator",
    shortTitle: "Watts ↔ Amps",
    description:
      "Convert Watts, kW, Amps, and kVA across DC, 120V/240V single-phase, and 208V/480V three-phase circuits with power factor.",
    has3D: false,
    codeStandard: "DC / 1Φ / 3Φ AC",
  },
  {
    slug: "generator-size-calculator",
    href: "/electrical/generator-size-calculator",
    category: "electrical",
    title: "Home Backup Generator Size Calculator",
    shortTitle: "Generator Sizing",
    description:
      "Sum running watts and motor starting surge watts for HVAC, well pumps, refrigerators, and lights to size a portable or standby generator.",
    has3D: false,
    codeStandard: "Running + Surge kW",
  },

  // Solar & Energy
  {
    slug: "solar-panel-calculator",
    href: "/solar-hvac/solar-panel-calculator",
    category: "solar-hvac",
    title: "Solar Panel & System Size Calculator",
    shortTitle: "Solar Array Size",
    description:
      "Size your US rooftop solar kW array, panel count, roof square footage, and estimated annual kWh offset by sun-hours.",
    has3D: false,
    codeStandard: "NREL Sun Hours",
    badge: "US Sun Zones",
  },
  {
    slug: "electricity-cost-calculator",
    href: "/solar-hvac/electricity-cost-calculator",
    category: "solar-hvac",
    title: "Electricity Cost & kWh Usage Calculator",
    shortTitle: "Electricity Cost",
    description:
      "Compute daily, monthly, and annual utility costs in USD for appliances, EV chargers, space heaters, and HVAC units.",
    has3D: false,
    codeStandard: "USD / kWh",
  },
];

export function getToolsByCategory(category: TradeCategoryId): ToolMeta[] {
  return TOOLS.filter((t) => t.category === category);
}
