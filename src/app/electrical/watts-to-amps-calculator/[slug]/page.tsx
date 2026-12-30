import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalculatorShell } from "@/components/common/CalculatorShell";
import { WattsAmpsCalculator } from "@/components/calculators/WattsAmpsCalculator";
import { SITE_URL } from "@/data/catalog";
import {
  getWattsPageBySlug,
  nextContinuousBreaker,
  WATTS_PAGES,
} from "@/data/watts-pages";

const DC_12V_TABLE = [10, 25, 50, 100, 150, 200, 300, 500, 750, 1000, 1500, 2000, 3000, 5000];

export function generateStaticParams() {
  return WATTS_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = getWattsPageBySlug(slug);
  if (!data) return {};

  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: { canonical: `${SITE_URL}/electrical/watts-to-amps-calculator/${data.slug}` },
  };
}

export default async function WattsConversionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = getWattsPageBySlug(slug);
  if (!data) notFound();

  const w = data.watts;
  const rows = [
    { sys: "12V DC Battery", amps: w / 12, continuous: nextContinuousBreaker(w / 12) },
    { sys: "24V DC Battery", amps: w / 24, continuous: nextContinuousBreaker(w / 24) },
    { sys: "48V DC Solar Bank", amps: w / 48, continuous: nextContinuousBreaker(w / 48) },
    { sys: "120V AC (1Φ, PF 1.0)", amps: w / 120, continuous: nextContinuousBreaker(w / 120) },
    { sys: "120V AC (1Φ, PF 0.85)", amps: w / (120 * 0.85), continuous: nextContinuousBreaker(w / (120 * 0.85)) },
    { sys: "240V AC (1Φ, PF 1.0)", amps: w / 240, continuous: nextContinuousBreaker(w / 240) },
    { sys: "208V AC (3Φ, PF 1.0)", amps: w / (208 * Math.sqrt(3)), continuous: nextContinuousBreaker(w / (208 * Math.sqrt(3))) },
    { sys: "480V AC (3Φ, PF 1.0)", amps: w / (480 * Math.sqrt(3)), continuous: nextContinuousBreaker(w / (480 * Math.sqrt(3))) },
  ];

  const faqs = data.isVoltageFocus
    ? [
        {
          question: "How do you convert watts to amps at 12 volts DC?",
          answer:
            "Divide watts directly by 12 (Amps = Watts ÷ 12). For example, 100W = 8.33A, 150W = 12.50A, 1,000W = 83.33A, and 2,000W = 166.67A.",
        },
        {
          question: "How much extra battery amps does a 12V inverter pull?",
          answer:
            "Typical pure sine wave inverters run at 85%–92% efficiency. Divide AC output watts by (12 × 0.88 ≈ 10.56) to estimate real 12V battery draw—so a 2,000W AC load pulls roughly 189A from the battery bank.",
        },
        {
          question: "Why do 12V DC systems need thicker cables than 120V AC?",
          answer:
            "Because voltage is 10× lower at 12V than at 120V, delivering the same wattage requires 10× higher current. Higher current drives both heat buildup and voltage drop, demanding oversized copper cables.",
        },
      ]
    : [
        {
          question: `How many amps is ${w.toLocaleString()} watts at 120V AC?`,
          answer: `At 120V single-phase AC (unity power factor), ${w.toLocaleString()} watts draws ${(w / 120).toFixed(2)} amps (${w.toLocaleString()} ÷ 120 = ${(w / 120).toFixed(2)} A). Continuous 3+ hour loads need at least a ${nextContinuousBreaker(w / 120)}A breaker under NEC's 125% rule.`,
        },
        {
          question: `How many amps is ${w.toLocaleString()} watts at 240V AC?`,
          answer: `At 240V single-phase AC (PF = 1.0), ${w.toLocaleString()} watts draws ${(w / 240).toFixed(2)} amps. For continuous operation (3+ hours), size the double-pole breaker to ${nextContinuousBreaker(w / 240)}A.`,
        },
        {
          question: `How many amps is ${w.toLocaleString()} watts at 12V DC?`,
          answer: `At 12V DC, ${w.toLocaleString()} watts draws ${(w / 12).toFixed(2)} amps before inverter efficiency losses. Add ~12%–15% if powering AC loads through an inverter.`,
        },
      ];

  const siblingPages = WATTS_PAGES.filter((p) => p.slug !== data.slug);

  return (
    <CalculatorShell
      title={data.h1}
      subtitle={data.subtitle}
      category="electrical"
      toolPath={`/electrical/watts-to-amps-calculator/${data.slug}`}
      codeStandard="NEC 80% Continuous Rule"
      relatedToolPaths={["/solar-hvac/electricity-cost-calculator", "/solar-hvac/solar-panel-calculator"]}
      faqs={faqs}
      guideContent={
        <>
          <h2>Quick Answer: {data.title}</h2>
          <p>{data.directAnswer}</p>

          {data.isVoltageFocus ? (
            <>
              <h3>12V DC Watts-to-Amps Conversion Chart (10W to 5,000W)</h3>
              <div className="overflow-x-auto not-prose my-4">
                <table className="w-full border-collapse border border-slate-200 text-left text-sm">
                  <thead className="bg-slate-50 text-slate-800">
                    <tr>
                      <th className="border border-slate-200 px-3 py-2">Watts (W)</th>
                      <th className="border border-slate-200 px-3 py-2">Ideal 12V DC Amps</th>
                      <th className="border border-slate-200 px-3 py-2">Est. w/ 88% Inverter*</th>
                      <th className="border border-slate-200 px-3 py-2">Min Fuse (125%)</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-600 tabular-nums">
                    {DC_12V_TABLE.map((watts) => {
                      const dcAmps = watts / 12;
                      const invAmps = watts / (12 * 0.88);
                      return (
                        <tr key={watts}>
                          <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900">
                            {watts.toLocaleString()} W
                          </td>
                          <td className="border border-slate-200 px-3 py-2">{dcAmps.toFixed(2)} A</td>
                          <td className="border border-slate-200 px-3 py-2">{invAmps.toFixed(1)} A</td>
                          <td className="border border-slate-200 px-3 py-2">
                            {nextContinuousBreaker(invAmps)} A
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                <p className="mt-1.5 text-xs text-slate-500">
                  *Assumes ~88% typical pure sine wave inverter efficiency at 12.0V nominal.
                </p>
              </div>
            </>
          ) : (
            <>
              <h3>{w.toLocaleString()} Watts in Amps by Voltage &amp; Phase</h3>
              <div className="overflow-x-auto not-prose my-4">
                <table className="w-full border-collapse border border-slate-200 text-left text-sm">
                  <thead className="bg-slate-50 text-slate-800">
                    <tr>
                      <th className="border border-slate-200 px-3 py-2">Voltage / System</th>
                      <th className="border border-slate-200 px-3 py-2">Current Draw</th>
                      <th className="border border-slate-200 px-3 py-2">125% Continuous Breaker*</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-600 tabular-nums">
                    {rows.map((r) => (
                      <tr key={r.sys}>
                        <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900 font-sans">
                          {r.sys}
                        </td>
                        <td className="border border-slate-200 px-3 py-2">{r.amps.toFixed(2)} A</td>
                        <td className="border border-slate-200 px-3 py-2">{r.continuous} A</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-1.5 text-xs text-slate-500">
                  *Standard US breaker/fuse size for loads running continuously 3+ hours (NEC 210.19 / 210.20).
                </p>
              </div>
            </>
          )}

          <h3>Typical Loads &amp; Wiring Notes</h3>
          <ul>
            <li><strong>Common Examples:</strong> {data.applianceExamples}</li>
            <li><strong>Safety &amp; Wire Sizing:</strong> {data.wireNote}</li>
          </ul>

          <h3>More Common Watts-to-Amps Conversions</h3>
          <div className="not-prose mt-3 flex flex-wrap gap-2">
            <Link
              href="/electrical/watts-to-amps-calculator"
              className="rounded-md border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-100"
            >
              All Watts ↔ Amps
            </Link>
            {siblingPages.map((sp) => (
              <Link
                key={sp.slug}
                href={`/electrical/watts-to-amps-calculator/${sp.slug}`}
                className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700"
              >
                {sp.isVoltageFocus ? "12V Chart" : `${sp.watts.toLocaleString()}W`}
              </Link>
            ))}
          </div>

          <p className="mt-4">
            Complete your circuit check with our{" "}
            <Link href="/electrical/wire-gauge-calculator" className="text-blue-600 hover:underline">
              Wire Gauge &amp; AWG Size Calculator
            </Link>
            ,{" "}
            <Link href="/electrical/nec-ampacity-chart" className="text-blue-600 hover:underline">
              NEC Table 310.16 Ampacity Chart
            </Link>
            , and{" "}
            <Link href="/electrical/voltage-drop-calculator" className="text-blue-600 hover:underline">
              Voltage Drop Calculator
            </Link>
            .
          </p>
        </>
      }
    >
      <WattsAmpsCalculator
        initialPhase={data.initialPhase}
        initialVoltage={data.initialVoltage}
        initialWatts={data.watts}
      />
    </CalculatorShell>
  );
}
