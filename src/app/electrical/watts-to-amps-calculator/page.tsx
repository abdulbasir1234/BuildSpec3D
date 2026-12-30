import type { Metadata } from "next";
import Link from "next/link";
import { CalculatorShell } from "@/components/common/CalculatorShell";
import { WattsAmpsCalculator } from "@/components/calculators/WattsAmpsCalculator";
import { SITE_URL } from "@/data/catalog";
import { WATTS_PAGES } from "@/data/watts-pages";

export const metadata: Metadata = {
  title: "Watts to Amps Calculator — 12V DC, 120V/240V & 3-Phase",
  description:
    "Convert Watts to Amps and Amps to Watts across 12V/24V/48V DC, 120V/240V AC, and 3-phase circuits. Includes NEC 80% breaker sizing and 50W–10,000W lookup chart.",
  alternates: { canonical: `${SITE_URL}/electrical/watts-to-amps-calculator` },
};

const QUICK_TABLE = [
  { w: "50 W", v12: "4.17 A", v120: "0.42 A", v240: "0.21 A", example: "LED fixtures, laptop charger" },
  { w: "100 W", v12: "8.33 A", v120: "0.83 A", v240: "0.42 A", example: "Box fan, router + modem" },
  { w: "150 W", v12: "12.50 A", v120: "1.25 A", v240: "0.63 A", example: "TV, small inverter load" },
  { w: "200 W", v12: "16.67 A", v120: "1.67 A", v240: "0.83 A", example: "Gaming monitor / small PC" },
  { w: "350 W", v12: "29.17 A", v120: "2.92 A", v240: "1.46 A", example: "Desktop workstation, fridge avg" },
  { w: "500 W", v12: "41.67 A", v120: "4.17 A", v240: "2.08 A", example: "Coffee grinder, sump standby" },
  { w: "1,000 W", v12: "83.33 A", v120: "8.33 A", v240: "4.17 A", example: "Small microwave, toaster" },
  { w: "1,500 W", v12: "125.00 A", v120: "12.50 A", v240: "6.25 A", example: "Space heater, hair dryer" },
  { w: "1,700 W", v12: "141.67 A", v120: "14.17 A", v240: "7.08 A", example: "Large microwave, kettle" },
  { w: "2,000 W", v12: "166.67 A", v120: "16.67 A", v240: "8.33 A", example: "RV inverter / garage tools" },
  { w: "2,800 W", v12: "233.33 A", v120: "23.33 A", v240: "11.67 A", example: "Window AC / shop compressor" },
  { w: "5,000 W", v12: "416.67 A", v120: "41.67 A", v240: "20.83 A", example: "Electric water heater / heater" },
  { w: "10,000 W", v12: "833.33 A", v120: "83.33 A", v240: "41.67 A", example: "EV charger / range / furnace" },
];

const FAQS = [
  {
    question: "How many amps is 1500 watts at 120 volts?",
    answer:
      "At 120V AC (unity power factor), 1,500 watts draws 12.50 amps (1,500 ÷ 120 = 12.50 A). That works for short-duration loads on a 15A breaker, but exceeds the 12A (1,440W) NEC 80% continuous load limit—so continuous 3+ hour loads at 1,500W require a 20A circuit.",
  },
  {
    question: "How many amps is 2000 watts at 12V DC vs. 120V AC?",
    answer:
      "At 12V DC, 2,000 watts draws 166.67 amps before inverter efficiency losses (often ~185–195A real battery draw). At 120V AC (PF 1.0), 2,000 watts draws 16.67 amps, requiring a 20A breaker for non-continuous use or 25A for continuous loads.",
  },
  {
    question: "How many amps is 150 watts at 12V DC and 120V AC?",
    answer:
      "150 watts draws 12.50 amps on a 12V DC battery circuit (150 ÷ 12 = 12.50 A), 1.25 amps on a 120V AC household outlet, and 0.63 amps on a 240V AC circuit.",
  },
  {
    question: "How do you convert Watts to Amps for 3-phase power?",
    answer:
      "Divide Watts by (Line Voltage × √3 × Power Factor). For example, at 208V 3-phase with 0.85 power factor, divide Watts by (208 × 1.732 × 0.85 = 306.2). A 10,000W load pulls roughly 32.66 amps per phase.",
  },
  {
    question: "What is the NEC 80% continuous load rule for breakers?",
    answer:
      "Under NEC 210.19 / 210.20, loads operating continuously for 3 hours or more (EV chargers, space heaters, commercial lighting) must not exceed 80% of the breaker's rating—12A (1,440W at 120V) on a 15A breaker, 16A (1,920W) on a 20A breaker, and 32A (7,680W at 240V) on a 40A breaker.",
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
      relatedToolPaths={["/solar-hvac/electricity-cost-calculator", "/solar-hvac/solar-panel-calculator"]}
      faqs={FAQS}
      guideContent={
        <>
          <h2>Wattage-to-Amperage Formulas</h2>
          <p>
            To convert <strong>watts to amps</strong>, divide power in watts by voltage (and by{" "}
            <code>power factor</code> for inductive AC motors or <code>&radic;3 &times; PF</code>{" "}
            for three-phase AC circuits). Purely resistive heaters, toasters, and incandescent
            bulbs have a power factor of <code>1.0</code>.
          </p>
          <ul>
            <li><strong>DC Circuit (12V / 24V / 48V):</strong> <code>Amps = Watts &divide; Volts</code></li>
            <li><strong>Single-Phase AC (120V / 240V):</strong> <code>Amps = Watts &divide; (Volts &times; Power Factor)</code></li>
            <li><strong>Three-Phase AC (208V / 480V):</strong> <code>Amps = Watts &divide; (&radic;3 &times; Volts &times; Power Factor)</code></li>
          </ul>

          <h3>Watts to Amps Quick Conversion Table (PF = 1.0)</h3>
          <div className="overflow-x-auto not-prose my-4">
            <table className="w-full border-collapse border border-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-slate-800">
                <tr>
                  <th className="border border-slate-200 px-3 py-2">Watts (W)</th>
                  <th className="border border-slate-200 px-3 py-2">12V DC</th>
                  <th className="border border-slate-200 px-3 py-2">120V AC (1&Phi;)</th>
                  <th className="border border-slate-200 px-3 py-2">240V AC (1&Phi;)</th>
                  <th className="border border-slate-200 px-3 py-2">Typical Load</th>
                </tr>
              </thead>
              <tbody className="text-slate-600">
                {QUICK_TABLE.map((row) => (
                  <tr key={row.w}>
                    <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900 tabular-nums">
                      {row.w}
                    </td>
                    <td className="border border-slate-200 px-3 py-2 tabular-nums">{row.v12}</td>
                    <td className="border border-slate-200 px-3 py-2 tabular-nums">{row.v120}</td>
                    <td className="border border-slate-200 px-3 py-2 tabular-nums">{row.v240}</td>
                    <td className="border border-slate-200 px-3 py-2">{row.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3>Popular Dedicated Conversion Guides</h3>
          <div className="not-prose my-3 flex flex-wrap gap-2">
            {WATTS_PAGES.map((wp) => (
              <Link
                key={wp.slug}
                href={`/electrical/watts-to-amps-calculator/${wp.slug}`}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 transition-colors"
              >
                {wp.isVoltageFocus ? "12V DC Chart" : `${wp.watts.toLocaleString()}W to Amps`}
              </Link>
            ))}
          </div>

          <h3>Next Steps: Size Wire Gauge, Voltage Drop &amp; Breaker Ampacity</h3>
          <p>
            Amperage alone does not finish a safe circuit design—long wire runs need upsizing to
            avoid overheating and excessive voltage drop. Check minimum conductor size with our{" "}
            <Link href="/electrical/wire-gauge-calculator" className="text-blue-600 hover:underline">
              Wire Gauge &amp; AWG Size Calculator
            </Link>
            , compare 60&deg;C / 75&deg;C / 90&deg;C ratings on the{" "}
            <Link href="/electrical/nec-ampacity-chart" className="text-blue-600 hover:underline">
              NEC Table 310.16 Ampacity Chart
            </Link>
            , and verify 3% branch drop limits with our{" "}
            <Link href="/electrical/voltage-drop-calculator" className="text-blue-600 hover:underline">
              Voltage Drop Calculator
            </Link>
            . For monthly operating cost, enter your wattage into the{" "}
            <Link href="/solar-hvac/electricity-cost-calculator" className="text-blue-600 hover:underline">
              Electricity Cost &amp; kWh Calculator
            </Link>
            .
          </p>
        </>
      }
    >
      <WattsAmpsCalculator />
    </CalculatorShell>
  );
}
