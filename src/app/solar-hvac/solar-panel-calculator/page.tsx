import type { Metadata } from "next";
import { CalculatorShell } from "@/components/common/CalculatorShell";
import { SolarEnergyCalculator } from "@/components/calculators/SolarEnergyCalculator";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Solar Panel Size Calculator — kW Array, Panel Count & US Sun Hours",
  description:
    "Calculate how many solar panels and what kW array size you need based on your monthly kWh electric bill, US sun-hour zone, and panel wattage.",
  alternates: { canonical: `${SITE_URL}/solar-hvac/solar-panel-calculator` },
};

const FAQS = [
  {
    question: "How many solar panels are needed to power an average US home?",
    answer:
      "The average US home using ~900–950 kWh per month in a 4.5 peak sun-hour zone typically needs a 7.6 kW to 8.4 kW DC array—around 19 to 21 high-efficiency 400W solar panels.",
  },
  {
    question: "Why does the solar sizing formula use an 80% derating factor?",
    answer:
      "Real-world rooftop systems lose roughly 15%–20% between DC panel nameplate output and AC wall power due to inverter conversion, panel heat buildup, dust, shading, and DC wiring resistance.",
  },
];

export default function SolarPanelPage() {
  return (
    <CalculatorShell
      title="Solar Panel & System Size Calculator"
      subtitle="Size a US rooftop solar PV array in kW DC, panel count, roof square footage, and annual bill savings using regional NREL peak sun-hours."
      category="solar-hvac"
      toolPath="/solar-hvac/solar-panel-calculator"
      codeStandard="NREL Peak Sun Hours"
      relatedToolPaths={[
        "/roofing/pitch-calculator",
        "/electrical/watts-to-amps-calculator",
        "/electrical/wire-gauge-calculator",
        "/electrical/generator-size-calculator",
      ]}
      faqs={FAQS}
      guideContent={
        <>
          <h2>How Rooftop Solar Array Sizing Works</h2>
          <p>
            Divide your target daily kWh consumption by your region&apos;s average{" "}
            <strong>Peak Sun Hours</strong> (from ~3.8 in the Pacific Northwest to ~6.0 in Arizona
            and Southern California), then divide by an <strong>0.80 system efficiency factor</strong>{" "}
            to account for inverter and thermal losses. Dividing total DC watts by 400W gives your
            required solar panel count.
          </p>
        </>
      }
    >
      <SolarEnergyCalculator mode="solar" />
    </CalculatorShell>
  );
}
