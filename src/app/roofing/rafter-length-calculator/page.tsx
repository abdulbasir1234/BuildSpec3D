import type { Metadata } from "next";
import Link from "next/link";
import { CalculatorShell } from "@/components/common/CalculatorShell";
import { RoofCalculator } from "@/components/calculators/RoofCalculator";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "3D Rafter Length & Birdsmouth Calculator",
  description:
    "Compute exact common rafter length, ridge deduction, overhang tail, plumb/seat cut miter angles, and 16\"/24\" O.C. lumber quantities with a live 3D roof framing model.",
  alternates: { canonical: `${SITE_URL}/roofing/rafter-length-calculator` },
};

const FAQS = [
  {
    question: "Should I subtract half the ridge board thickness when cutting rafters?",
    answer:
      "Yes. For a ridge beam or ridge board made from nominal 2-inch lumber (1-1/2 inch actual thickness), subtract 3/4 inch from the horizontal run before computing the plumb cut line length.",
  },
  {
    question: "How deep can a birdsmouth seat cut be?",
    answer:
      "Under IRC R802.10, the birdsmouth notch should bear fully across the top wall plate (typically 3-1/2 inches for 2×4 walls) without exceeding one-third of the total rafter depth.",
  },
  {
    question: "Should rafters be spaced 16 inches or 24 inches on-center?",
    answer:
      "16 inches on-center provides stiffer sheathing support with less sag under snow loads. 24 inches on-center is permitted in many spans when paired with thicker 5/8-inch CDX/OSB roof sheathing.",
  },
];

export default function RafterLengthPage() {
  return (
    <CalculatorShell
      title="3D Rafter Length & Birdsmouth Calculator"
      subtitle="Calculate common rafter lengths, overhang tails, plumb/seat cut angles, sheathing sheets, and hurricane ties with a 3D framing view."
      category="roofing"
      toolPath="/roofing/rafter-length-calculator"
      codeStandard="IRC R802.4 / AWC"
      relatedToolPaths={["/stairs/stringer-calculator"]}
      faqs={FAQS}
      guideContent={
        <>
          <h2>How to Calculate &amp; Lay Out Common Rafters</h2>
          <p>
            A common rafter runs perpendicularly from the exterior wall top plate up to the center
            ridge board. The total cut length equals the{" "}
            <strong>ridge-to-wall line length</strong> (after deducting half the ridge thickness)
            plus the <strong>eave overhang tail</strong>.
          </p>
          <h3>Rafter Framing Formulas</h3>
          <ul>
            <li>
              <strong>Effective Run:</strong> <code>(Building Span &divide; 2) &minus; (Ridge Thickness &divide; 2)</code>
            </li>
            <li>
              <strong>Line Length:</strong> <code>Effective Run &times; Slope Multiplier</code>
            </li>
            <li>
              <strong>Plumb Cut Angle:</strong> <code>90&deg; &minus; Pitch Angle</code> (sets miter
              or circular saw bevel at ridge &amp; heel cut)
            </li>
          </ul>
          <p>
            Want a worked 24-ft garage example and IRC R802.10 birdsmouth notch table? Read{" "}
            <Link
              href="/guides/how-to-calculate-rafter-length-and-birdsmouth"
              className="text-blue-600 hover:underline"
            >
              How to Calculate Rafter Length &amp; Birdsmouth Cuts
            </Link>
            .
          </p>
        </>
      }
    >
      <RoofCalculator defaultMode="rafter" />
    </CalculatorShell>
  );
}
