import type { Metadata } from "next";
import { CalculatorShell } from "@/components/common/CalculatorShell";
import { RoofCalculator } from "@/components/calculators/RoofCalculator";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Roof Shingle & Bundle Calculator — Pitch-Adjusted Squares & Felt",
  description:
    "Calculate how many shingle bundles, roofing squares, synthetic underlayment rolls, drip edge pieces, and ridge cap bundles you need with pitch & waste adjustment.",
  alternates: { canonical: `${SITE_URL}/roofing/shingle-calculator` },
};

const FAQS = [
  {
    question: "How many bundles of shingles are in a roofing square?",
    answer:
      "Standard 3-tab and architectural asphalt shingles come 3 bundles per roofing square (each bundle covers approximately 33.3 sq ft, totaling 100 sq ft per square). Extra-heavy designer shingles can take 4–5 bundles per square.",
  },
  {
    question: "How much waste should I add when ordering roof shingles?",
    answer:
      "Add 10% waste for simple rectangular gable roofs, 15% for hip roofs with valleys, and 18%–20% for cut-up roofs with multiple dormers and steep valleys.",
  },
  {
    question: "Do I order extra bundles for ridge cap and starter strip?",
    answer:
      "Yes. Starter strips along the eaves and rake edges plus ridge cap shingles along peaks and hips use separate materials—our shopping list breaks out ridge cap bundles automatically.",
  },
];

export default function ShingleCalculatorPage() {
  return (
    <CalculatorShell
      title="Roof Shingle & Bundle Calculator"
      subtitle="Convert building dimensions and pitch into exact roofing squares, architectural shingle bundles, underlayment rolls, drip edge, and ridge caps."
      category="roofing"
      toolPath="/roofing/shingle-calculator"
      codeStandard="3 Bundles = 1 Square"
      faqs={FAQS}
      guideContent={
        <>
          <h2>Estimating Asphalt Shingles from Ground Measurements</h2>
          <p>
            Never estimate shingles using only interior square footage—a roof includes{" "}
            <strong>eave/gable overhangs</strong> plus the{" "}
            <strong>slope pitch multiplier</strong>. A 2,000 sq ft footprint with 16&quot;
            overhangs and an 8:12 pitch actually has nearly 2,700 sq ft of sloped roof surface.
          </p>
          <h3>Starter Checklist Before Delivery</h3>
          <ul>
            <li>Order 3 bundles per adjusted roofing square (or check manufacturer label for heavyweight shingles).</li>
            <li>Include 10-ft aluminum drip edge around all eaves and rakes (overlap by 2&quot;).</li>
            <li>Use ice-and-water shield along eaves in northern freeze-thaw climates (minimum 24&quot; inside exterior wall line).</li>
          </ul>
        </>
      }
    >
      <RoofCalculator defaultMode="shingle" />
    </CalculatorShell>
  );
}
