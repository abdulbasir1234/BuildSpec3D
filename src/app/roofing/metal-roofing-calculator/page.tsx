import type { Metadata } from "next";
import { CalculatorShell } from "@/components/common/CalculatorShell";
import { RoofCalculator } from "@/components/calculators/RoofCalculator";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Metal Roofing Calculator — 3D Panels, Standing Seam & Screws",
  description:
    "Calculate ribbed 36\" or standing seam 16\" metal roofing panel counts, exact sheet cut length, ridge cap pieces, and fastener counts in 3D.",
  alternates: { canonical: `${SITE_URL}/roofing/metal-roofing-calculator` },
};

const FAQS = [
  {
    question: "What is the standard coverage width of ribbed metal roof panels?",
    answer:
      "Most US residential and agricultural exposed-fastener metal panels (such as Tuff-Rib or R-Panel) measure 38 inches overall but provide 36 inches (3 feet) of net coverage after overlapping the side rib.",
  },
  {
    question: "How many screws do I need per square of metal roofing?",
    answer:
      "Exposed-fastener metal roofs typically require around 70 to 85 neoprene-washer metal-to-wood screws per 100 sq ft (1 square), spaced along purlins or sheathing rows every 24 inches.",
  },
  {
    question: "How much overhang should metal roof sheets have at the eave?",
    answer:
      "Extend metal panels 1-1/2 to 2 inches past the eave drip edge or fascia so rainwater drops cleanly into the gutter without wicking back onto roof decking.",
  },
];

export default function MetalRoofingPage() {
  return (
    <CalculatorShell
      title="Metal Roofing Panel & Sheet Calculator (3D)"
      subtitle="Calculate 36&quot; ribbed or 16&quot; standing seam metal panel counts, exact cut sheet length, ridge caps, and screw counts."
      category="roofing"
      toolPath="/roofing/metal-roofing-calculator"
      codeStandard="36&quot; Ag / 16&quot; Standing Seam"
      faqs={FAQS}
      guideContent={
        <>
          <h2>Ordering Custom-Cut Metal Roofing Panels</h2>
          <p>
            Unlike asphalt shingles sold in fixed bundles, metal roofing panels are custom roll-formed
            to the exact eave-to-ridge slope length of your building. Dividing the total ridge
            length (plus gable overhangs) by the panel&apos;s <strong>net coverage width</strong>{" "}
            (36&quot; for classic ag/barn panels or 16&quot; for concealed-clip standing seam) gives
            exact panel count per side with minimal side waste.
          </p>
        </>
      }
    >
      <RoofCalculator defaultMode="metal" />
    </CalculatorShell>
  );
}
