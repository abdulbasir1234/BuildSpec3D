import type { Metadata } from "next";
import Link from "next/link";
import { CalculatorShell } from "@/components/common/CalculatorShell";
import { GeneratorSizeCalculator } from "@/components/calculators/GeneratorSizeCalculator";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Backup Generator Size Calculator — Running & Surge Watts",
  description:
    "Size a portable or whole-house standby generator from appliance running and motor starting surge watts. Includes sump pump, fridge, HVAC & furnace wattage chart.",
  alternates: { canonical: `${SITE_URL}/electrical/generator-size-calculator` },
};

const APPLIANCE_TABLE = [
  { name: "Sump Pump (1/2 HP)", run: "950 W", surge: "2,100 W", note: "Add extra surge margin for cycling" },
  { name: "Sump Pump (1/3 HP)", run: "800 W", surge: "1,300 W", note: "Common basement backup pump" },
  { name: "Refrigerator / Freezer", run: "700 W", surge: "1,800 W", note: "Compressor cycles intermittently" },
  { name: "Gas Furnace Blower (1/2 HP)", run: "800 W", surge: "2,200 W", note: "Needs clean sine wave for controls" },
  { name: "Submersible Well Pump (3/4 HP)", run: "1,200 W", surge: "3,000 W", note: "Usually 240V dedicated circuit" },
  { name: "Central AC (3-Ton, no soft start)", run: "3,500 W", surge: "5,200+ W", note: "Soft-start kit cuts surge ~50–65%" },
  { name: "Electric Water Heater", run: "4,500 W", surge: "4,500 W", note: "Purely resistive (240V)" },
  { name: "Microwave / Coffee Maker", run: "1,200 W", surge: "1,200 W", note: "Short intermittent kitchen load" },
  { name: "LED Lights, Wi-Fi & Routers", run: "400 W", surge: "400 W", note: "Baseline home essentials" },
];

const FAQS = [
  {
    question: "What size generator do I need to run a house during an outage?",
    answer:
      "Most US households covering essentials (refrigerator, gas furnace blower, sump pump, lights, Wi-Fi, and occasional microwave) need a 6,500W–9,000W portable generator. Adding central AC, well pumps, or electric water heaters typically requires 12,000W–22,000W standby capacity.",
  },
  {
    question: "What size generator do I need to run a sump pump?",
    answer:
      "A typical 1/2 HP sump pump draws ~950 running watts and ~2,100 starting surge watts. Running the pump alone safely needs at least a 3,000W–3,500W generator. Running a sump pump alongside a refrigerator, furnace blower, and lights typically calls for a 6,500W–7,500W generator.",
  },
  {
    question: "What is the difference between running watts and starting (surge) watts?",
    answer:
      "Induction motors inside refrigerators, sump pumps, well pumps, and AC compressors briefly pull 2× to 3× their running wattage during startup. Your generator's surge rating must handle the largest motor startup while all other selected loads remain running.",
  },
  {
    question: "Why should I add a 20% safety buffer when sizing a generator?",
    answer:
      "Generators operate most reliably, quietly, and fuel-efficiently at 50%–75% of rated continuous load. Adding 20% headroom prevents nuisance breaker trips and leaves margin for extra chargers, fans, or colder startup conditions.",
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
      relatedToolPaths={["/solar-hvac/solar-panel-calculator", "/solar-hvac/electricity-cost-calculator"]}
      faqs={FAQS}
      guideContent={
        <>
          <h2>How to Size a Portable or Standby Generator</h2>
          <p>
            Undersized generators trip overload breakers the moment a sump pump or furnace blower
            cycles on. Use this two-step formula:
          </p>
          <ul>
            <li><strong>Total Running Watts:</strong> Sum the steady running watts of every appliance powered simultaneously.</li>
            <li><strong>Peak Starting Watts:</strong> Add the <strong>extra surge</strong> (<code>Starting &minus; Running</code>) of your single largest electric motor, then multiply running capacity by <code>1.20</code> (20% headroom).</li>
          </ul>

          <h3>Common Home Appliance Running &amp; Starting Surge Wattages</h3>
          <div className="overflow-x-auto not-prose my-4">
            <table className="w-full border-collapse border border-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-slate-800">
                <tr>
                  <th className="border border-slate-200 px-3 py-2">Appliance</th>
                  <th className="border border-slate-200 px-3 py-2">Running Watts</th>
                  <th className="border border-slate-200 px-3 py-2">Starting Surge</th>
                  <th className="border border-slate-200 px-3 py-2">Sizing Note</th>
                </tr>
              </thead>
              <tbody className="text-slate-600">
                {APPLIANCE_TABLE.map((row) => (
                  <tr key={row.name}>
                    <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900">
                      {row.name}
                    </td>
                    <td className="border border-slate-200 px-3 py-2 tabular-nums">{row.run}</td>
                    <td className="border border-slate-200 px-3 py-2 tabular-nums">{row.surge}</td>
                    <td className="border border-slate-200 px-3 py-2">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3>Typical Generator Tiers for US Homes</h3>
          <div className="overflow-x-auto not-prose my-4">
            <table className="w-full border-collapse border border-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-slate-800">
                <tr>
                  <th className="border border-slate-200 px-3 py-2">Generator Size</th>
                  <th className="border border-slate-200 px-3 py-2">Best Fit</th>
                  <th className="border border-slate-200 px-3 py-2">Typical Coverage</th>
                </tr>
              </thead>
              <tbody className="text-slate-600">
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900">3.0 – 4.0 kW</td>
                  <td className="border border-slate-200 px-3 py-2">Single-circuit / Inverter</td>
                  <td className="border border-slate-200 px-3 py-2">Sump pump alone, OR fridge + lights + Wi-Fi</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900">6.5 – 9.0 kW</td>
                  <td className="border border-slate-200 px-3 py-2">Essential Home Portable</td>
                  <td className="border border-slate-200 px-3 py-2">Fridge, furnace fan, sump pump, lights, microwave</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900">10 – 14 kW</td>
                  <td className="border border-slate-200 px-3 py-2">Large Portable / Compact Standby</td>
                  <td className="border border-slate-200 px-3 py-2">Essentials + 240V well pump or small AC</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900">16 – 24 kW</td>
                  <td className="border border-slate-200 px-3 py-2">Whole-House Standby (NG/LP)</td>
                  <td className="border border-slate-200 px-3 py-2">Whole home incl. 3–5 ton central AC &amp; appliances</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Plan Transfer Switch Wiring &amp; Backup Power</h3>
          <p>
            Convert generator kW into breaker amperage with our{" "}
            <Link href="/electrical/watts-to-amps-calculator" className="text-blue-600 hover:underline">
              Watts to Amps Calculator
            </Link>
            , size inlet cable gauge for long outdoor runs with the{" "}
            <Link href="/electrical/wire-gauge-calculator" className="text-blue-600 hover:underline">
              Wire Gauge Calculator
            </Link>
            , or compare backup runtime against rooftop PV using the{" "}
            <Link href="/solar-hvac/solar-panel-calculator" className="text-blue-600 hover:underline">
              Solar Panel Size Calculator
            </Link>
            . Need exact sump pump numbers? Read{" "}
            <Link
              href="/guides/what-size-generator-for-sump-pump-and-house"
              className="text-blue-600 hover:underline"
            >
              What Size Generator Do You Need for a Sump Pump &amp; House?
            </Link>
            .
          </p>
        </>
      }
    >
      <GeneratorSizeCalculator />
    </CalculatorShell>
  );
}
