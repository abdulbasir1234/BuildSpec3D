import { CATEGORIES, getToolsByCategory, SITE_NAME, SITE_URL } from "@/data/catalog";
import { PITCH_PAGES } from "@/data/pitch-pages";
import { WATTS_PAGES } from "@/data/watts-pages";

export function GET() {
  const sections = CATEGORIES.map((cat) => {
    const tools = getToolsByCategory(cat.id)
      .map(
        (t) =>
          `- [${t.title}](${SITE_URL}${t.href}): ${t.description} (Reference: ${t.codeStandard})`
      )
      .join("\n");
    return `## ${cat.name}\n\nHub: [${cat.name} Calculators](${SITE_URL}${cat.href})\n${cat.description}\n\n${tools}`;
  }).join("\n\n");

  const body = `# ${SITE_NAME}

> Free US construction, carpentry, roofing, concrete, NEC electrical, and solar sizing calculators with interactive 3D WebGL framing models, fractional-inch inputs, and printable jobsite cut-sheets.

BuildSpec3D tools use deterministic US engineering math aligned with International Residential Code (IRC R311.7, R802, R905), American Softwood Lumber Standard (PS 20), National Electrical Code (NFPA 70 / NEC 2023 Table 310.16, Chapter 9, and Article 210.19), and NREL regional peak sun-hour estimates. Outputs are planning and estimation aids and should be verified against local Authority Having Jurisdiction (AHJ) amendments before permitting or construction.

Last reviewed: 2026-12-26

${sections}

## Engineering Guides

- [All Engineering Guides](${SITE_URL}/guides)
- [Metal Roof vs. Asphalt Shingles Cost (1,500–2,500 sq ft)](${SITE_URL}/guides/metal-roof-vs-asphalt-shingles-cost): Upfront vs. 50-year lifecycle cost and realistic sloped roof area math.
- [What Size Generator for a Sump Pump & House?](${SITE_URL}/guides/what-size-generator-for-sump-pump-and-house): Running vs. surge wattage for 1/3 HP to 1 HP sump pumps and household outage bundles.
- [How to Calculate Rafter Length & Birdsmouth Cuts](${SITE_URL}/guides/how-to-calculate-rafter-length-and-birdsmouth): Worked 24-ft gable example, ridge deduction, and IRC R802.10 notch rules.

## Roof Pitch Quick-Reference Calculators (1:12–12:12)

${PITCH_PAGES.map((p) => `- [${p.label} Roof Pitch (${p.angleDeg.toFixed(2)}°)](${SITE_URL}/roofing/pitch-calculator/${p.slug}): Multiplier ${p.multiplier.toFixed(4)}×, grade ${p.gradePercent.toFixed(2)}%, rafter span chart & IRC R905 rules.`).join("\n")}

## Watts-to-Amps Conversion Calculators

${WATTS_PAGES.map((w) => `- [${w.title}](${SITE_URL}/electrical/watts-to-amps-calculator/${w.slug}): ${w.metaDescription}`).join("\n")}

## Reference & Policies

- [Full Engineering Formulas & Tables (llms-full.txt)](${SITE_URL}/llms-full.txt): Plain-text reference containing verified pitch conversions (1:12–12:12), Watts-to-Amps lookup tables, PS 20 lumber sizes, IRC stair rules, NEC conduit fill limits, and generator wattage guidelines.
- [Editorial & Code Standards](${SITE_URL}/editorial-standards): Primary code sources, calculation methodology, and engineering disclaimers.
- [About BuildSpec3D](${SITE_URL}/about): Mission and 3D jobsite workflow background.
- [Contact](${SITE_URL}/contact): Formula verification feedback and tool requests (support@buildspec3d.com).
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
