export interface PitchPageData {
  slug: string;
  rise: number;
  label: string;
  slashLabel: string;
  angleDeg: number;
  plumbCutDeg: number;
  gradePercent: number;
  multiplier: number;
  categoryLabel: string;
  ircShingleNote: string;
  metalNote: string;
  walkability: string;
  typicalUses: string;
  snowWaterNote: string;
}

const PITCH_SPECS: Array<{
  slug: string;
  rise: number;
  categoryLabel: string;
  ircShingleNote: string;
  metalNote: string;
  walkability: string;
  typicalUses: string;
  snowWaterNote: string;
}> = [
  {
    slug: "1-12-roof-pitch",
    rise: 1,
    categoryLabel: "Low-Slope Roof",
    ircShingleNote:
      "Not permitted for standard asphalt shingles under IRC R905.2.2 (2:12 minimum). Requires EPDM, TPO, PVC, modified bitumen, or mechanically seamed metal.",
    metalNote:
      "Use concealed-fastener standing seam panels rated down to 1:12 (or 1/2:12) with factory-applied seam sealant—avoid exposed-fastener ag panels.",
    walkability: "Very easy to walk, though standing water risk demands tight flashing details.",
    typicalUses: "Modern flat-style homes, porch sheds, breezeways, and low-clearance additions.",
    snowWaterNote: "Slow runoff; heavy snow loads linger longer, requiring stronger framing rafters.",
  },
  {
    slug: "2-12-roof-pitch",
    rise: 2,
    categoryLabel: "Minimum Shingle Slope",
    ircShingleNote:
      "Minimum legal slope for asphalt shingles under IRC R905.2.2. Double-layer underlayment (two overlapping felt or compliant synthetic courses) is mandatory.",
    metalNote:
      "Ideal for standing seam metal roofing; exposed-fastener panels generally prefer 3:12+ unless butyl tape sealant is used on every side lap.",
    walkability: "Easily walkable for installation and routine gutter or solar maintenance.",
    typicalUses: "Covered patios, lean-to additions, mid-century ranch roofs, and low sheds.",
    snowWaterNote: "Moderate drainage speed; ice-and-water shield is strongly recommended in northern climates.",
  },
  {
    slug: "3-12-roof-pitch",
    rise: 3,
    categoryLabel: "Low-Slope Residential",
    ircShingleNote:
      "Approved for asphalt shingles under IRC R905.2.2 with mandatory double-layer underlayment (since 3:12 is below the 4:12 single-layer threshold).",
    metalNote:
      "Meets the standard minimum pitch for exposed-fastener ribbed/ag metal panels (R-Panel / Tuff-Rib) and works excellently with standing seam metal.",
    walkability: "Very walkable; one of the easiest residential slopes for framing and solar mounting.",
    typicalUses: "Ranch-style homes, garage additions, carports, backyard sheds, and porch awnings.",
    snowWaterNote: "Reliable rain runoff, though wind-driven rain can still push under low-pitch laps without double felt.",
  },
  {
    slug: "3-5-12-roof-pitch",
    rise: 3.5,
    categoryLabel: "Low-Slope Residential",
    ircShingleNote:
      "Below 4:12, so IRC R905.2.2 still requires double-layer underlayment under asphalt shingles (or full ice-and-water membrane per local code).",
    metalNote:
      "Well suited for both standing seam and 36\" exposed-fastener ribbed steel roofing with standard eave overhangs.",
    walkability: "Comfortably walkable with good footing for DIY repairs and gutter cleaning.",
    typicalUses: "Low-profile suburban ranch homes, manufactured/modular roofs, and long porch overhangs.",
    snowWaterNote: "Slightly faster drainage than 3:12; check regional ground snow loads before spacing rafters 24\" O.C.",
  },
  {
    slug: "4-12-roof-pitch",
    rise: 4,
    categoryLabel: "Standard Walkable Gable",
    ircShingleNote:
      "Lowest standard slope permitting single-layer underlayment under asphalt shingles (IRC R905.2.2). Compatible with nearly all residential shingle lines.",
    metalNote:
      "Ideal slope for ribbed metal, corrugated steel, or standing seam panels with dependable shedding and clean ridge cap geometry.",
    walkability: "The gold standard for safe, comfortable foot traffic during roofing and solar installs.",
    typicalUses: "Suburban ranch homes, attached garages, workshops, pole barns, and gable sheds.",
    snowWaterNote: "Balanced rain shedding with manageable snow retention; cost-effective material usage (only 5.4% over flat area).",
  },
  {
    slug: "4-5-12-roof-pitch",
    rise: 4.5,
    categoryLabel: "Standard Residential",
    ircShingleNote:
      "Allows standard single-layer underlayment for asphalt shingles under IRC R905.2.2, plus cedar shakes and synthetic slate.",
    metalNote:
      "Great compatibility across standing seam, ag panels, and metal shingles with simple lap waterproofing.",
    walkability: "Comfortably walkable in dry weather with standard roofing shoes.",
    typicalUses: "Single-story ranch and hip-roof homes where builders want slightly taller curb appeal than 4:12.",
    snowWaterNote: "Clean rain shedding and moderate attic ventilation volume without steep-slope labor surcharges.",
  },
  {
    slug: "5-12-roof-pitch",
    rise: 5,
    categoryLabel: "Moderate Conventional Pitch",
    ircShingleNote:
      "Fully compatible with standard single-layer underlayment under asphalt, architectural, fiberglass, and concrete tile roofs.",
    metalNote:
      "Excellent shedding on exposed-fastener and standing seam panels; snow slides more easily than on 3:12–4:12 roofs.",
    walkability: "Still walkable for most roofers in dry conditions without roof jacks, though harnesses are good practice.",
    typicalUses: "Classic American hip roofs, ranch homes, detached garages, and two-story suburban builds.",
    snowWaterNote: "Strong rainfall clearance and extra attic height for HVAC trunks and blown-in insulation.",
  },
  {
    slug: "6-12-roof-pitch",
    rise: 6,
    categoryLabel: "Classic Colonial Pitch",
    ircShingleNote:
      "Compatible with all standard asphalt shingles, wood shakes, slate, and tile using single-layer underlayment.",
    metalNote:
      "Very popular for standing seam and ribbed metal homes; note snow guards are advised above doorways in heavy-snow states.",
    walkability: "Upper comfort edge for walking unaided—roof brackets, toe boards, or harnesses improve safety.",
    typicalUses: "Colonials, Cape Cods, craftsman homes, and traditional suburban gables.",
    snowWaterNote: "Excellent drainage and balanced wind resistance; adds 11.8% area over flat footprint.",
  },
  {
    slug: "7-12-roof-pitch",
    rise: 7,
    categoryLabel: "Steep Walkable Transition",
    ircShingleNote:
      "Full shingle, slate, and architectural tile compatibility with single-layer underlayment.",
    metalNote:
      "Metal roofs shed rain and snow rapidly at 7:12; budget for snow retention rails above walkways and decks.",
    walkability: "Steep—many contractors begin requiring roof jacks, cougar paws, or fall-arrest harnesses.",
    typicalUses: "Modern farmhouses, Craftsman gables, northern snow-belt homes, and accent dormers.",
    snowWaterNote: "Adds 15.8% sloped area over flat footprint; sheds wet snow and debris quickly.",
  },
  {
    slug: "8-12-roof-pitch",
    rise: 8,
    categoryLabel: "Steep Snow-Belt Pitch",
    ircShingleNote:
      "Supports asphalt, architectural, slate, and cedar roofs with single-layer underlayment. Expect steeper-slope labor add-ons (typically 7:12–9:12 tier).",
    metalNote:
      "Superior water and snow shedding on both standing seam and stone-coated steel; slippery when wet or dusty—use staging.",
    walkability: "Not comfortably walkable without roof brackets, staging planks, or safety harnesses.",
    typicalUses: "Snow-zone homes, Tudor/Colonial revivals, bonus-room attics, and steep front gables.",
    snowWaterNote: "Adds 20.2% surface area over flat footprint; rapidly sheds heavy snow loads.",
  },
  {
    slug: "9-12-roof-pitch",
    rise: 9,
    categoryLabel: "Steep Attic Pitch",
    ircShingleNote:
      "Compatible with all steep-slope materials; installers typically charge steep-pitch labor and require toe boards or staging.",
    metalNote:
      "Ideal for fast-shedding architectural metal; verify fastener and snow-guard layout above gutters.",
    walkability: "Too steep for free walking—always use harnesses, roof jacks, or scaffolding.",
    typicalUses: "Cape Cod half-stories, barn dormers, mountain cabins, and steep farmhouse roofs.",
    snowWaterNote: "Exact 1.2500× slope multiplier makes estimating area from flat blueprints very quick (+25%).",
  },
  {
    slug: "10-12-roof-pitch",
    rise: 10,
    categoryLabel: "Very Steep Architectural",
    ircShingleNote:
      "All steep-slope coverings work, with extra nail-count checks (6-nail high-slope pattern) per shingle manufacturer instructions.",
    metalNote:
      "Standing seam metal is especially durable here with minimal debris buildup; snow guards are critical in winter zones.",
    walkability: "Requires professional steep-slope staging, brackets, and full fall protection.",
    typicalUses: "Victorian homes, steep gable accents, lofted cabins, and mountain chalets.",
    snowWaterNote: "Adds 30.2% area over flat footprint; provides generous loft headroom.",
  },
  {
    slug: "11-12-roof-pitch",
    rise: 11,
    categoryLabel: "Very Steep / Feature Pitch",
    ircShingleNote:
      "Check manufacturer steep-slope nailing rules (often 6 nails per shingle plus hand-sealing tabs in cold weather).",
    metalNote:
      "Concealed-fastener standing seam offers dramatic architectural lines with near-zero ponding risk.",
    walkability: "Non-walkable without full scaffolding, roof brackets, or lift access.",
    typicalUses: "Gothic gables, steep turrets, custom dormers, and upper-story chalet roofs.",
    snowWaterNote: "Adds 35.7% surface area over flat footprint; almost instant rain shedding.",
  },
  {
    slug: "12-12-roof-pitch",
    rise: 12,
    categoryLabel: "45° Steep / A-Frame",
    ircShingleNote:
      "True 45-degree slope (100% grade). Follow manufacturer steep-slope nailing patterns (typically 6 nails per shingle) and plan steep-slope staging.",
    metalNote:
      "Classic choice for A-frame cabins and alpine builds—zero snow accumulation if unguarded, so add heavy-duty snow stops.",
    walkability: "Not walkable—requires lifts, harnesses, or secured roofing jacks for all work.",
    typicalUses: "A-frame cabins, steep alpine chalets, dramatic dormers, and Tudor peaks.",
    snowWaterNote: "Slope multiplier is √2 ≈ 1.4142× (+41.4% surface area vs. flat horizontal footprint).",
  },
];

export const PITCH_PAGES: PitchPageData[] = PITCH_SPECS.map((spec) => {
  const angleDeg = (Math.atan(spec.rise / 12) * 180) / Math.PI;
  const plumbCutDeg = 90 - angleDeg;
  const gradePercent = (spec.rise / 12) * 100;
  const multiplier = Math.sqrt(1 + (spec.rise / 12) ** 2);
  const riseLabel = Number.isInteger(spec.rise) ? String(spec.rise) : spec.rise.toFixed(1);

  return {
    ...spec,
    label: `${riseLabel}:12`,
    slashLabel: `${riseLabel}/12`,
    angleDeg,
    plumbCutDeg,
    gradePercent,
    multiplier,
  };
});

export function getPitchPageBySlug(slug: string): PitchPageData | undefined {
  return PITCH_PAGES.find((p) => p.slug === slug);
}

export function formatFeetInches(feetDecimal: number): string {
  const totalInches = Math.round(feetDecimal * 12 * 16) / 16;
  const ft = Math.floor(totalInches / 12);
  const remIn = totalInches - ft * 12;
  const wholeIn = Math.floor(remIn);
  const sixteenths = Math.round((remIn - wholeIn) * 16);
  const adjIn = sixteenths === 16 ? wholeIn + 1 : wholeIn;
  const adjFt = adjIn === 12 ? ft + 1 : ft;
  const finalIn = adjIn === 12 ? 0 : adjIn;
  const finalSixteenths = sixteenths === 16 ? 0 : sixteenths;

  if (finalSixteenths === 0) return `${adjFt}'-${finalIn}"`;
  let num = finalSixteenths;
  let den = 16;
  while (num % 2 === 0 && den > 1) {
    num /= 2;
    den /= 2;
  }
  return `${adjFt}'-${finalIn} ${num}/${den}"`;
}
