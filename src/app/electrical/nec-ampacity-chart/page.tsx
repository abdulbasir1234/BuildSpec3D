import type { Metadata } from "next";
import { CalculatorShell } from "@/components/common/CalculatorShell";
import { AmpacityChartTool } from "@/components/calculators/AmpacityChartTool";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "NEC Wire Ampacity Chart (Table 310.16) — Copper & Aluminum 60°C/75°C/90°C",
  description:
    "Interactive US NEC Table 310.16 wire ampacity chart for copper and aluminum conductors from 14 AWG to 500 kcmil with conduit bundling derating.",
  alternates: { canonical: `${SITE_URL}/electrical/nec-ampacity-chart` },
};

const FAQS = [
  {
    question: "Which column of NEC 310.16 do I use for NM-B (Romex) vs THHN?",
    answer:
      "Per NEC 334.80, standard NM-B Romex is limited to the 60°C column for ampacity even though its internal conductors are 90°C rated. THHN/THWN-2 inside conduit connected to 75°C-rated breakers uses the 75°C column.",
  },
  {
    question: "When is the 90°C ampacity column used?",
    answer:
      "The 90°C column is mainly used as the starting value when applying ambient temperature or conductor-bundling derating factors (NEC 310.15), provided final ampacity does not exceed the 75°C terminal rating.",
  },
];

export default function NecAmpacityChartPage() {
  return (
    <CalculatorShell
      title="NEC Wire Ampacity Chart (Table 310.16)"
      subtitle="Interactive copper and aluminum conductor ampacity table from 14 AWG to 500 kcmil across 60°C, 75°C, and 90°C insulation ratings."
      category="electrical"
      toolPath="/electrical/nec-ampacity-chart"
      codeStandard="NEC Table 310.16"
      faqs={FAQS}
      guideContent={
        <>
          <h2>How to Read NEC Table 310.16 Correctly</h2>
          <p>
            Conductor ampacity depends on wire metal (Copper vs Aluminum), insulation temperature
            rating, and the lowest temperature rating of connected breakers or lugs (NEC 110.14(C)).
            Under 100 Amps, residential panels and breakers are usually rated 60&deg;C/75&deg;C—meaning
            60&deg;C applies to NM-B cable and 75&deg;C applies to THHN/XHHW conductors in raceways.
          </p>
        </>
      }
    >
      <AmpacityChartTool />
    </CalculatorShell>
  );
}
