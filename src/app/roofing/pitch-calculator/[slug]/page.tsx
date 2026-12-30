import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalculatorShell } from "@/components/common/CalculatorShell";
import { RoofCalculator } from "@/components/calculators/RoofCalculator";
import { SITE_URL } from "@/data/catalog";
import { formatFeetInches, getPitchPageBySlug, PITCH_PAGES } from "@/data/pitch-pages";

const COMMON_SPANS_FT = [12, 16, 20, 24, 28, 32, 36, 40];
const AREA_FOOTPRINTS = [1000, 1500, 2000, 2500];

export function generateStaticParams() {
  return PITCH_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pitch = getPitchPageBySlug(slug);
  if (!pitch) return {};

  const deg = pitch.angleDeg.toFixed(2);
  const mult = pitch.multiplier.toFixed(4);
  return {
    title: `${pitch.label} Roof Pitch — ${deg}°, Multiplier & Rafter Chart`,
    description: `A ${pitch.slashLabel} (${pitch.label}) roof pitch equals ${deg}° (${pitch.gradePercent.toFixed(2)}% grade) with a ${mult}× slope multiplier. Interactive 3D preview, rafter cut table & IRC shingle rules.`,
    alternates: { canonical: `${SITE_URL}/roofing/pitch-calculator/${pitch.slug}` },
  };
}

export default async function PitchDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pitch = getPitchPageBySlug(slug);
  if (!pitch) notFound();

  const deg = pitch.angleDeg.toFixed(2);
  const plumb = pitch.plumbCutDeg.toFixed(2);
  const grade = pitch.gradePercent.toFixed(2);
  const mult = pitch.multiplier.toFixed(4);

  const faqs = [
    {
      question: `What is a ${pitch.slashLabel} roof pitch in degrees?`,
      answer: `A ${pitch.slashLabel} (${pitch.label}) roof pitch equals ${deg} degrees (${grade}% slope grade), which corresponds to a plumb cut saw angle of ${plumb}° from vertical.`,
    },
    {
      question: `What is the slope multiplier for a ${pitch.label} roof?`,
      answer: `The pitch multiplier (slope factor) for ${pitch.label} is ${mult}×. Multiply your flat roof footprint area (including eave and gable overhangs) by ${mult} to get true sloped square footage for shingles, metal panels, or sheathing.`,
    },
    {
      question: `Can you put asphalt shingles on a ${pitch.slashLabel} roof?`,
      answer: pitch.ircShingleNote,
    },
    {
      question: `How much area does a ${pitch.label} pitch add to a 1,500 sq ft roof footprint?`,
      answer: `A 1,500 sq ft flat footprint multiplied by ${mult} yields ${Math.round(1500 * pitch.multiplier).toLocaleString()} sq ft (${(1500 * pitch.multiplier / 100).toFixed(2)} roofing squares) of actual sloped surface before waste.`,
    },
  ];

  const currentIdx = PITCH_PAGES.findIndex((p) => p.slug === pitch.slug);
  const neighborPitches = PITCH_PAGES.filter(
    (_, idx) => Math.abs(idx - currentIdx) <= 2 && idx !== currentIdx
  );

  return (
    <CalculatorShell
      title={`${pitch.label} Roof Pitch Calculator (${deg}°)`}
      subtitle={`Pre-set 3D ${pitch.label} (${pitch.slashLabel}) slope calculator: ${deg}° angle, ${grade}% grade, ${mult}× multiplier, rafter lengths, and IRC R905 compatibility.`}
      category="roofing"
      toolPath={`/roofing/pitch-calculator/${pitch.slug}`}
      codeStandard="IRC R905 / R802"
      relatedToolPaths={["/solar-hvac/solar-panel-calculator"]}
      faqs={faqs}
      guideContent={
        <>
          <h2>{pitch.label} Roof Pitch Quick Specs ({pitch.categoryLabel})</h2>
          <p>
            A <strong>{pitch.slashLabel} ({pitch.label}) roof pitch</strong> rises{" "}
            <strong>{pitch.rise} inches vertically</strong> for every 12 inches of horizontal run.
            It equals <strong>{deg}&deg;</strong>, a <strong>{grade}% grade</strong>, a{" "}
            <strong>{mult}&times; slope multiplier</strong>, and a{" "}
            <strong>{plumb}&deg; plumb cut angle</strong>.
          </p>

          <div className="not-prose my-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-[11px] font-bold uppercase text-slate-500">Angle</p>
              <p className="mt-0.5 text-xl font-extrabold text-slate-900 tabular-nums">{deg}&deg;</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-[11px] font-bold uppercase text-slate-500">Percent Grade</p>
              <p className="mt-0.5 text-xl font-extrabold text-slate-900 tabular-nums">{grade}%</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-[11px] font-bold uppercase text-slate-500">Multiplier</p>
              <p className="mt-0.5 text-xl font-extrabold text-blue-700 tabular-nums">{mult}&times;</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-[11px] font-bold uppercase text-slate-500">Plumb Cut</p>
              <p className="mt-0.5 text-xl font-extrabold text-slate-900 tabular-nums">{plumb}&deg;</p>
            </div>
          </div>

          <h3>Common Rafter Length Table for {pitch.label} Gable Roofs</h3>
          <p>
            Measured from center ridge board deduction (<code>3/4&quot;</code> for nominal 2&times;
            ridge board) to exterior wall top plate, with a standard <strong>16&quot; horizontal eave overhang</strong>:
          </p>
          <div className="overflow-x-auto not-prose my-4">
            <table className="w-full border-collapse border border-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-slate-800">
                <tr>
                  <th className="border border-slate-200 px-3 py-2">Building Span</th>
                  <th className="border border-slate-200 px-3 py-2">Effective Run</th>
                  <th className="border border-slate-200 px-3 py-2">Ridge-to-Wall Line</th>
                  <th className="border border-slate-200 px-3 py-2">Total w/ 16&quot; Overhang</th>
                  <th className="border border-slate-200 px-3 py-2">Peak Rise</th>
                </tr>
              </thead>
              <tbody className="text-slate-600 tabular-nums">
                {COMMON_SPANS_FT.map((span) => {
                  const effRunFt = span / 2 - 0.75 / 12;
                  const lineLenFt = effRunFt * pitch.multiplier;
                  const tailLenFt = (16 / 12) * pitch.multiplier;
                  const peakRiseFt = effRunFt * (pitch.rise / 12);
                  return (
                    <tr key={span}>
                      <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900">
                        {span} ft
                      </td>
                      <td className="border border-slate-200 px-3 py-2">
                        {formatFeetInches(effRunFt)}
                      </td>
                      <td className="border border-slate-200 px-3 py-2">
                        {formatFeetInches(lineLenFt)}
                      </td>
                      <td className="border border-slate-200 px-3 py-2 font-medium text-slate-800">
                        {formatFeetInches(lineLenFt + tailLenFt)}
                      </td>
                      <td className="border border-slate-200 px-3 py-2">
                        {formatFeetInches(peakRiseFt)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <h3>Sloped Roof Area Examples ({pitch.label} Multiplier = {mult}&times;)</h3>
          <div className="overflow-x-auto not-prose my-4">
            <table className="w-full border-collapse border border-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-slate-800">
                <tr>
                  <th className="border border-slate-200 px-3 py-2">Flat Footprint*</th>
                  <th className="border border-slate-200 px-3 py-2">Sloped Area</th>
                  <th className="border border-slate-200 px-3 py-2">Roofing Squares</th>
                  <th className="border border-slate-200 px-3 py-2">Shingle Bundles (+10% waste)</th>
                </tr>
              </thead>
              <tbody className="text-slate-600 tabular-nums">
                {AREA_FOOTPRINTS.map((sqft) => {
                  const sloped = sqft * pitch.multiplier;
                  const squares = sloped / 100;
                  const bundles = Math.ceil(squares * 1.1 * 3);
                  return (
                    <tr key={sqft}>
                      <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900">
                        {sqft.toLocaleString()} sq ft
                      </td>
                      <td className="border border-slate-200 px-3 py-2">
                        {Math.round(sloped).toLocaleString()} sq ft
                      </td>
                      <td className="border border-slate-200 px-3 py-2">{squares.toFixed(2)} sq</td>
                      <td className="border border-slate-200 px-3 py-2">{bundles} bundles</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="mt-1.5 text-xs text-slate-500">
              *Include eave and gable overhangs in flat footprint area before multiplying.
            </p>
          </div>

          <h3>Material, Code &amp; Safety Guidance for {pitch.label}</h3>
          <ul>
            <li><strong>Asphalt Shingles (IRC R905.2.2):</strong> {pitch.ircShingleNote}</li>
            <li><strong>Metal Roofing:</strong> {pitch.metalNote}</li>
            <li><strong>Walkability &amp; Safety:</strong> {pitch.walkability}</li>
            <li><strong>Snow &amp; Drainage:</strong> {pitch.snowWaterNote}</li>
            <li><strong>Typical US Applications:</strong> {pitch.typicalUses}</li>
          </ul>

          <h3>Compare Nearby Roof Pitches</h3>
          <div className="not-prose mt-3 flex flex-wrap gap-2">
            <Link
              href="/roofing/pitch-calculator"
              className="rounded-md border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-100"
            >
              All Pitches (1:12–12:12)
            </Link>
            {neighborPitches.map((np) => (
              <Link
                key={np.slug}
                href={`/roofing/pitch-calculator/${np.slug}`}
                className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700"
              >
                {np.label} ({np.angleDeg.toFixed(1)}&deg;)
              </Link>
            ))}
          </div>

          <p className="mt-4">
            Planning cuts or material orders? Try our{" "}
            <Link href="/roofing/rafter-length-calculator" className="text-blue-600 hover:underline">
              3D Rafter Length Calculator
            </Link>
            ,{" "}
            <Link href="/roofing/metal-roofing-calculator" className="text-blue-600 hover:underline">
              Metal Roofing Calculator
            </Link>
            , or read{" "}
            <Link
              href="/guides/how-to-calculate-rafter-length-and-birdsmouth"
              className="text-blue-600 hover:underline"
            >
              How to Calculate Rafter Length &amp; Birdsmouth Cuts
            </Link>
            .
          </p>
        </>
      }
    >
      <RoofCalculator defaultMode="pitch" initialPitchRise={pitch.rise} initialInputMode="pitch" />
    </CalculatorShell>
  );
}
