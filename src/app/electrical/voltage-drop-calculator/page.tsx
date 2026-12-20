import type { Metadata } from "next";
import { CalculatorShell } from "@/components/common/CalculatorShell";
import { VoltageDropCalculator } from "@/components/calculators/VoltageDropCalculator";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Voltage Drop Calculator — US NEC Copper & Aluminum Wire Sizing",
  description:
    "Calculate DC, single-phase, and three-phase AC voltage drop percentage and recommended AWG wire upsize per NEC 210.19 (3% branch / 5% total limit).",
  alternates: { canonical: `${SITE_URL}/electrical/voltage-drop-calculator` },
};

const FAQS = [
  {
    question: "What is the maximum recommended voltage drop under the NEC?",
    answer:
      "NEC 210.19 Informational Note No. 4 recommends limiting voltage drop to 3% on branch circuits or feeders individually, and 5% combined total from the service panel to the furthest outlet.",
  },
  {
    question: "Why does Aluminum wire require a larger gauge than Copper?",
    answer:
      "Aluminum has higher electrical resistivity (K = 21.2 vs 12.9 for copper), resulting in roughly 64% more voltage drop per foot at the same AWG size. Upsizing aluminum one or two sizes restores equivalent voltage drop.",
  },
  {
    question: "Should I enter one-way distance or round-trip wire length?",
    answer:
      "Enter the one-way distance from the panel to the load. Our formula automatically accounts for the round-trip return path (factor of 2 for DC/single-phase, or √3 for balanced 3-phase).",
  },
];

export default function VoltageDropPage() {
  return (
    <CalculatorShell
      title="Voltage Drop Calculator (NEC)"
      subtitle="Compute exact voltage drop percentage, voltage at the load, and minimum AWG wire size for copper and aluminum runs."
      category="electrical"
      toolPath="/electrical/voltage-drop-calculator"
      codeStandard="NEC 210.19 / Ch. 9"
      faqs={FAQS}
      guideContent={
        <>
          <h2>US NEC Voltage Drop Formula</h2>
          <p>
            Long electrical runs to detached garages, well pumps, RV pedestals, and EV chargers
            suffer voltage sag even when the wire gauge satisfies short-run ampacity. Standard NEC
            estimation uses:
          </p>
          <ul>
            <li>
              <strong>Single-Phase / DC:</strong> <code>V_drop = (2 &times; K &times; I &times; L) &divide; CM</code>
            </li>
            <li>
              <strong>Three-Phase AC:</strong> <code>V_drop = (&radic;3 &times; K &times; I &times; L) &divide; CM</code>
            </li>
            <li>
              Where <code>K = 12.9</code> (Copper) or <code>21.2</code> (Aluminum), <code>I</code>{" "}
              = Amps, <code>L</code> = one-way feet, and <code>CM</code> = conductor circular mils.
            </li>
          </ul>
        </>
      }
    >
      <VoltageDropCalculator focusMode="voltage-drop" />
    </CalculatorShell>
  );
}
