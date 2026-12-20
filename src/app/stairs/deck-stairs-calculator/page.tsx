import type { Metadata } from "next";
import { CalculatorShell } from "@/components/common/CalculatorShell";
import { StairCalculator } from "@/components/calculators/StairCalculator";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Deck Stair Stringer Calculator — 3D Treated Lumber & Landing Pad",
  description:
    "Calculate pressure-treated 2×12 deck stair stringers, dual 5/4×6 deck-board treads, concealed hangers, and concrete bottom pad volume in 3D.",
  alternates: { canonical: `${SITE_URL}/stairs/deck-stairs-calculator` },
};

const FAQS = [
  {
    question: "How far apart should deck stair stringers be spaced for composite decking?",
    answer:
      "Most composite decking manufacturers (Trex, TimberTech, Azek) strictly require 12-inch (or even 9-inch) on-center stringer spacing to prevent tread sagging, whereas thick 2×6 treated lumber may allow 16-inch O.C.",
  },
  {
    question: "Should deck stringers sit directly on dirt?",
    answer:
      "No. Even UC4A ground-contact pressure-treated 2×12 stringers should rest on a poured concrete landing pad (minimum 36\" deep × 4\" thick) or patio pavers to prevent rot and frost heave.",
  },
  {
    question: "How many 5/4×6 deck boards make one stair tread?",
    answer:
      "Each nominal 5/4×6 deck board measures 5-1/2 inches wide. Two boards placed side by side with a 1/4-inch drainage gap total 11-1/4 inches—matching an ideal 10.5\"–11.25\" exterior stair run.",
  },
];

export default function DeckStairsPage() {
  return (
    <CalculatorShell
      title="Deck Stair Stringer Calculator (3D)"
      subtitle="Size UC4A pressure-treated 2×12 deck stringers at 12&quot; or 16&quot; O.C., dual 5/4×6 tread boards, hangers, and bottom concrete landing pad."
      category="stairs"
      toolPath="/stairs/deck-stairs-calculator"
      codeStandard="IRC R311.7 / AWC DCA6"
      faqs={FAQS}
      guideContent={
        <>
          <h2>Exterior Deck Stair Framing Essentials</h2>
          <p>
            Unlike indoor stairs anchored between walls, exterior deck stairs are exposed to rain,
            freeze-thaw cycles, and heavy composite tread loads. Using{" "}
            <strong>12&quot; O.C. stringer spacing</strong> eliminates bouncy treads, and leaving a
            1/8&quot;–1/4&quot; gap between two 5/4&times;6 boards allows water and snow to drain
            freely.
          </p>

          <h3>Measuring Deck Rise Properly</h3>
          <p>
            Measure vertically from the <strong>top of your finished concrete landing pad</strong>{" "}
            (or patio) up to the top surface of your finished deck boards. When attaching stringers
            one step down below the deck rim joist, use concealed Simpson LSC or LUS210 hangers
            fastened with hot-dip galvanized structural screws—never rely on toe-nailing alone.
          </p>
        </>
      }
    >
      <StairCalculator defaultMode="deck" />
    </CalculatorShell>
  );
}
