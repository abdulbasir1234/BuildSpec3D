import type { Metadata } from "next";
import { CalculatorShell } from "@/components/common/CalculatorShell";
import { ConduitFillCalculator } from "@/components/calculators/ConduitFillCalculator";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Conduit Fill Calculator — EMT, PVC 40/80 & RMC NEC Chapter 9",
  description:
    "Check NEC Chapter 9 conduit fill percentage for mixed THHN/THWN-2 wire sizes inside EMT, PVC Schedule 40, PVC Schedule 80, and RMC with a live visual conduit cross-section.",
  alternates: { canonical: `${SITE_URL}/electrical/conduit-fill-calculator` },
};

const FAQS = [
  {
    question: "What is the NEC 40% conduit fill rule?",
    answer:
      "Under NEC Chapter 9 Table 1, when pulling 3 or more conductors through a raceway (conduit), total conductor cross-sectional area cannot exceed 40% of the conduit's internal area. Limits are 53% for 1 wire and 31% for 2 wires.",
  },
  {
    question: "Do ground wires count toward conduit fill?",
    answer:
      "Yes. Equipment grounding conductors (EGCs)—even bare copper grounds—must be included in total conduit fill area calculations under NEC Chapter 9 Note 2.",
  },
  {
    question: "Why does PVC Schedule 80 hold fewer wires than PVC Schedule 40?",
    answer:
      "PVC Schedule 80 has thicker pipe walls for physical protection in exposed areas, reducing its inside cross-sectional diameter compared to Schedule 40 of the same trade size.",
  },
];

export default function ConduitFillPage() {
  return (
    <CalculatorShell
      title="Conduit Fill Calculator (NEC Chapter 9)"
      subtitle="Calculate mixed THHN wire fill percentage inside EMT, PVC Schedule 40/80, and RMC raceways with a live visual cross-section."
      category="electrical"
      toolPath="/electrical/conduit-fill-calculator"
      codeStandard="NEC Chapter 9 Tables 1, 4 & 5"
      faqs={FAQS}
      guideContent={
        <>
          <h2>NEC Conduit Fill Limits Explained</h2>
          <p>
            Overfilling conduit causes wire insulation damage during pulls and traps heat inside the
            raceway. NEC Chapter 9 Table 1 sets maximum fill limits based on conductor count:
          </p>
          <ul>
            <li><strong>1 Conductor:</strong> 53% max cross-sectional area</li>
            <li><strong>2 Conductors:</strong> 31% max cross-sectional area (prevents jamming)</li>
            <li><strong>3 or More Conductors:</strong> 40% max cross-sectional area</li>
            <li><strong>Nipples (&le; 24 inches long):</strong> Up to 60% fill permitted (Note 4)</li>
          </ul>
        </>
      }
    >
      <ConduitFillCalculator />
    </CalculatorShell>
  );
}
