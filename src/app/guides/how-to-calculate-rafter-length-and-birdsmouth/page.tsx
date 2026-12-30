import type { Metadata } from "next";
import Link from "next/link";
import { GuideShell } from "@/components/common/GuideShell";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "How to Calculate Rafter Length & Birdsmouth Cuts (IRC R802)",
  description:
    "Step-by-step guide to common rafter length, ridge board deduction, overhang tail, plumb/seat miter angles, and IRC R802.10 birdsmouth notch depth.",
  alternates: { canonical: `${SITE_URL}/guides/how-to-calculate-rafter-length-and-birdsmouth` },
};

const FAQS = [
  {
    question: "How do you calculate common rafter length?",
    answer:
      "Subtract half the ridge board thickness (3/4\" for a 2× ridge) from half the building span to get effective horizontal run, then multiply by the roof pitch multiplier: sqrt(1 + (rise/12)²). Add the sloped overhang tail separately.",
  },
  {
    question: "What is the maximum depth of a birdsmouth cut?",
    answer:
      "Under US IRC R802.10, a birdsmouth notch should bear across the full width of the top wall plate (3-1/2\" on a 2×4 wall) without cutting deeper than one-third (1/3) of the total rafter depth—e.g., max 2.41\" on a 2×8 or 3.08\" on a 2×10.",
  },
  {
    question: "How do I find the plumb cut angle on a circular or miter saw?",
    answer:
      "Plumb cut angle equals 90° minus the roof pitch angle (or directly match the roof angle on a speed square marked in x:12 common pitch). For a 6:12 roof (26.57°), the plumb cut is 63.43° from horizontal—or 26.57° off vertical.",
  },
];

export default function RafterBirdsmouthGuidePage() {
  return (
    <GuideShell
      slug="how-to-calculate-rafter-length-and-birdsmouth"
      title="How to Calculate Common Rafter Length & Birdsmouth Cuts"
      subtitle="Worked 24-ft gable roof example covering ridge thickness deduction, slope multiplier math, saw bevel angles, and IRC birdsmouth notch rules."
      categoryLabel="Roof Framing Guide"
      codeStandard="IRC R802.4 / R802.10"
      ctaToolPaths={[
        "/roofing/rafter-length-calculator",
        "/roofing/pitch-calculator",
        "/roofing/roof-square-calculator",
        "/stairs/stringer-calculator",
      ]}
      faqs={FAQS}
    >
      <h2>Core Rafter Framing Formulas</h2>
      <p>
        Every common gable rafter rests on a simple right triangle built from half your building
        width and your roof pitch:
      </p>
      <ol>
        <li>
          <strong>Effective Horizontal Run:</strong>{" "}
          <code>(Building Span &divide; 2) &minus; (Ridge Board Thickness &divide; 2)</code>
        </li>
        <li>
          <strong>Slope Multiplier:</strong>{" "}
          <code>&radic;(1 + (Pitch Rise &divide; 12)&sup2;)</code>
        </li>
        <li>
          <strong>Line Length (Ridge to Wall Plate):</strong>{" "}
          <code>Effective Run &times; Slope Multiplier</code>
        </li>
        <li>
          <strong>Overhang Tail (Sloped):</strong>{" "}
          <code>Horizontal Overhang &times; Slope Multiplier</code>
        </li>
        <li>
          <strong>Total Rafter Cut Length:</strong>{" "}
          <code>Line Length + Overhang Tail</code>
        </li>
      </ol>

      <h2>Worked Example: 24-ft Wide Garage, 6:12 Pitch, 16&quot; Overhang</h2>
      <ul>
        <li><strong>Half Span:</strong> <code>24 ft &divide; 2 = 12 ft (144&quot;)</code></li>
        <li><strong>Ridge Board Deduction:</strong> Nominal 2&times; ridge measures <code>1-1/2&quot;</code> thick &rarr; subtract <code>3/4&quot;</code> &rarr; <strong>Effective Run = 143.25&quot; (11&prime;-11 1/4&quot;)</strong></li>
        <li><strong>6:12 Pitch Multiplier:</strong> <code>&radic;(1 + (6/12)&sup2;) = 1.1180&times;</code> (angle = <code>26.57&deg;</code>)</li>
        <li><strong>Ridge-to-Wall Line Length:</strong> <code>143.25&quot; &times; 1.1180 = 160.16&quot;</code> (&approx; <strong>13&prime;-4 3/16&quot;</strong>)</li>
        <li><strong>Overhang Tail (16&quot; flat):</strong> <code>16&quot; &times; 1.1180 = 17.89&quot;</code> (&approx; <strong>1&prime;-5 7/8&quot;</strong>)</li>
        <li><strong>Total Board Needed:</strong> <code>160.16&quot; + 17.89&quot; = 178.05&quot;</code> (&approx; <strong>14&prime;-10 1/16&quot;</strong>) &rarr; order <strong>16-ft rafters</strong>!</li>
      </ul>

      <h2>Birdsmouth Cut Rules (Seat Cut, Plumb Cut &amp; HAP)</h2>
      <p>
        A <strong>birdsmouth notch</strong> combines a vertical <em>plumb cut</em> (against the
        outside wall sheathing/plate) and a horizontal <em>seat cut</em> (bearing flat on the top
        plate). The remaining vertical wood above the top plate is called the{" "}
        <strong>Height Above Plate (HAP)</strong>—keep HAP identical across every rafter so roof
        sheathing lies completely flat.
      </p>
      <div className="overflow-x-auto not-prose my-4">
        <table className="w-full border-collapse border border-slate-200 text-left text-sm">
          <thead className="bg-slate-50 text-slate-800">
            <tr>
              <th className="border border-slate-200 px-3 py-2">Nominal Rafter</th>
              <th className="border border-slate-200 px-3 py-2">Actual Depth (PS 20)</th>
              <th className="border border-slate-200 px-3 py-2">Max 1/3 Notch Depth*</th>
            </tr>
          </thead>
          <tbody className="text-slate-600 tabular-nums">
            <tr>
              <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900">2&times;6</td>
              <td className="border border-slate-200 px-3 py-2">5.50&quot;</td>
              <td className="border border-slate-200 px-3 py-2">1.83&quot; (1-13/16&quot;)</td>
            </tr>
            <tr>
              <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900">2&times;8</td>
              <td className="border border-slate-200 px-3 py-2">7.25&quot;</td>
              <td className="border border-slate-200 px-3 py-2">2.42&quot; (2-7/16&quot;)</td>
            </tr>
            <tr>
              <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900">2&times;10</td>
              <td className="border border-slate-200 px-3 py-2">9.25&quot;</td>
              <td className="border border-slate-200 px-3 py-2">3.08&quot; (3-1/16&quot;)</td>
            </tr>
            <tr>
              <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900">2&times;12</td>
              <td className="border border-slate-200 px-3 py-2">11.25&quot;</td>
              <td className="border border-slate-200 px-3 py-2">3.75&quot; (3-3/4&quot;)</td>
            </tr>
          </tbody>
        </table>
        <p className="mt-1.5 text-xs text-slate-500">
          *Per standard US framing practice &amp; IRC R802.10 guidance—never overcut past the
          inside corner with a circular saw; finish the corner cleanly with a handsaw or jigsaw.
        </p>
      </div>

      <h2>Skip the Hand Math with a 3D Framing Cut Sheet</h2>
      <p>
        Enter your building span, pitch, overhang, and spacing directly into the{" "}
        <Link href="/roofing/rafter-length-calculator" className="text-blue-600 hover:underline">
          3D Rafter Length &amp; Birdsmouth Calculator
        </Link>{" "}
        to generate exact tape-measure cuts, saw bevel angles, hurricane tie counts, and a
        printable layout sheet—or jump straight to a pre-set slope like{" "}
        <Link href="/roofing/pitch-calculator/4-12-roof-pitch" className="text-blue-600 hover:underline">
          4:12
        </Link>
        ,{" "}
        <Link href="/roofing/pitch-calculator/6-12-roof-pitch" className="text-blue-600 hover:underline">
          6:12
        </Link>
        , or{" "}
        <Link href="/roofing/pitch-calculator/8-12-roof-pitch" className="text-blue-600 hover:underline">
          8:12
        </Link>
        .
      </p>
    </GuideShell>
  );
}
