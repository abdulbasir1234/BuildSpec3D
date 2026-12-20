import type { Metadata } from "next";
import { CalculatorShell } from "@/components/common/CalculatorShell";
import { RoofCalculator } from "@/components/calculators/RoofCalculator";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "3D Roof Pitch Calculator — Convert Rise & Run to Degrees & x:12 Slope",
  description:
    "Interactive 3D roof pitch and slope multiplier calculator. Enter rise and run in feet or inches to get exact x:12 pitch, angle in degrees, percent grade, and rafter lengths.",
  alternates: { canonical: `${SITE_URL}/roofing/pitch-calculator` },
};

const FAQS = [
  {
    question: "How is roof pitch expressed in US construction?",
    answer:
      "In the United States, roof pitch is written as rise over 12 inches of horizontal run—for example, a 6:12 pitch rises 6 inches vertically for every 12 inches horizontally (26.57° angle).",
  },
  {
    question: "What is the minimum roof pitch for asphalt shingles?",
    answer:
      "Under IRC R905.2.2, standard asphalt shingles require a minimum roof slope of 2:12 (9.5°). Slopes between 2:12 and 4:12 require double underlayment, while 4:12 and steeper use standard single-layer underlayment.",
  },
  {
    question: "How do I use the roof pitch multiplier?",
    answer:
      "Multiply the flat horizontal building footprint area (including overhangs) by the pitch slope factor—for example, 1.118 for a 6:12 pitch—to get the exact sloped surface area for shingles or sheathing.",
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
      faqs={FAQS}
      guideContent={
        <>
          <h2>Roof Pitch Formulas &amp; Pitch Multiplier Table</h2>
          <p>
            Roof pitch defines the steepness of a roof slope as vertical inches of rise per 12
            inches of horizontal run (<code>x:12</code>). Knowing the exact pitch lets you convert
            flat floor-plan measurements into true sloped rafter lengths and shingle area from the
            ground safely.
          </p>

          <h3>Common US Roof Pitch Reference Table</h3>
          <div className="overflow-x-auto not-prose my-4">
            <table className="w-full border-collapse border border-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-slate-800">
                <tr>
                  <th className="border border-slate-200 px-3 py-2">Pitch (x:12)</th>
                  <th className="border border-slate-200 px-3 py-2">Angle (°)</th>
                  <th className="border border-slate-200 px-3 py-2">Slope Multiplier</th>
                  <th className="border border-slate-200 px-3 py-2">Typical US Use</th>
                </tr>
              </thead>
              <tbody className="text-slate-600">
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-semibold">2:12</td>
                  <td className="border border-slate-200 px-3 py-2">9.46°</td>
                  <td className="border border-slate-200 px-3 py-2">1.0138×</td>
                  <td className="border border-slate-200 px-3 py-2">Low-slope shed / metal / double felt</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-semibold">4:12</td>
                  <td className="border border-slate-200 px-3 py-2">18.43°</td>
                  <td className="border border-slate-200 px-3 py-2">1.0541×</td>
                  <td className="border border-slate-200 px-3 py-2">Standard ranch / walkable roof</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-semibold">6:12</td>
                  <td className="border border-slate-200 px-3 py-2">26.57°</td>
                  <td className="border border-slate-200 px-3 py-2">1.1180×</td>
                  <td className="border border-slate-200 px-3 py-2">Classic colonial / suburban gable</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-semibold">8:12</td>
                  <td className="border border-slate-200 px-3 py-2">33.69°</td>
                  <td className="border border-slate-200 px-3 py-2">1.2019×</td>
                  <td className="border border-slate-200 px-3 py-2">Heavy snow zones (steep)</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-semibold">12:12</td>
                  <td className="border border-slate-200 px-3 py-2">45.00°</td>
                  <td className="border border-slate-200 px-3 py-2">1.4142×</td>
                  <td className="border border-slate-200 px-3 py-2">A-frame / Cape Cod / steep dormers</td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      }
    >
      <RoofCalculator defaultMode="pitch" />
    </CalculatorShell>
  );
}
