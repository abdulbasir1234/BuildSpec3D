import type { Metadata } from "next";
import { CalculatorShell } from "@/components/common/CalculatorShell";
import { StairCalculator } from "@/components/calculators/StairCalculator";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Concrete Steps & Porch Stairs Calculator — 3D Cubic Yards & Bags",
  description:
    "Calculate exact concrete cubic yards, 60 lb and 80 lb concrete bag counts, riser/tread geometry, and rebar estimates for solid concrete porch steps in 3D.",
  alternates: { canonical: `${SITE_URL}/stairs/concrete-steps-calculator` },
};

const FAQS = [
  {
    question: "How many 80 lb bags of concrete make 1 cubic yard?",
    answer:
      "Each 80 lb bag of standard pre-mixed concrete yields 0.60 cubic feet, so it takes 45 bags of 80 lb concrete (or 60 bags of 60 lb concrete) to equal 1 cubic yard (27 cubic feet).",
  },
  {
    question: "Should I order ready-mix delivery or mix bags for concrete steps?",
    answer:
      "Projects under ~0.75 cubic yards (around 30–35 bags of 80 lb mix) are practical with a drum mixer. Anything over 1.0 cubic yard (45+ bags) is faster, stronger, and usually cheaper via a ready-mix truck or short-load concrete trailer.",
  },
  {
    question: "What rise and run should exterior concrete porch steps have?",
    answer:
      "Aim for a slightly gentler slope outdoors: 6-1/2\" to 7-1/4\" riser height and a generous 11\" to 12\" tread depth, pitched forward ~1/8\" per foot so rainwater sheds off the steps.",
  },
];

export default function ConcreteStepsPage() {
  return (
    <CalculatorShell
      title="Concrete Steps Calculator (3D)"
      subtitle="Compute solid poured porch step geometry, cubic yards of concrete, 60 lb / 80 lb bag counts, and waste allowance with a live 3D pour preview."
      category="stairs"
      toolPath="/stairs/concrete-steps-calculator"
      codeStandard="IRC R311.7 / 4,000 PSI"
      faqs={FAQS}
      guideContent={
        <>
          <h2>Calculating Concrete Volume for Solid Poured Steps</h2>
          <p>
            Solid concrete porch steps consume more concrete than most DIYers expect because every
            higher step sits atop a solid concrete column all the way down to the footing/slab
            base. Breaking the stairs into stepped vertical rectangles plus the base slab ensures
            you never run short mid-pour.
          </p>

          <h3>Standard Bag Yield Reference</h3>
          <ul>
            <li>
              <strong>80 lb Concrete Mix Bag:</strong> 0.60 cu ft per bag (45 bags per cubic yard)
            </li>
            <li>
              <strong>60 lb Concrete Mix Bag:</strong> 0.45 cu ft per bag (60 bags per cubic yard)
            </li>
            <li>
              <strong>40 lb Concrete Mix Bag:</strong> 0.30 cu ft per bag (90 bags per cubic yard)
            </li>
          </ul>
          <p>
            Always include <strong>10% waste/overage</strong> for form deflection, sub-base
            settling, and gravel compaction voids. For freeze-thaw US climates, specify{" "}
            <strong>4,000 PSI air-entrained concrete</strong> and tie #4 rebar horizontally across
            each riser throat.
          </p>
        </>
      }
    >
      <StairCalculator defaultMode="concrete" />
    </CalculatorShell>
  );
}
