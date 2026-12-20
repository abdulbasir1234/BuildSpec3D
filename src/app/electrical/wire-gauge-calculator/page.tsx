import type { Metadata } from "next";
import { CalculatorShell } from "@/components/common/CalculatorShell";
import { VoltageDropCalculator } from "@/components/calculators/VoltageDropCalculator";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Wire Gauge Calculator — Size AWG Copper & Aluminum by Amps & Feet",
  description:
    "Determine the minimum safe US AWG wire gauge combining NEC 310.16 ampacity ratings and long-run 3% voltage drop limits for 120V, 240V, 480V, and DC circuits.",
  alternates: { canonical: `${SITE_URL}/electrical/wire-gauge-calculator` },
};

const FAQS = [
  {
    question: "What determines wire gauge size: breaker amps or distance?",
    answer:
      "Both. NEC 310.16 sets the minimum gauge needed so the wire doesn't overheat under breaker amps, while distance adds resistance—often requiring a larger AWG wire to stay under 3% voltage drop.",
  },
  {
    question: "What wire gauge is required for a 50 amp RV or EV charger circuit?",
    answer:
      "Short runs typically use 6 AWG copper (THHN in conduit) or 6/3 NM-B (55A at 60°C, verify EV continuous load rules). Long runs over 100–150 ft frequently require upsizing to 4 AWG copper.",
  },
];

export default function WireGaugePage() {
  return (
    <CalculatorShell
      title="Wire Gauge & AWG Size Calculator"
      subtitle="Automatically pick the smallest AWG wire that satisfies both NEC 310.16 ampacity and your voltage drop limit."
      category="electrical"
      toolPath="/electrical/wire-gauge-calculator"
      codeStandard="NEC 310.16 + 210.19"
      faqs={FAQS}
      guideContent={
        <>
          <h2>Two-Step Wire Sizing Method (Ampacity + Distance)</h2>
          <p>
            Checking only an ampacity chart is a common mistake on outbuilding, barn, and EV
            charger runs. Always size conductors using whichever requirement is{" "}
            <strong>stricter (larger wire)</strong>: (1) safe 60&deg;C/75&deg;C terminal ampacity
            from NEC Table 310.16, and (2) maximum 3% branch circuit voltage drop across the
            one-way run.
          </p>
        </>
      }
    >
      <VoltageDropCalculator focusMode="wire-gauge" />
    </CalculatorShell>
  );
}
