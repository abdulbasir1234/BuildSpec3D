import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "About BuildSpec3D — Mission & Engineering Background",
  description:
    "Learn how BuildSpec3D builds free interactive 3D construction, carpentry, roofing, and US NEC electrical calculators for contractors and DIYers.",
  alternates: { canonical: `${SITE_URL}/about` },
};

export default function AboutPage() {
  return (
    <main className="flex-1 bg-slate-50 py-12">
      <div className="mx-auto max-w-4xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          About BuildSpec3D
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          <strong>BuildSpec3D</strong> was created to replace outdated, text-only construction
          calculators with fast, interactive <strong>3D WebGL engineering visualizers</strong> and
          printable jobsite cut-sheets tailored to US building practices.
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
          <section>
            <h2 className="text-xl font-bold text-slate-900">Why Interactive 3D Matters</h2>
            <p className="mt-2">
              On a residential jobsite, numbers alone rarely prevent costly miscuts. Seeing a notched
              2&times;12 stair stringer in 3D, checking remaining throat depth, visualizing roof
              rafter plumb/seat angles, or viewing THHN conductors packed inside EMT conduit helps
              builders catch layout issues before ordering lumber or pulling wire.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">Built for US Jobsite Workflows</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>
                <strong>Fractional-Inch Native:</strong> Type dimensions naturally like{" "}
                <code>8&apos; 4 1/2&quot;</code> or switch to metric millimeters in one click.
              </li>
              <li>
                <strong>US Building &amp; Electrical References:</strong> Incorporates International
                Residential Code (IRC) stair geometry limits and National Electrical Code (NEC)
                Table 310.16 &amp; Chapter 9 conduit fill standards.
              </li>
              <li>
                <strong>Zero-Clutter Cut Sheets:</strong> Print clean specifications or save a 3D
                PNG snapshot directly from your phone or desktop.
              </li>
            </ul>
          </section>

          <section className="rounded-lg border border-slate-200 bg-slate-50 p-5">
            <h2 className="text-lg font-bold text-slate-900">Explore Our Standards or Reach Out</h2>
            <p className="mt-1">
              Review our{" "}
              <Link href="/editorial-standards" className="font-semibold text-blue-600 underline">
                Editorial &amp; Code Methodology
              </Link>{" "}
              or send formula feedback on our{" "}
              <Link href="/contact" className="font-semibold text-blue-600 underline">
                Contact Page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
