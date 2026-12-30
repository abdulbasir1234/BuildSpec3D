import type { Metadata } from "next";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Editorial & Code Standards — IRC, NEC & Lumber Verification",
  description:
    "Documentation of the nominal lumber sizes, IRC stair limits, roofing pitch multipliers, and NEC Chapter 9 / Table 310.16 formulas behind BuildSpec3D.",
  alternates: { canonical: `${SITE_URL}/editorial-standards` },
};

export default function EditorialStandardsPage() {
  return (
    <main className="flex-1 bg-slate-50 py-12">
      <div className="mx-auto max-w-4xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Editorial &amp; Engineering Standards
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Every calculator on BuildSpec3D uses deterministic physics, geometry, and published US
          reference tables verified before release.{" "}
          <span className="text-sm text-slate-500">Last reviewed: December 26, 2026.</span>
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
          <section>
            <h2 className="text-xl font-bold text-slate-900">1. Nominal vs. Dressed Lumber Dimensions</h2>
            <p className="mt-2">
              In US dimensional framing lumber, board callouts differ from actual milled width and
              thickness. Our framing and stringer engines calculate throat depths and overhangs
              using actual American Softwood Lumber Standard (PS 20) dimensions:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li><code>2×4</code> = 1.5&quot; &times; 3.5&quot;</li>
              <li><code>2×6</code> = 1.5&quot; &times; 5.5&quot;</li>
              <li><code>2×8</code> = 1.5&quot; &times; 7.25&quot;</li>
              <li><code>2×10</code> = 1.5&quot; &times; 9.25&quot;</li>
              <li><code>2×12</code> = 1.5&quot; &times; 11.25&quot; (standard stair stringer stock)</li>
              <li><code>5/4×6 decking</code> = 1.0&quot; &times; 5.5&quot;</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">2. Stair Geometry (IRC R311.7)</h2>
            <p className="mt-2">
              Stair validation flags default to International Residential Code guidelines: maximum{" "}
              <strong>7-3/4&quot; (7.75&quot;)</strong> riser height, minimum{" "}
              <strong>10&quot;</strong> tread run, and minimum <strong>3-1/2&quot;</strong>{" "}
              remaining uncut stringer throat. Local jurisdictions (for example, strict 7&quot; max
              riser municipalities) may enforce tighter rules—always check with your local building
              inspector.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">3. Electrical &amp; Conduit Reference (NEC)</h2>
            <p className="mt-2">
              Electrical tools reference <strong>NEC Table 310.16</strong> ampacities (60&deg;C /
              75&deg;C / 90&deg;C), <strong>NEC Chapter 9 Table 4 &amp; Table 5</strong> THHN
              conductor areas and EMT/PVC/RMC raceway areas, and standard <strong>K = 12.9</strong>{" "}
              (copper) / <strong>K = 21.2</strong> (aluminum) resistivity constants for voltage drop.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">4. Roofing, Solar &amp; Cost Estimates</h2>
            <p className="mt-2">
              Roof pitch conversions use exact trigonometry (<code>atan(rise/12)</code> and{" "}
              <code>&radic;(1 + (rise/12)&sup2;)</code>) paired with <strong>IRC R905.2.2</strong>{" "}
              minimum asphalt shingle slopes and <strong>IRC R802</strong> framing conventions.
              Solar sizing references regional <strong>NREL peak sun-hour</strong> bands with an
              0.80 DC-to-AC derating factor. Installed cost ranges (such as metal roofing vs.
              asphalt shingles) are clearly labeled national planning ranges—not live regional
              contractor quotes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">5. Machine-Readable Reference for AI &amp; Verification</h2>
            <p className="mt-2">
              BuildSpec3D publishes plain-text engineering summaries and lookup tables for direct
              verification and citation at{" "}
              <a href="/llms.txt" className="font-mono text-blue-600 underline">
                /llms.txt
              </a>{" "}
              and{" "}
              <a href="/llms-full.txt" className="font-mono text-blue-600 underline">
                /llms-full.txt
              </a>
              .
            </p>
          </section>

          <section className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-950">
            <h2 className="text-sm font-bold uppercase tracking-wider">Engineering Disclaimer</h2>
            <p className="mt-1">
              BuildSpec3D calculators are estimation aids and do not substitute for stamped
              structural engineering calculations or licensed master electrician sign-off where
              required by local Authority Having Jurisdiction (AHJ) permits.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
