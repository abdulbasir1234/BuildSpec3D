import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Construction & Electrical Guides — Cost, Sizing & Framing Math",
  description:
    "Step-by-step US engineering guides on metal roof vs. shingle costs, sump pump & house backup generator sizing, and common rafter length + birdsmouth cuts.",
  alternates: { canonical: `${SITE_URL}/guides` },
};

const GUIDES = [
  {
    href: "/guides/metal-roof-vs-asphalt-shingles-cost",
    tag: "Roofing Cost Guide",
    title: "Metal Roof vs. Asphalt Shingles Cost (1,500–2,500 sq ft)",
    description:
      "Compare upfront installed prices per square foot, realistic sloped roof area math, 50-year replacement cost, and exposed-fastener vs. standing seam steel.",
  },
  {
    href: "/guides/what-size-generator-for-sump-pump-and-house",
    tag: "Backup Power",
    title: "What Size Generator Do You Need for a Sump Pump & House?",
    description:
      "Running vs. starting surge wattage formulas for 1/3 HP, 1/2 HP, and 3/4 HP sump pumps, plus 4 ready-to-use household outage wattage bundles.",
  },
  {
    href: "/guides/how-to-calculate-rafter-length-and-birdsmouth",
    tag: "Roof Framing",
    title: "How to Calculate Rafter Length & Birdsmouth Cuts (IRC R802)",
    description:
      "Worked step-by-step gable framing example covering ridge thickness deduction, plumb/seat cut miter angles, overhang tails, and the 1/3-depth notch rule.",
  },
];

export default function GuidesHubPage() {
  return (
    <main className="flex-1 blueprint-bg">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Field-Verified Reference Guides</span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Construction &amp; NEC Engineering Guides
          </h1>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-600">
            Worked formulas, US code thresholds, and cost breakdowns paired directly with our free
            interactive 3D calculators.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {GUIDES.map((g) => (
            <Link
              key={g.href}
              href={g.href}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md"
            >
              <div>
                <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-700">
                  {g.tag}
                </span>
                <h2 className="mt-3 text-lg font-extrabold text-slate-900 group-hover:text-blue-700">
                  {g.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{g.description}</p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-blue-600">
                <span>Read Guide</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
