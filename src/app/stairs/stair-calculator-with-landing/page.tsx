import type { Metadata } from "next";
import { CalculatorShell } from "@/components/common/CalculatorShell";
import { StairCalculator } from "@/components/calculators/StairCalculator";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Stair Calculator with Landing — 3D L-Shape & Straight Flight",
  description:
    "Design 90-degree L-shaped or straight staircases with an intermediate landing in 3D. Split risers evenly, size 4×4 posts and framing joists, and check IRC landing clearance.",
  alternates: { canonical: `${SITE_URL}/stairs/stair-calculator-with-landing` },
};

const FAQS = [
  {
    question: "When does US building code require a stair landing?",
    answer:
      "Under IRC R311.7.3, a flight of stairs cannot exceed 12 feet 7 inches (151 inches) in vertical rise between floor levels or intermediate landings. Landings are also used whenever turning stairs 90° or 180°.",
  },
  {
    question: "What is the minimum size for a stair landing?",
    answer:
      "IRC R311.7.6 requires a landing width at least equal to the stair width and a minimum depth of 36 inches in the direction of travel.",
  },
  {
    question: "Do both flights have to have the same riser height?",
    answer:
      "Yes. Keeping the exact same riser height on both the lower and upper flights prevents tripping hazards and keeps you within the IRC 3/8-inch maximum riser variance across a single flight.",
  },
];

export default function StairLandingPage() {
  return (
    <CalculatorShell
      title="Stair Calculator with Landing (3D)"
      subtitle="Split tall vertical rises into lower and upper flights with a 90° L-turn or straight landing platform, 4×4 support posts, and stringer lengths."
      category="stairs"
      toolPath="/stairs/stair-calculator-with-landing"
      codeStandard="IRC R311.7.3 / R311.7.6"
      faqs={FAQS}
      guideContent={
        <>
          <h2>Designing Stairs with an Intermediate Landing</h2>
          <p>
            Adding an intermediate landing breaks up steep runs, enables compact{" "}
            <strong>90-degree L-turns</strong> around corners, and keeps total rise per flight
            below the <strong>151-inch (12&apos;-7&quot;) IRC vertical limit</strong>. Splitting a
            16-step staircase into two 8-riser flights also drastically reduces stringer bounce and
            preserves deeper throat strength on 2&times;12 boards.
          </p>

          <h3>Landing Framing Checklist</h3>
          <ul>
            <li>
              <strong>Minimum Footprint:</strong> At least <code>Stair Width &times; 36&quot;</code>{" "}
              clear walking surface (e.g., 36&quot; &times; 36&quot; minimum).
            </li>
            <li>
              <strong>Consistent Riser Height:</strong> Set the landing deck surface at an exact
              integer multiple of your individual riser height so every step feels identical.
            </li>
            <li>
              <strong>Support Framing:</strong> Frame exterior landings with 4&times;4 or 6&times;6
              corner posts below frost depth and double rim joists where upper and lower stringers
              hang.
            </li>
          </ul>
        </>
      }
    >
      <StairCalculator defaultMode="landing" />
    </CalculatorShell>
  );
}
