import { SITE_NAME, SITE_URL } from "@/data/catalog";

const PITCH_ROWS = [1, 2, 3, 3.5, 4, 4.5, 5, 6, 7, 8, 9, 10, 11, 12].map((p) => {
  const deg = (Math.atan(p / 12) * (180 / Math.PI)).toFixed(2);
  const grade = ((p / 12) * 100).toFixed(2);
  const mult = Math.sqrt(1 + (p / 12) ** 2).toFixed(4);
  const note =
    p < 2
      ? "Low-slope membrane / standing seam metal only (below IRC asphalt shingle min)"
      : p < 4
        ? "IRC R905.2.2 asphalt shingles allowed with double-layer underlayment"
        : p < 7
          ? "Standard walkable gable/ranch roof; single-layer underlayment"
          : p < 10
            ? "Steep slope; snow-shedding; roofing staging recommended"
            : "Very steep / A-frame / dormer; harness & steep-slope installation";
  return `| ${p}:12 | ${deg}° | ${grade}% | ${mult}× | ${note} |`;
});

const WATTS_ROWS = [50, 100, 150, 200, 350, 500, 1000, 1500, 1700, 2000, 2800, 5000, 10000].map(
  (w) =>
    `| ${w.toLocaleString()} W | ${(w / 12).toFixed(2)} A | ${(w / 120).toFixed(2)} A | ${(w / 240).toFixed(2)} A |`
);

export function GET() {
  const body = `# ${SITE_NAME} — Full Engineering Reference (llms-full.txt)

Canonical site: ${SITE_URL}
Standards index: ${SITE_URL}/editorial-standards
Last reviewed: 2026-12-26
Disclaimer: All values are deterministic reference math and planning estimates for US residential work. Confirm local Authority Having Jurisdiction (AHJ) amendments before pulling permits or cutting materials.

---

## 1. Nominal vs. Actual Dressed US Lumber Dimensions (PS 20)

| Nominal | Actual Dressed Size | Common Structural Use |
| :--- | :--- | :--- |
| 2×4 | 1.5" × 3.5" | Stud walls, light trusses, wall plates |
| 2×6 | 1.5" × 5.5" | Exterior walls, rafters, deck framing |
| 2×8 | 1.5" × 7.25" | Roof rafters, deck joists |
| 2×10 | 1.5" × 9.25" | Long-span rafters, floor joists |
| 2×12 | 1.5" × 11.25" | Notched stair stringers, heavy headers |
| 5/4×6 decking | 1.0" × 5.5" | Exterior deck treads and decking |

---

## 2. Stair Stringer Rules (US IRC R311.7)

Source tools: ${SITE_URL}/stairs/stringer-calculator, ${SITE_URL}/stairs/deck-stairs-calculator, ${SITE_URL}/stairs/stair-calculator-with-landing, ${SITE_URL}/stairs/concrete-steps-calculator

- Maximum riser height: 7-3/4" (7.75 in) per IRC R311.7.5.1
- Maximum riser variance within a flight: 3/8" (0.375 in)
- Minimum tread depth (without nosing): 10" per IRC R311.7.5.2
- Minimum clear stair width: 36"
- Minimum headroom: 6'-8" (80")
- Maximum vertical rise per flight before landing: 12'-7" (151") per IRC R311.7.3
- Minimum landing depth in direction of travel: 36" per IRC R311.7.6
- Minimum uncut throat depth on 2×12 notched stringer: 3-1/2" (5" recommended for long spans)
- Formulas:
  - Individual Riser = Total Rise ÷ Number of Risers
  - Total Run = Number of Treads × Tread Depth
  - Diagonal Stringer Length = sqrt(Total Rise² + Total Run²)
  - Concrete yield: 80 lb bag = 0.60 cu ft (45 bags/cu yd); 60 lb bag = 0.45 cu ft (60 bags/cu yd)

---

## 3. Roof Pitch Conversion Table (1:12 to 12:12)

Source tool: ${SITE_URL}/roofing/pitch-calculator
Formulas:
- Angle (degrees) = atan(rise / 12) × (180 / π)
- Percent Grade = (rise / 12) × 100
- Slope Multiplier = sqrt(1 + (rise / 12)²)
- Effective Rafter Run = (Building Span ÷ 2) − (Ridge Board Thickness ÷ 2)
- Rafter Line Length = Effective Run × Slope Multiplier

| Pitch (x:12) | Angle (°) | Grade (%) | Multiplier | IRC / Roofing Note |
| :--- | :--- | :--- | :--- | :--- |
${PITCH_ROWS.join("\n")}

---

## 4. Roofing Material Constants & Metal vs. Shingle Guide

Source tools: ${SITE_URL}/roofing/metal-roofing-calculator, ${SITE_URL}/roofing/shingle-calculator, ${SITE_URL}/roofing/roof-square-calculator

- 1 roofing square = 100 sq ft of sloped roof surface
- Standard asphalt shingles = 3 bundles per roofing square (~33.3 sq ft/bundle)
- Standard ribbed metal roof panel (Ag / R-Panel / Tuff-Rib) = 38" overall width, 36" (3 ft) net coverage width
- Standing seam concealed-fastener panel = typically 16" net coverage width
- Exposed-fastener metal roof screws = ~70–85 neoprene-washer screws per square (100 sq ft)
- Typical US installed cost ranges (approximate 2026 national planning ranges, varies by region, pitch, tear-off, and complexity):
  - Asphalt architectural shingles: ~$4.00–$6.50 / sq ft installed (20–30 yr lifespan)
  - Exposed-fastener ribbed metal: ~$5.50–$9.00 / sq ft installed (30–45 yr lifespan)
  - Standing seam metal: ~$10.00–$16.00 / sq ft installed (40–70 yr lifespan)
- Note on house size vs. roof area: a 1,500 sq ft single-story ranch footprint with overhangs and a 6:12 pitch typically yields ~1,850–2,050 sq ft of actual sloped roof area (~18.5–20.5 squares).

---

## 5. Electrical Formulas & Watts-to-Amps Lookup Table

Source tools: ${SITE_URL}/electrical/watts-to-amps-calculator, ${SITE_URL}/electrical/wire-gauge-calculator, ${SITE_URL}/electrical/voltage-drop-calculator, ${SITE_URL}/electrical/nec-ampacity-chart, ${SITE_URL}/electrical/conduit-fill-calculator

Formulas:
- DC: Amps = Watts ÷ Volts
- Single-phase AC: Amps = Watts ÷ (Volts × Power Factor)
- Three-phase AC: Amps = Watts ÷ (sqrt(3) × Volts × Power Factor)
- Voltage drop (NEC K constants): Copper K = 12.9, Aluminum K = 21.2
- Target voltage drop (NEC 210.19): ≤ 3% branch circuit, ≤ 5% combined feeder + branch
- NEC 80% continuous load rule (3+ hours): Max continuous amps = 0.80 × breaker rating (15A breaker = 12A / 1,440W at 120V; 20A breaker = 16A / 1,920W at 120V)
- NEC Chapter 9 Table 1 conduit fill limits: 53% (1 conductor), 31% (2 conductors), 40% (3+ conductors), 60% (nipples ≤ 24")

Quick Reference (unity power factor, PF = 1.0):

| Watts | 12V DC | 120V AC (1Φ) | 240V AC (1Φ) |
| :--- | :--- | :--- | :--- |
${WATTS_ROWS.join("\n")}

---

## 6. Backup Generator Sizing Rules

Source tool: ${SITE_URL}/electrical/generator-size-calculator

- Total Running Watts = sum of all simultaneously running appliances
- Peak Starting Watts = Total Running Watts + largest single (Starting Surge − Running Watts)
- Recommended running capacity = Total Running Watts × 1.20 (20% headroom)
- Typical appliance wattages:
  - Refrigerator / Freezer: 700W running / 1,800W starting
  - Gas Furnace Blower (1/2 HP): 800W running / 2,200W starting
  - Sump Pump (1/2 HP): 950W running / 2,100W starting (minimum 3,000W–3,500W portable alone with headroom, or 6,500W–9,000W with fridge + furnace + lights)
  - Submersible Well Pump (3/4 HP): 1,200W running / 3,000W starting
  - Central AC (3-Ton, no soft start): 3,500W running / 5,200W starting
  - LED Lights, Wi-Fi & Routers: 400W running / 400W starting
  - Microwave / Coffee Maker: 1,200W running / 1,200W starting
  - Electric Water Heater: 4,500W running / 4,500W starting

---

## 7. Solar Array Sizing Formula

Source tools: ${SITE_URL}/solar-hvac/solar-panel-calculator, ${SITE_URL}/solar-hvac/electricity-cost-calculator

- Daily kWh = Monthly kWh ÷ 30
- Required DC Array (kW) = Daily kWh ÷ (Peak Sun Hours × 0.80 derate factor)
- Panel Count = ceil((Required DC Array kW × 1000) ÷ Panel Wattage)
- Example US average: 900–950 kWh/month at 4.5 peak sun hours with 400W panels requires ~7.6–8.4 kW DC (~19–21 panels).
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
