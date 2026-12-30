export interface WattsPageData {
  slug: string;
  watts: number;
  initialPhase: "dc" | "single" | "three";
  initialVoltage: number;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  directAnswer: string;
  applianceExamples: string;
  wireNote: string;
  isVoltageFocus?: boolean;
}

export const STANDARD_US_BREAKERS = [
  15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100, 125, 150, 175, 200,
];

export function nextContinuousBreaker(amps: number): number {
  const required = amps * 1.25;
  return (
    STANDARD_US_BREAKERS.find((b) => b >= required) ?? Math.ceil(required / 50) * 50
  );
}

export const WATTS_PAGES: WattsPageData[] = [
  {
    slug: "12v",
    watts: 150,
    initialPhase: "dc",
    initialVoltage: 12,
    isVoltageFocus: true,
    title: "Watts to Amps at 12V DC",
    metaTitle: "Watts to Amps at 12V DC — Chart, Formula & Wire Gauge",
    metaDescription:
      "Convert any wattage to amps at 12V DC for RVs, solar batteries, inverters, and marine wiring. Includes 10W–5,000W table and real inverter loss note.",
    h1: "Watts to Amps at 12V DC Calculator & Chart",
    subtitle:
      "Convert battery, solar, RV, and automotive DC loads into exact 12-volt amperage—plus inverter efficiency and cable fuse guidance.",
    directAnswer:
      "At 12V DC, divide watts directly by 12 (Amps = Watts ÷ 12). For example, 150W draws 12.50A, 1,000W draws 83.33A, and 2,000W draws 166.67A—before adding 10%–15% for AC inverter losses.",
    applianceExamples:
      "12V LED strips, diesel heaters, CPAPs, 12V fridge compressors, RV roof fans, automotive winches, and pure sine wave inverters.",
    wireNote:
      "Low-voltage 12V DC circuits carry 10× the current of 120V AC at the same wattage. Keep runs short and use our Voltage Drop Calculator to stay under 3% drop.",
  },
  {
    slug: "150-watts-to-amps",
    watts: 150,
    initialPhase: "dc",
    initialVoltage: 12,
    title: "150 Watts to Amps",
    metaTitle: "150 Watts to Amps — 12V DC, 120V & 240V Conversion",
    metaDescription:
      "150 watts equals 12.50 amps at 12V DC, 1.25 amps at 120V AC, and 0.63 amps at 240V AC. Includes formulas, breaker guidance, and interactive calculator.",
    h1: "150 Watts to Amps Calculator (12V, 120V, 240V)",
    subtitle:
      "Exact current draw for a 150W load across 12V/24V/48V DC batteries, standard US 120V/240V circuits, and 3-phase power.",
    directAnswer:
      "150 watts equals 12.50 amps at 12V DC (or 6.25A at 24V DC), 1.25 amps at 120V AC, and 0.63 amps at 240V AC at unity power factor (PF = 1.0).",
    applianceExamples:
      "Small 12V car inverters, 4K TVs, compact gaming laptops, aquarium heaters, soldering irons, and floodlight fixtures.",
    wireNote:
      "On a standard 120V/15A household circuit, 150W uses under 9% of breaker capacity. On a 12V DC car cigarette socket (usually 10A–15A fused), 150W is near the upper limit.",
  },
  {
    slug: "200-watts-to-amps",
    watts: 200,
    initialPhase: "single",
    initialVoltage: 120,
    title: "200 Watts to Amps",
    metaTitle: "200 Watts to Amps — 12V DC, 120V & 240V Conversion",
    metaDescription:
      "200 watts draws 16.67A at 12V DC, 1.67A at 120V AC, and 0.83A at 240V AC. Check exact DC/AC amperage, breaker sizing, and wire gauge.",
    h1: "200 Watts to Amps Calculator (12V, 120V, 240V)",
    subtitle:
      "Convert a 200W solar panel, TV, monitor, or power supply into exact amps for DC battery banks and US AC outlets.",
    directAnswer:
      "200 watts draws 16.67 amps at 12V DC, 8.33 amps at 24V DC, 1.67 amps at 120V AC, and 0.83 amps at 240V AC (PF = 1.0).",
    applianceExamples:
      "200W rooftop RV solar panels, small desktop PCs, LED grow lights, outdoor landscape transformers, and chest freezers (running).",
    wireNote:
      "A 200W 12V solar array produces ~16.7A peak theoretical current (use a 20A–25A charge controller and size wires for distance voltage drop).",
  },
  {
    slug: "350-watts-to-amps",
    watts: 350,
    initialPhase: "single",
    initialVoltage: 120,
    title: "350 Watts to Amps",
    metaTitle: "350 Watts to Amps — 12V DC, 120V & 240V Conversion",
    metaDescription:
      "350 watts draws 2.92A at 120V AC, 1.46A at 240V AC, and 29.17A at 12V DC. Full voltage table, power factor note, and interactive calculator.",
    h1: "350 Watts to Amps Calculator (12V, 120V, 240V)",
    subtitle:
      "Find exact amp draw for a 350-watt appliance, workstation, or solar panel across DC, single-phase, and three-phase circuits.",
    directAnswer:
      "350 watts equals 2.92 amps at 120V AC, 1.46 amps at 240V AC, and 29.17 amps at 12V DC (unity power factor).",
    applianceExamples:
      "350W–400W residential solar panels, mid-range desktop PCs, kitchen blenders, small workshop fans, and energy-star refrigerators.",
    wireNote:
      "For motor loads like fans or refrigerators at 350W (PF ~0.80–0.85), real current at 120V climbs to ~3.4A–3.6A—use the Power Factor input above to adjust.",
  },
  {
    slug: "1500-watts-to-amps",
    watts: 1500,
    initialPhase: "single",
    initialVoltage: 120,
    title: "1,500 Watts to Amps",
    metaTitle: "1500 Watts to Amps — 120V Breaker Limit & 12V/240V Chart",
    metaDescription:
      "1,500 watts draws 12.50A at 120V AC (over the 12A 80% continuous limit of a 15A breaker), 6.25A at 240V AC, and 125.00A at 12V DC.",
    h1: "1,500 Watts to Amps Calculator (Breaker & NEC Check)",
    subtitle:
      "Check why a 1,500W space heater or hair dryer maxes out a 15A household circuit—and exact amps at 12V, 24V, 120V, and 240V.",
    directAnswer:
      "1,500 watts draws 12.50 amps at 120V AC, 6.25 amps at 240V AC, and 125.00 amps at 12V DC. At 120V, 12.5A exceeds the 12A (1,440W) NEC 80% continuous load limit of a 15A breaker, so continuous 3+ hour loads need a 20A circuit.",
    applianceExamples:
      "Portable ceramic/oil space heaters, hair dryers, electric kettles, toaster ovens, irons, and large microwaves.",
    wireNote:
      "Avoid plugging two 1,500W heaters into the same 15A or 20A circuit—combined draw hits 25A at 120V and trips the breaker immediately.",
  },
  {
    slug: "1700-watts-to-amps",
    watts: 1700,
    initialPhase: "single",
    initialVoltage: 120,
    title: "1,700 Watts to Amps",
    metaTitle: "1700 Watts to Amps — 120V, 240V & 12V DC Conversion",
    metaDescription:
      "1,700 watts equals 14.17 amps at 120V AC, 7.08 amps at 240V AC, and 141.67 amps at 12V DC. Check recommended breaker size and wire gauge.",
    h1: "1,700 Watts to Amps Calculator (120V, 240V, 12V)",
    subtitle:
      "Size circuits cleanly for a 1,700-watt microwave, induction cooktop, toaster, or kettle across standard US voltages.",
    directAnswer:
      "1,700 watts draws 14.17 amps at 120V AC, 7.08 amps at 240V AC, and 141.67 amps at 12V DC (PF = 1.0). Because 14.17A leaves almost no headroom on a 15A breaker, a dedicated 20A/120V circuit (16A continuous limit) is recommended.",
    applianceExamples:
      "Countertop microwaves, induction hot plates, air fryers, espresso machines, and heavy-duty garment steamers.",
    wireNote:
      "At 120V AC, a 1,700W continuous load requires a 20A breaker paired with at least 12 AWG copper wire per NEC Table 310.16.",
  },
  {
    slug: "2000-watts-to-amps",
    watts: 2000,
    initialPhase: "single",
    initialVoltage: 120,
    title: "2,000 Watts to Amps",
    metaTitle: "2000 Watts to Amps — 12V Inverter, 120V & 240V Guide",
    metaDescription:
      "2,000 watts equals 166.67A at 12V DC (~185–195A w/ inverter loss), 16.67A at 120V AC, and 8.33A at 240V AC. Includes breaker & wire notes.",
    h1: "2,000 Watts to Amps Calculator (12V, 120V, 240V)",
    subtitle:
      "Exact current draw for 2,000W inverters, RV generators, table saws, and electric heaters—with NEC 80% continuous breaker check.",
    directAnswer:
      "2,000 watts draws 16.67 amps at 120V AC, 8.33 amps at 240V AC, and 166.67 amps at 12V DC (often ~185–195A after inverter efficiency losses). For continuous 3+ hour loads at 120V, 16.67A exceeds a 20A breaker's 16A limit—step up to 25A or 240V.",
    applianceExamples:
      "2,000W pure sine wave inverters, portable inverter generators, electric grills, heat guns, and large shop vacs.",
    wireNote:
      "Wiring a 2,000W inverter on a 12V battery bank calls for heavy 2/0 AWG or 4/0 AWG copper cables, a Class-T fuse (~225A–250A), and runs as short as possible.",
  },
  {
    slug: "2800-watts-to-amps",
    watts: 2800,
    initialPhase: "single",
    initialVoltage: 240,
    title: "2,800 Watts to Amps",
    metaTitle: "2800 Watts to Amps — 120V, 240V & 3-Phase Conversion",
    metaDescription:
      "2,800 watts equals 23.33A at 120V AC, 11.67A at 240V AC, and 233.33A at 12V DC. Check recommended US breaker size and wire gauge.",
    h1: "2,800 Watts to Amps Calculator (120V, 240V & 12V)",
    subtitle:
      "Exact amperage and US breaker sizing for a 2,800-watt garage heater, air compressor, or window AC unit.",
    directAnswer:
      "2,800 watts equals 11.67 amps at 240V AC, 23.33 amps at 120V AC, and 233.33 amps at 12V DC (unity power factor). On 120V it exceeds a standard 20A outlet and requires a 30A circuit; on 240V it fits comfortably on a 15A–20A double-pole breaker.",
    applianceExamples:
      "Small 240V garage heaters, RV rooftop AC units (peak running), high-draw tea boilers, and mid-size shop air compressors.",
    wireNote:
      "Moving a 2,800W load from 120V to 240V cuts current in half (from 23.3A to 11.7A), letting you run smaller 12 AWG or 14 AWG copper conductors safely.",
  },
  {
    slug: "5000-watts-to-amps",
    watts: 5000,
    initialPhase: "single",
    initialVoltage: 240,
    title: "5,000 Watts to Amps",
    metaTitle: "5000 Watts to Amps — 240V, 120V & Breaker Sizing",
    metaDescription:
      "5,000 watts equals 20.83A at 240V AC (requires 30A breaker for continuous loads), 41.67A at 120V AC, and 13.88A at 208V 3-phase (PF 1.0).",
    h1: "5,000 Watts to Amps Calculator (240V, 120V, 3-Phase)",
    subtitle:
      "Convert 5 kW water heaters, garage heaters, dryers, and solar inverters into exact amps and standard US breaker sizes.",
    directAnswer:
      "5,000 watts (5 kW) draws 20.83 amps at 240V single-phase AC, 41.67 amps at 120V AC, and 13.88 amps at 208V three-phase AC (PF = 1.0). For continuous 240V use (125% rule: 26.04A), install a 30A double-pole breaker with 10 AWG copper.",
    applianceExamples:
      "Electric tank water heaters (4,500–5,500W), 5 kW electric garage heaters, electric clothes dryers, and 5 kW hybrid solar inverters.",
    wireNote:
      "Standard 5,000W 240V heaters are wired with 10 AWG copper (30A max breaker per NEC 240.4(D) small-conductor rule).",
  },
  {
    slug: "10000-watts-to-amps",
    watts: 10000,
    initialPhase: "single",
    initialVoltage: 240,
    title: "10,000 Watts to Amps",
    metaTitle: "10000 Watts to Amps — 240V, 208V/480V 3-Phase & Breaker",
    metaDescription:
      "10,000 watts (10 kW) draws 41.67A at 240V single-phase (60A continuous breaker), 27.76A at 208V 3-phase, and 12.03A at 480V 3-phase.",
    h1: "10,000 Watts to Amps Calculator (10 kW US Circuits)",
    subtitle:
      "Size 240V EV chargers, electric furnaces, ranges, and commercial 3-phase 10 kW loads with NEC 125% continuous breaker sizing.",
    directAnswer:
      "10,000 watts (10 kW) draws 41.67 amps at 240V single-phase AC, 27.76 amps at 208V three-phase AC, and 12.03 amps at 480V three-phase AC (PF = 1.0). Under NEC's 125% continuous rule (52.08A), a continuous 10 kW load on 240V requires a 60A breaker.",
    applianceExamples:
      "Level 2 EV chargers (~9.6–11.5 kW), 10 kW backup generators, electric strip-heat air handlers, and commercial kitchen ranges.",
    wireNote:
      "For a 60A continuous 240V EV/heater circuit, typically use 6 AWG THHN copper in conduit (75°C column = 65A) or verify NM-B 60°C limits (6/3 NM-B is rated 55A!).",
  },
];

export function getWattsPageBySlug(slug: string): WattsPageData | undefined {
  return WATTS_PAGES.find((p) => p.slug === slug);
}
