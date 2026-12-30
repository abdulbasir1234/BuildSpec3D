import type { Metadata } from "next";
import Link from "next/link";
import { CalculatorShell } from "@/components/common/CalculatorShell";
import { RoofCalculator } from "@/components/calculators/RoofCalculator";
import { SITE_URL } from "@/data/catalog";
import { PITCH_PAGES } from "@/data/pitch-pages";

export const metadata: Metadata = {
  title: "Roof Pitch Calculator (3D) — Rise/Run, Degrees & Multiplier",
  description:
    "Convert rise and run into x:12 roof pitch, angle in degrees, percent grade, and slope multiplier. Includes full 1:12–12:12 pitch chart and live 3D gable preview.",
  alternates: { canonical: `${SITE_URL}/roofing/pitch-calculator` },
};

const FAQS = [
  {
    question: "What is a 3/12 roof pitch in degrees?",
    answer:
      "A 3:12 roof pitch equals 14.04 degrees (25.00% slope grade) with a slope multiplier of 1.0308×. Because it falls between 2:12 and 4:12, IRC R905.2.2 requires double-layer underlayment under asphalt shingles.",
  },
  {
    question: "What is a 4/12 roof pitch in degrees?",
    answer:
      "A 4:12 roof pitch equals 18.43 degrees (33.33% slope grade) with a slope multiplier of 1.0541×. It is the lowest standard pitch that allows single-layer underlayment under asphalt shingles and is comfortable to walk on.",
  },
  {
    question: "How is roof pitch expressed in US construction?",
    answer:
      "In the United States, roof pitch is written as vertical rise in inches over 12 inches of horizontal run—for example, a 6:12 pitch rises 6 inches vertically for every 12 inches horizontally (26.57° angle).",
  },
  {
    question: "What is the minimum roof pitch for asphalt shingles?",
    answer:
      "Under IRC R905.2.2, standard asphalt shingles require a minimum roof slope of 2:12 (9.46°). Slopes between 2:12 and 4:12 require double underlayment, while 4:12 and steeper use standard single-layer underlayment.",
  },
  {
    question: "How do I use the roof pitch multiplier?",
    answer:
      "Multiply the flat horizontal building footprint area (including eave and gable overhangs) by the pitch slope factor—for example, 1.1180 for a 6:12 pitch—to get the exact sloped surface area for shingles, metal panels, or sheathing.",
  },
];

export default function RoofPitchPage() {
  return (
    <CalculatorShell
      title="3D Roof Pitch & Slope Calculator"
      subtitle="Convert rise and run into standard US x:12 roof pitch, degrees, percent grade, and slope multiplier with a live 3D gable or shed model."
      category="roofing"
      toolPath="/roofing/pitch-calculator"
      codeStandard="IRC R905 / ASCE 7"
      relatedToolPaths={["/solar-hvac/solar-panel-calculator"]}
      faqs={FAQS}
      guideContent={
        <>
          <h2>Roof Pitch Formulas &amp; Complete x:12 Conversion Chart</h2>
          <p>
            <strong>Roof pitch</strong> measures vertical rise in inches per 12 inches of horizontal
            run (<code>x:12</code>). Convert any pitch directly using{" "}
            <code>Angle = atan(rise &divide; 12) &times; 180/&pi;</code>,{" "}
            <code>Grade (%) = (rise &divide; 12) &times; 100</code>, and{" "}
            <code>Multiplier = &radic;(1 + (rise &divide; 12)&sup2;)</code>. Knowing the exact
            multiplier lets you estimate true sloped surface area and rafter cut lengths from
            ground measurements without climbing the roof.
          </p>

          <h3>Quick Conversions: Common US Pitches in Degrees</h3>
          <ul>
            <li><strong>3:12 pitch:</strong> 14.04&deg; &bull; 25.00% grade &bull; 1.0308&times; multiplier</li>
            <li><strong>3.5:12 pitch:</strong> 16.26&deg; &bull; 29.17% grade &bull; 1.0417&times; multiplier</li>
            <li><strong>4:12 pitch:</strong> 18.43&deg; &bull; 33.33% grade &bull; 1.0541&times; multiplier</li>
            <li><strong>6:12 pitch:</strong> 26.57&deg; &bull; 50.00% grade &bull; 1.1180&times; multiplier</li>
            <li><strong>8:12 pitch:</strong> 33.69&deg; &bull; 66.67% grade &bull; 1.2019&times; multiplier</li>
            <li><strong>12:12 pitch:</strong> 45.00&deg; &bull; 100.00% grade &bull; 1.4142&times; multiplier</li>
          </ul>

          <h3>Complete US Roof Pitch Table (1:12 to 12:12)</h3>
          <div className="overflow-x-auto not-prose my-4">
            <table className="w-full border-collapse border border-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-slate-800">
                <tr>
                  <th className="border border-slate-200 px-3 py-2">Pitch (x:12)</th>
                  <th className="border border-slate-200 px-3 py-2">Angle (&deg;)</th>
                  <th className="border border-slate-200 px-3 py-2">Grade (%)</th>
                  <th className="border border-slate-200 px-3 py-2">Multiplier</th>
                  <th className="border border-slate-200 px-3 py-2">Typical US Use / IRC Note</th>
                </tr>
              </thead>
              <tbody className="text-slate-600">
                {PITCH_PAGES.map((row) => (
                  <tr key={row.slug}>
                    <td className="border border-slate-200 px-3 py-2 font-semibold tabular-nums">
                      <Link
                        href={`/roofing/pitch-calculator/${row.slug}`}
                        className="text-blue-700 hover:underline"
                      >
                        {row.label}
                      </Link>
                    </td>
                    <td className="border border-slate-200 px-3 py-2 tabular-nums">
                      {row.angleDeg.toFixed(2)}&deg;
                    </td>
                    <td className="border border-slate-200 px-3 py-2 tabular-nums">
                      {row.gradePercent.toFixed(2)}%
                    </td>
                    <td className="border border-slate-200 px-3 py-2 tabular-nums">
                      {row.multiplier.toFixed(4)}&times;
                    </td>
                    <td className="border border-slate-200 px-3 py-2">{row.categoryLabel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3>Open a Pre-Set Roof Pitch Calculator</h3>
          <div className="not-prose my-3 flex flex-wrap gap-2">
            {PITCH_PAGES.map((p) => (
              <Link
                key={p.slug}
                href={`/roofing/pitch-calculator/${p.slug}`}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 transition-colors"
              >
                {p.label} ({p.angleDeg.toFixed(1)}&deg;)
              </Link>
            ))}
          </div>

          <h3>Using Your Pitch in Framing &amp; Material Estimates</h3>
          <p>
            Once you know your slope factor, turn flat footprint measurements into framing and
            material orders with our{" "}
            <Link href="/roofing/rafter-length-calculator" className="text-blue-600 hover:underline">
              3D Rafter Length &amp; Birdsmouth Calculator
            </Link>
            , estimate total squares with the{" "}
            <Link href="/roofing/roof-square-calculator" className="text-blue-600 hover:underline">
              Roof Square Calculator
            </Link>
            , or price covering quantities using our{" "}
            <Link href="/roofing/shingle-calculator" className="text-blue-600 hover:underline">
              Shingle &amp; Bundle Calculator
            </Link>{" "}
            and{" "}
            <Link href="/roofing/metal-roofing-calculator" className="text-blue-600 hover:underline">
              Metal Roofing Panel Calculator
            </Link>
            .
          </p>
        </>
      }
    >
      <RoofCalculator defaultMode="pitch" />
    </CalculatorShell>
  );
}
