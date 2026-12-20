import type { Metadata } from "next";
import { CalculatorShell } from "@/components/common/CalculatorShell";
import { WattsAmpsCalculator } from "@/components/calculators/WattsAmpsCalculator";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Watts to Amps & Amps to Watts Calculator — DC, 120V/240V & 3-Phase",
  description:
    "Convert Watts, kW, Amps, and kVA across 12V/24V/48V DC, 120V/240V single-phase, and 208V/480V three-phase AC circuits with power factor and continuous breaker sizing.",
  alternates: { canonical: `${SITE_URL}/electrical/watts-to-amps-calculator` },
};

const FAQS = [
  {
    question: "How many amps is 1500 watts at 120 volts?",
    answer:
      "At 120V AC (unity power factor), 1,500 watts draws 12.5 amps (1500 ÷ 120 = 12.5A), which safely stays within the 12A continuous load limit of a standard 15A household circuit.",
  },
  {
    question: "How do you convert Watts to Amps for 3-phase power?",
    answer:
      "Divide Watts by (Line Voltage × √3 × Power Factor). For example, at 208V 3-phase with 0.85 power factor, divide Watts by (208 × 1.732 × 0.85 = 306.2).",
  },
];

export default function WattsToAmpsPage() {
  return (
    <CalculatorShell
      title="Watts to Amps & Amps to Watts Calculator"
      subtitle="Convert Watts, kilowatts (kW), Amps, and kVA across DC battery banks, US 120V/240V single-phase, and 208V/480V three-phase systems."
      category="electrical"
      toolPath="/electrical/watts-to-amps-calculator"
      codeStandard="NEC 80% Continuous Rule"
      faqs={FAQS}
      guideContent={
        <>
          <h2>Wattage-to-Amperage Formulas</h2>
          <ul>
            <li><strong>DC Circuit:</strong> <code>Amps = Watts &divide; Volts</code></li>
            <li><strong>Single-Phase AC:</strong> <code>Amps = Watts &divide; (Volts &times; Power Factor)</code></li>
            <li><strong>Three-Phase AC:</strong> <code>Amps = Watts &divide; (&radic;3 &times; Volts &times; Power Factor)</code></li>
          </ul>
          <p>
            For loads running continuously for 3 hours or more (EV chargers, space heaters, lighting),
            NEC 210.19 requires limiting steady draw to <strong>80% of the circuit breaker rating</strong>{" "}
            (12A on a 15A breaker = 1,440W; 16A on a 20A breaker = 1,920W at 120V).
          </p>
        </>
      }
    >
      <WattsAmpsCalculator />
    </CalculatorShell>
  );
}
