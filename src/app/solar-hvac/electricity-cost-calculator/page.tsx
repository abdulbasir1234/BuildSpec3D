import type { Metadata } from "next";
import { CalculatorShell } from "@/components/common/CalculatorShell";
import { SolarEnergyCalculator } from "@/components/calculators/SolarEnergyCalculator";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Electricity Cost Calculator — kWh Usage & Monthly USD Bill",
  description:
    "Calculate daily, monthly, and annual US electricity costs in USD for space heaters, EV chargers, central air conditioning, and home appliances.",
  alternates: { canonical: `${SITE_URL}/solar-hvac/electricity-cost-calculator` },
};

const FAQS = [
  {
    question: "How much does it cost to run a 1500W space heater per month?",
    answer:
      "At the US average rate of $0.17/kWh, running a 1,500W (1.5 kW) heater 6 hours per day consumes 270 kWh/month, costing about $45.90 per month.",
  },
  {
    question: "How do I calculate electricity cost per hour?",
    answer:
      "Convert Watts to kilowatts (divide by 1,000), then multiply by your utility rate in dollars per kWh. A 1,000W (1 kW) appliance running for 1 hour at $0.17/kWh costs $0.17.",
  },
];

export default function ElectricityCostPage() {
  return (
    <CalculatorShell
      title="Electricity Cost & kWh Usage Calculator"
      subtitle="Calculate daily, monthly, and annual US electricity costs for EV chargers, HVAC units, space heaters, and home workshop equipment."
      category="solar-hvac"
      toolPath="/solar-hvac/electricity-cost-calculator"
      codeStandard="USD / kWh"
      faqs={FAQS}
      guideContent={
        <>
          <h2>Electricity Cost Formula</h2>
          <p>
            Utility bills charge by the <strong>kilowatt-hour (kWh)</strong>—1,000 watts operating
            for 1 hour. Use <code>Daily Cost = (Watts &divide; 1000) &times; Hours/Day &times; Rate($/kWh)</code>.
            US residential electric rates typically range from <code>$0.12/kWh</code> (Pacific NW /
            Midwest) to <code>$0.30–$0.42/kWh</code> (California &amp; New England).
          </p>
        </>
      }
    >
      <SolarEnergyCalculator mode="electricity-cost" />
    </CalculatorShell>
  );
}
