import type { Metadata } from "next";
import { CalculatorShell } from "@/components/common/CalculatorShell";
import { StairCalculator } from "@/components/calculators/StairCalculator";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "3D Stair Stringer Calculator — IRC Layout, Cut List & Lumber Size",
  description:
    "Interactive 3D stair stringer calculator for US residential framing. Compute exact riser height, tread run, 2×12 board length, remaining throat depth, and IRC R311.7 code checks.",
  alternates: { canonical: `${SITE_URL}/stairs/stringer-calculator` },
};

const FAQS = [
  {
    question: "What is the maximum stair riser height under US IRC code?",
    answer:
      "Under International Residential Code (IRC R311.7.5.1), the maximum allowed riser height is 7-3/4 inches (7.75 in), and the greatest riser height within a flight cannot differ from the smallest by more than 3/8 inch.",
  },
  {
    question: "What is the minimum remaining throat depth for a cut 2×12 stair stringer?",
    answer:
      "Most building inspectors require at least 3-1/2 inches (and ideally 5 inches for long spans) of solid uncut wood remaining between the inside corner of the notch and the bottom edge of the 2×12 stringer.",
  },
  {
    question: "How far apart should stair stringers be spaced?",
    answer:
      "Standard IRC residential framing places 2×12 stringers at 16 inches on-center for 1-inch to 1-1/2-inch solid wood treads, or 12 inches on-center when using composite decking or thinner 5/4 treads.",
  },
  {
    question: "Should I mount the top step flush with the floor or one step down?",
    answer:
      "Mounting one step down (standard mount) saves one tread depth in horizontal run and keeps the finished top floor as your final tread. Flush mount aligns the top stair tread level with the subfloor.",
  },
];

export default function StairStringerPage() {
  return (
    <CalculatorShell
      title="3D Stair Stringer Calculator"
      subtitle="Calculate exact risers, treads, stringer length, and 2×12 lumber cuts with a live 3D framing preview verified against US IRC R311.7."
      category="stairs"
      toolPath="/stairs/stringer-calculator"
      codeStandard="IRC R311.7"
      faqs={FAQS}
      guideContent={
        <>
          <h2>How to Calculate &amp; Lay Out a Stair Stringer</h2>
          <p>
            Accurate stair framing starts with measuring the exact <strong>total rise</strong>{" "}
            from the finished lower floor to the finished upper floor—not rough subfloor-to-subfloor
            unless flooring thickness matches on both levels. Divide total rise by a comfortable
            target riser (~7.25&quot;) and round to the nearest whole number of risers, ensuring no
            single riser exceeds the IRC <strong>7-3/4&quot; (7.75&quot;) maximum</strong>.
          </p>

          <h3>Key US Stair Framing Formulas</h3>
          <ul>
            <li>
              <strong>Individual Riser Height (R):</strong> Total Rise &divide; Number of Risers
            </li>
            <li>
              <strong>Total Horizontal Run:</strong> Number of Treads &times; Tread Depth (typically
              10&quot; minimum per IRC R311.7.5.2)
            </li>
            <li>
              <strong>Diagonal Stringer Length:</strong>{" "}
              <code>&radic;(Rise&sup2; + Run&sup2;)</code> across the notched steps
            </li>
            <li>
              <strong>2R + T Ergonomic Rule:</strong> Twice the riser plus one tread should fall
              between <strong>24&quot; and 25&quot;</strong> for comfortable walking cadence.
            </li>
          </ul>

          <h3>Standard IRC Dimension Limits (Summary)</h3>
          <div className="overflow-x-auto not-prose my-4">
            <table className="w-full border-collapse border border-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-slate-800">
                <tr>
                  <th className="border border-slate-200 px-3 py-2">Component</th>
                  <th className="border border-slate-200 px-3 py-2">US IRC Requirement</th>
                  <th className="border border-slate-200 px-3 py-2">Target Best Practice</th>
                </tr>
              </thead>
              <tbody className="text-slate-600">
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-semibold">Riser Height</td>
                  <td className="border border-slate-200 px-3 py-2">Max 7-3/4&quot;</td>
                  <td className="border border-slate-200 px-3 py-2">7&quot; to 7-1/2&quot;</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-semibold">Tread Depth</td>
                  <td className="border border-slate-200 px-3 py-2">Min 10&quot; (no nosing)</td>
                  <td className="border border-slate-200 px-3 py-2">10-1/2&quot; to 11&quot;</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-semibold">Stair Width</td>
                  <td className="border border-slate-200 px-3 py-2">Min 36&quot; clear</td>
                  <td className="border border-slate-200 px-3 py-2">36&quot; to 48&quot;</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-semibold">Headroom</td>
                  <td className="border border-slate-200 px-3 py-2">Min 6&apos;-8&quot; (80&quot;)</td>
                  <td className="border border-slate-200 px-3 py-2">84&quot;+ vertical plumb</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Don&apos;t Forget the Bottom Tread Thickness Drop</h3>
          <p>
            Before cutting your first 2&times;12 pattern stringer, trim an amount equal to{" "}
            <strong>one tread thickness</strong> (typically 1&quot; for pine/oak treads) off the{" "}
            <em>bottom</em> horizontal seat cut. Because every tread sits on top of the stringer
            notches, failing to drop the bottom leaves your first step 1&quot; too tall and your top
            step 1&quot; too short.
          </p>
        </>
      }
    >
      <StairCalculator defaultMode="stringer" />
    </CalculatorShell>
  );
}
