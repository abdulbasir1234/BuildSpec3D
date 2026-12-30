import type { Metadata } from "next";
import Link from "next/link";
import { CalculatorShell } from "@/components/common/CalculatorShell";
import { RoofCalculator } from "@/components/calculators/RoofCalculator";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Metal Roofing Calculator — Panels, Screws & Cost Guide",
  description:
    "Calculate 36\" ribbed or 16\" standing seam metal roof panel counts, sheet length, ridge caps, and screw counts in 3D—plus metal vs. shingle cost comparison.",
  alternates: { canonical: `${SITE_URL}/roofing/metal-roofing-calculator` },
};

const FAQS = [
  {
    question: "Is a metal roof cheaper than asphalt shingles?",
    answer:
      "Upfront, no—asphalt architectural shingles typically cost less to install (~$4.00–$6.50/sq ft) than exposed-fastener ribbed metal (~$5.50–$9.00/sq ft) or standing seam metal (~$10.00–$16.00/sq ft). Over a 40–70 year span, metal roofing often lowers lifecycle cost because shingles typically require replacement every 20–30 years.",
  },
  {
    question: "How much does a metal roof cost for a 1,500 sq ft house?",
    answer:
      "A 1,500 sq ft single-story ranch footprint with overhangs and a 6:12 pitch actually has roughly 1,850–2,050 sq ft of sloped roof surface (18.5–20.5 squares). Typical US installed estimates range from ~$10,500–$18,000 for exposed-fastener ribbed steel panels to ~$19,000–$32,000+ for concealed-fastener standing seam.",
  },
  {
    question: "What is the standard coverage width of ribbed metal roof panels?",
    answer:
      "Most US residential and agricultural exposed-fastener metal panels (such as Tuff-Rib or R-Panel) measure 38 inches overall but provide 36 inches (3 feet) of net coverage after overlapping the side rib.",
  },
  {
    question: "How many screws do I need per square of metal roofing?",
    answer:
      "Exposed-fastener metal roofs typically require around 70 to 85 neoprene-washer metal-to-wood screws per 100 sq ft (1 square), spaced along purlins or sheathing rows every 24 inches.",
  },
  {
    question: "How much overhang should metal roof sheets have at the eave?",
    answer:
      "Extend metal panels 1-1/2 to 2 inches past the eave drip edge or fascia so rainwater drops cleanly into the gutter without wicking back onto roof decking.",
  },
];

export default function MetalRoofingPage() {
  return (
    <CalculatorShell
      title="Metal Roofing Panel & Sheet Calculator (3D)"
      subtitle="Calculate 36&quot; ribbed or 16&quot; standing seam metal panel counts, exact cut sheet length, ridge caps, and screw counts."
      category="roofing"
      toolPath="/roofing/metal-roofing-calculator"
      codeStandard="36&quot; Ag / 16&quot; Standing Seam"
      relatedToolPaths={["/solar-hvac/solar-panel-calculator"]}
      faqs={FAQS}
      guideContent={
        <>
          <h2>Ordering Custom-Cut Metal Roofing Panels</h2>
          <p>
            Unlike asphalt shingles sold in fixed bundles, metal roofing panels are custom roll-formed
            to the exact eave-to-ridge slope length of your building. Dividing the total ridge
            length (plus gable overhangs) by the panel&apos;s <strong>net coverage width</strong>{" "}
            (<code>36&quot;</code> for classic ag/barn panels or <code>16&quot;</code> for
            concealed-clip standing seam) gives exact panel count per roof slope with minimal waste.
          </p>
          <ul>
            <li><strong>Panel Length:</strong> <code>(Half Span &times; Slope Multiplier) + Eave Overhang + 1.5&quot; Drip</code></li>
            <li><strong>Panels per Side:</strong> <code>ceil(Total Ridge Length in Inches &divide; Net Panel Width)</code></li>
            <li><strong>Fasteners (Exposed-Fastener):</strong> <code>~75–85 neoprene-washer screws per 100 sq ft square</code></li>
            <li><strong>Ridge Cap Pieces:</strong> Standard 10 ft trim sticks &rarr; <code>ceil(Ridge Length &divide; 10 ft)</code> (allow 6&quot; overlap)</li>
          </ul>

          <h3>Metal Roof vs. Asphalt Shingles: Cost &amp; Lifespan Comparison</h3>
          <p>
            Planning ranges below reflect typical 2026 US residential installations (materials +
            labor, excluding complex valleys, structural repairs, or steep-pitch surcharges). A
            1,500 sq ft house footprint usually equals <strong>~1,850–2,050 sq ft of sloped roof</strong>{" "}
            after accounting for pitch and overhangs.
          </p>
          <div className="overflow-x-auto not-prose my-4">
            <table className="w-full border-collapse border border-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-slate-800">
                <tr>
                  <th className="border border-slate-200 px-3 py-2">Roofing Type</th>
                  <th className="border border-slate-200 px-3 py-2">Installed / sq ft</th>
                  <th className="border border-slate-200 px-3 py-2">Est. 1,500 sq ft Home*</th>
                  <th className="border border-slate-200 px-3 py-2">Typical Lifespan</th>
                </tr>
              </thead>
              <tbody className="text-slate-600">
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900">
                    Architectural Asphalt Shingles
                  </td>
                  <td className="border border-slate-200 px-3 py-2 tabular-nums">$4.00 – $6.50</td>
                  <td className="border border-slate-200 px-3 py-2 tabular-nums">$7,600 – $13,000</td>
                  <td className="border border-slate-200 px-3 py-2">20 – 30 years</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900">
                    Ribbed / Ag Metal (Exposed Screws)
                  </td>
                  <td className="border border-slate-200 px-3 py-2 tabular-nums">$5.50 – $9.00</td>
                  <td className="border border-slate-200 px-3 py-2 tabular-nums">$10,500 – $18,000</td>
                  <td className="border border-slate-200 px-3 py-2">30 – 45 years</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900">
                    Standing Seam Metal (Concealed Clip)
                  </td>
                  <td className="border border-slate-200 px-3 py-2 tabular-nums">$10.00 – $16.00</td>
                  <td className="border border-slate-200 px-3 py-2 tabular-nums">$19,000 – $32,000</td>
                  <td className="border border-slate-200 px-3 py-2">40 – 70 years</td>
                </tr>
              </tbody>
            </table>
            <p className="mt-1.5 text-xs text-slate-500">
              *Assumes ~1,900–2,000 sq ft actual sloped roof area (6:12 pitch + overhangs) on a
              simple gable ranch. Always obtain 2–3 local contractor quotes for regional labor rates.
            </p>
          </div>

          <h3>Compare Material Quantities Before Ordering</h3>
          <p>
            Need to check your roof angle first? Use the{" "}
            <Link href="/roofing/pitch-calculator" className="text-blue-600 hover:underline">
              3D Roof Pitch Calculator
            </Link>
            , compare asphalt bundle counts on the{" "}
            <Link href="/roofing/shingle-calculator" className="text-blue-600 hover:underline">
              Roof Shingle &amp; Bundle Calculator
            </Link>
            , or verify sloped surface area with the{" "}
            <Link href="/roofing/roof-square-calculator" className="text-blue-600 hover:underline">
              Roof Square Area Calculator
            </Link>
            . For a full 50-year pricing breakdown, read{" "}
            <Link
              href="/guides/metal-roof-vs-asphalt-shingles-cost"
              className="text-blue-600 hover:underline"
            >
              Metal Roof vs. Asphalt Shingles Cost (1,500–2,500 sq ft)
            </Link>
            .
          </p>
        </>
      }
    >
      <RoofCalculator defaultMode="metal" />
    </CalculatorShell>
  );
}
