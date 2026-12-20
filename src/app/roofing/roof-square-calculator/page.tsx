import type { Metadata } from "next";
import { CalculatorShell } from "@/components/common/CalculatorShell";
import { RoofCalculator } from "@/components/calculators/RoofCalculator";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Roof Square Calculator — Convert Footprint & Pitch to Sloped Area",
  description:
    "Calculate exact roof squares (100 sq ft units) and true sloped surface square footage from house width, length, overhang, and roof pitch.",
  alternates: { canonical: `${SITE_URL}/roofing/roof-square-calculator` },
};

const FAQS = [
  {
    question: "What is 1 square in roofing?",
    answer:
      "In the US roofing trade, 1 'square' equals 100 square feet (a 10 ft × 10 ft area) of sloped roof surface.",
  },
  {
    question: "How do contractors price roofs per square?",
    answer:
      "Contractors quote labor, tear-off, and material packages per roofing square rather than per square foot, simplifying shingle bundles, nails, and underlayment ordering.",
  },
];

export default function RoofSquarePage() {
  return (
    <CalculatorShell
      title="Roof Square & Sloped Area Calculator"
      subtitle="Calculate exact sloped roof square footage and 100 sq ft roofing squares using pitch multiplier and eave overhang adjustments."
      category="roofing"
      toolPath="/roofing/roof-square-calculator"
      codeStandard="1 Square = 100 sq ft"
      faqs={FAQS}
      guideContent={
        <>
          <h2>Why Roofers Measure in Squares (100 sq ft)</h2>
          <p>
            One roofing square equals <strong>100 square feet</strong> of sloped surface. Because a
            pitched roof is longer up the slope than its flat footprint on the ground, multiplying
            footprint area by the <code>&radic;(1 + (pitch/12)&sup2;)</code> slope factor gives
            true roof area for accurate bids.
          </p>
        </>
      }
    >
      <RoofCalculator defaultMode="square" />
    </CalculatorShell>
  );
}
