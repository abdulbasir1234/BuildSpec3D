import type { Metadata } from "next";
import { CalculatorShell } from "@/components/common/CalculatorShell";
import { GeneratorSizeCalculator } from "@/components/calculators/GeneratorSizeCalculator";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Backup Generator Size Calculator — Running & Surge Watts",
  description:
    "Calculate how big a portable or whole-house standby generator you need by summing appliance running watts and HVAC/pump starting surge watts.",
  alternates: { canonical: `${SITE_URL}/electrical/generator-size-calculator` },
};

const FAQS = [
  {
    question: "What size generator do I need to run a house during an outage?",
    answer:
      "Most US households covering essentials (refrigerator, gas furnace fan, sump pump, lights, Wi-Fi, microwave) need a 6,500W–9,000W portable generator. Adding central AC or well pumps typically requires 12,000W–22,000W.",
  },
  {
    question: "What is the difference between running watts and starting (surge) watts?",
    answer:
      "Motors inside refrigerators, sump pumps, well pumps, and AC compressors briefly pull 2× to 3× their running wattage during startup. Your generator's surge rating must handle the largest motor startup while essentials run.",
  },
];

export default function GeneratorSizePage() {
  return (
    <CalculatorShell
      title="Home Backup Generator Size Calculator"
      subtitle="Select essential appliances to compute steady running watts, peak motor startup surge, and recommended generator kW capacity."
      category="electrical"
      toolPath="/electrical/generator-size-calculator"
      codeStandard="Running + Starting Surge kW"
      faqs={FAQS}
      guideContent={
        <>
          <h2>How to Size a Portable or Standby Generator</h2>
          <p>
            Undersized generators trip overload breakers the moment a sump pump or furnace blower
            cycles on. Always add together the <strong>running watts</strong> of everything powered
            simultaneously, then add the <strong>extra starting surge</strong> of your single
            largest electric motor plus a 20% safety buffer so the generator runs efficiently around
            50%–75% load.
          </p>
        </>
      }
    >
      <GeneratorSizeCalculator />
    </CalculatorShell>
  );
}
