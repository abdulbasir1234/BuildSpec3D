import type { Metadata } from "next";
import Link from "next/link";
import { GuideShell } from "@/components/common/GuideShell";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "What Size Generator for a Sump Pump & House? (Sizing Guide)",
  description:
    "Learn exact running and starting surge watts for 1/3 HP, 1/2 HP, and 3/4 HP sump pumps—plus portable and standby generator tiers for US homes.",
  alternates: { canonical: `${SITE_URL}/guides/what-size-generator-for-sump-pump-and-house` },
};

const FAQS = [
  {
    question: "What size generator is needed to run a 1/2 HP sump pump?",
    answer:
      "A typical 1/2 HP sump pump draws about 950 running watts and 2,100 starting surge watts. Running it alone safely requires at least a 3,000W–3,500W portable/inverter generator so the motor starts reliably with 20%+ headroom.",
  },
  {
    question: "Can a 2,000W inverter generator run a sump pump?",
    answer:
      "Usually only for a small 1/3 HP pump (~800W run / ~1,300W surge) with nothing else plugged in. For a 1/2 HP or 3/4 HP sump pump, a 2,000W generator frequently trips its overload breaker at startup.",
  },
  {
    question: "What size generator do I need to run my house essentials plus a sump pump?",
    answer:
      "Covering a refrigerator (700W/1,800W), gas furnace blower (800W/2,200W), 1/2 HP sump pump (950W/2,100W), and LED lights/Wi-Fi (400W) totals ~2,850 running watts and ~4,250 peak starting watts. A 6,500W–7,500W portable generator provides comfortable headroom.",
  },
  {
    question: "Do I need a pure sine wave inverter generator for a furnace blower?",
    answer:
      "Yes, strongly recommended. Modern high-efficiency gas furnaces have sensitive control boards that can fault or buzz on high total harmonic distortion (THD) from cheap conventional generators. Look for <5% THD.",
  },
];

export default function GeneratorSumpPumpGuidePage() {
  return (
    <GuideShell
      slug="what-size-generator-for-sump-pump-and-house"
      title="What Size Generator Do You Need to Run a Sump Pump (and Your House)?"
      subtitle="Exact running vs. starting surge wattage math for basement sump pumps, refrigerators, gas furnaces, well pumps, and central AC."
      categoryLabel="Backup Power Guide"
      codeStandard="Running + Surge kW"
      ctaToolPaths={[
        "/electrical/generator-size-calculator",
        "/electrical/watts-to-amps-calculator",
        "/electrical/wire-gauge-calculator",
        "/solar-hvac/solar-panel-calculator",
      ]}
      faqs={FAQS}
    >
      <h2>Short Answer: Sump Pump Generator Sizes</h2>
      <p>
        Electric sump pump motors pull <strong>2&times; to 3&times; their running watts</strong> for
        1–2 seconds every time the float switch clicks on. Never size a generator by running watts
        alone:
      </p>
      <div className="overflow-x-auto not-prose my-4">
        <table className="w-full border-collapse border border-slate-200 text-left text-sm">
          <thead className="bg-slate-50 text-slate-800">
            <tr>
              <th className="border border-slate-200 px-3 py-2">Sump Pump Size</th>
              <th className="border border-slate-200 px-3 py-2">Running Watts</th>
              <th className="border border-slate-200 px-3 py-2">Starting Surge</th>
              <th className="border border-slate-200 px-3 py-2">Min Generator (Pump Only)</th>
            </tr>
          </thead>
          <tbody className="text-slate-600 tabular-nums">
            <tr>
              <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900">1/3 HP</td>
              <td className="border border-slate-200 px-3 py-2">~800 W</td>
              <td className="border border-slate-200 px-3 py-2">~1,300 W</td>
              <td className="border border-slate-200 px-3 py-2">2,200 – 2,500 W</td>
            </tr>
            <tr>
              <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900">1/2 HP</td>
              <td className="border border-slate-200 px-3 py-2">~950 W</td>
              <td className="border border-slate-200 px-3 py-2">~2,100 W</td>
              <td className="border border-slate-200 px-3 py-2">3,000 – 3,500 W</td>
            </tr>
            <tr>
              <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900">3/4 HP</td>
              <td className="border border-slate-200 px-3 py-2">~1,200 W</td>
              <td className="border border-slate-200 px-3 py-2">~2,900 W</td>
              <td className="border border-slate-200 px-3 py-2">3,500 – 4,500 W</td>
            </tr>
            <tr>
              <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900">1 HP</td>
              <td className="border border-slate-200 px-3 py-2">~1,500 W</td>
              <td className="border border-slate-200 px-3 py-2">~3,800 W</td>
              <td className="border border-slate-200 px-3 py-2">4,500 – 5,500 W</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Worked Formula: Adding House Essentials</h2>
      <p>
        Use this realistic worst-case calculation assuming your single largest motor starts while
        every other essential load is already running:
      </p>
      <ul>
        <li>Refrigerator / Freezer: <code>700 W</code> run (<code>+1,100 W</code> extra surge)</li>
        <li>Gas Furnace Blower (1/2 HP): <code>800 W</code> run (<code>+1,400 W</code> extra surge)</li>
        <li>Sump Pump (1/2 HP): <code>950 W</code> run (<code>+1,150 W</code> extra surge)</li>
        <li>LED Lights, Wi-Fi &amp; Routers: <code>400 W</code> run (<code>0 W</code> surge)</li>
        <li><strong>Total Running Load:</strong> <code>2,850 W</code></li>
        <li><strong>Peak Starting Load:</strong> <code>2,850 + 1,400 (largest surge delta) = 4,250 W</code></li>
        <li><strong>With 20% Running Headroom:</strong> <code>~3,500 W running / ~5,000+ W peak</code> (most homeowners buy a <strong>6,500W–7,500W portable</strong> so a microwave, toaster, or second pump won&apos;t overload it).</li>
      </ul>

      <h2>4 Common House Backup Generator Bundles</h2>
      <div className="overflow-x-auto not-prose my-4">
        <table className="w-full border-collapse border border-slate-200 text-left text-sm">
          <thead className="bg-slate-50 text-slate-800">
            <tr>
              <th className="border border-slate-200 px-3 py-2">Scenario</th>
              <th className="border border-slate-200 px-3 py-2">Loads Included</th>
              <th className="border border-slate-200 px-3 py-2">Recommended Size</th>
            </tr>
          </thead>
          <tbody className="text-slate-600">
            <tr>
              <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900">Storm Basement Only</td>
              <td className="border border-slate-200 px-3 py-2">1/2 HP sump pump + router + work light</td>
              <td className="border border-slate-200 px-3 py-2">3.0 – 3.5 kW Inverter</td>
            </tr>
            <tr>
              <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900">Core Essentials</td>
              <td className="border border-slate-200 px-3 py-2">Sump pump, fridge, gas furnace, lights, microwave</td>
              <td className="border border-slate-200 px-3 py-2">6.5 – 9.0 kW Portable</td>
            </tr>
            <tr>
              <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900">Rural Well &amp; Heat</td>
              <td className="border border-slate-200 px-3 py-2">Essentials + 240V submersible well pump</td>
              <td className="border border-slate-200 px-3 py-2">10 – 14 kW Standby/Portable</td>
            </tr>
            <tr>
              <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900">Whole-House Comfort</td>
              <td className="border border-slate-200 px-3 py-2">Essentials + 3–5 ton central AC &amp; water heater</td>
              <td className="border border-slate-200 px-3 py-2">16 – 24 kW Standby (NG/LP)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Safety Note: Carbon Monoxide &amp; Transfer Switches</h2>
      <p>
        Always operate portable generators outdoors at least 20 feet away from doors, windows, and
        vents—never inside a garage or basement. To backfeed a home electrical panel legally and
        safely, install a UL-listed <strong>transfer switch or mechanical interlock kit</strong>{" "}
        sized to your generator&apos;s 240V output breaker (check amperage using our{" "}
        <Link href="/electrical/watts-to-amps-calculator" className="text-blue-600 hover:underline">
          Watts to Amps Calculator
        </Link>
        ).
      </p>
    </GuideShell>
  );
}
