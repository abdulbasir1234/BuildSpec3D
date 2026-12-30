import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Box,
  CheckCircle2,
  FileSpreadsheet,
  Home,
  Printer,
  Ruler,
  ShieldCheck,
  Sun,
  Zap,
} from "lucide-react";
import { CATEGORIES, getToolsByCategory, SITE_URL, TOOLS, TradeCategoryId } from "@/data/catalog";
import { ToolDirectory } from "@/components/home/ToolDirectory";
import { HeroShowcase3D } from "@/components/home/HeroShowcase3D";

export const metadata: Metadata = {
  title: {
    absolute: "BuildSpec3D — 3D Construction, Roofing & NEC Calculators",
  },
  description:
    "Free US construction and engineering calculators with live 3D framing models, NEC electrical diagrams, fractional-inch inputs, and printable jobsite cut-sheets.",
  alternates: { canonical: SITE_URL },
};

const HUB_ICONS = {
  stairs: Ruler,
  roofing: Home,
  electrical: Zap,
  "solar-hvac": Sun,
};

const HUB_GRAPHICS: Record<TradeCategoryId, { src: string; alt: string }> = {
  stairs: {
    src: "/graphics/stairs-card.png",
    alt: "3D notched stair stringer architectural blueprint showing IRC riser and tread dimensions",
  },
  roofing: {
    src: "/graphics/roofing-card.png",
    alt: "Gable roof truss framing diagram with 6:12 pitch triangle and rafter layout",
  },
  electrical: {
    src: "/graphics/electrical-card.png",
    alt: "NEC Chapter 9 conduit fill cross-section diagram with THHN wires and voltage drop meter",
  },
  "solar-hvac": {
    src: "/graphics/solar-card.png",
    alt: "Rooftop photovoltaic solar panel array sizing schematic",
  },
};

const HOME_FAQS = [
  {
    question: "Can I type US feet, inches, and fractions directly?",
    answer:
      "Yes. Our length parser accepts mixed jobsite values such as 8' 4 1/2\", 96.5, or 7-3/4\", outputs tape-measure 1/16-inch fractions, and toggles cleanly to metric millimeters.",
  },
  {
    question: "Are the 3D framing and electrical tools free to use?",
    answer:
      "Yes. Every calculator, 3D WebGL preview, PNG snapshot export, and printable jobsite cut-sheet on BuildSpec3D is completely free with no account required.",
  },
  {
    question: "Which US building and electrical standards are referenced?",
    answer:
      "Stair and roof tools reference International Residential Code (IRC R311.7 and R802) geometry and PS 20 actual dressed lumber dimensions. Electrical tools reference NEC Table 310.16 ampacity, NEC Chapter 9 conduit fill, and NEC 210.19 voltage drop targets.",
  },
  {
    question: "Can I save or print a material list for the lumber yard?",
    answer:
      "Yes. Each framing and concrete calculator includes a Jobsite Materials & Cut List with recommended 2×12 board lengths, shingle bundles, or concrete bag counts formatted cleanly for printing or saving to PDF.",
  },
];

export default function HomePage() {
  const orgSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "BuildSpec3D",
        url: SITE_URL,
        logo: `${SITE_URL}/icon-512.png`,
        email: "support@buildspec3d.com",
        publishingPrinciples: `${SITE_URL}/editorial-standards`,
        description:
          "Free US construction, carpentry, roofing, concrete, NEC electrical, and solar sizing calculators with interactive 3D framing models.",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "BuildSpec3D",
        url: SITE_URL,
        inLanguage: "en-US",
        publisher: { "@id": `${SITE_URL}/#organization` },
        description:
          "3D residential framing, roofing, concrete, US NEC electrical, and solar sizing calculators.",
      },
      {
        "@type": "FAQPage",
        mainEntity: HOME_FAQS.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      },
    ],
  };

  return (
    <main className="flex-1 blueprint-bg">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />

      {/* 1. Split Hero with Live Interactive 3D Showcase */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800">
                <Box className="h-3.5 w-3.5 text-blue-600" />
                <span>US Imperial &amp; Metric &bull; Live 3D Previews &bull; IRC / NEC Math</span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.08]">
                Precision <span className="text-blue-600">3D Construction</span> &amp; Trade
                Calculators
              </h1>

              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                Engineered for US builders, framers, electricians, and DIY remodelers. Enter
                tape-measure fractions (like <code>8&apos; 4 1/2&quot;</code>), inspect real{" "}
                <strong>3D framing models</strong> or <strong>NEC conduit diagrams</strong>, verify
                code limits, and print clean cut-sheets on site.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/stairs/stringer-calculator"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-blue-700 transition-colors"
                >
                  <span>Open 3D Stair Tool</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/electrical/voltage-drop-calculator"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50 transition-colors"
                >
                  <Zap className="h-4 w-4 text-amber-500" />
                  <span>NEC Voltage Drop</span>
                </Link>
              </div>

              {/* Compact Spec Highlights */}
              <div className="mt-8 grid grid-cols-2 gap-3 border-t border-slate-100 pt-6 sm:grid-cols-4">
                <div>
                  <p className="text-xl font-extrabold text-slate-900">{TOOLS.length}</p>
                  <p className="text-xs font-medium text-slate-500">Live Spec Tools</p>
                </div>
                <div>
                  <p className="text-xl font-extrabold text-blue-600">3D</p>
                  <p className="text-xs font-medium text-slate-500">Interactive WebGL</p>
                </div>
                <div>
                  <p className="text-xl font-extrabold text-slate-900">1/16&quot;</p>
                  <p className="text-xs font-medium text-slate-500">Fraction Precision</p>
                </div>
                <div>
                  <p className="text-xl font-extrabold text-emerald-700">IRC/NEC</p>
                  <p className="text-xs font-medium text-slate-500">Code Checks Built-In</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroShowcase3D />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Browse by Trade (With Custom Architectural Graphics) */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Dedicated Trade Suites
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Explore 3D &amp; Code-Checked Calculators
            </h2>
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            4 Trade Categories &bull; {TOOLS.length} Active Tools
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat) => {
            const Icon = HUB_ICONS[cat.id];
            const graphic = HUB_GRAPHICS[cat.id];
            const count = getToolsByCategory(cat.id).length;

            return (
              <Link
                key={cat.id}
                href={cat.href}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-blue-400 hover:shadow-lg"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                  <Image
                    src={graphic.src}
                    alt={graphic.alt}
                    width={800}
                    height={440}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute right-2.5 top-2.5 rounded-full bg-slate-900/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-sky-300 ring-1 ring-white/15">
                    {count} Tools
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-800 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        {cat.badgeText}
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-extrabold text-slate-900 group-hover:text-blue-700">
                      {cat.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-blue-600">
                    <span>Open {cat.shortName} Hub</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. How BuildSpec3D Works (3 Visual Workflow Cards) */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-600">
              Built for Real Jobsites
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
              From Tape Measure to Cut List in 30 Seconds
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-blue-600 px-2.5 py-1 text-xs font-extrabold text-white">
                  Step 1
                </span>
                <Ruler className="h-5 w-5 text-blue-600" />
              </div>
              <h3 className="mt-3 text-base font-extrabold text-slate-900">
                Enter US Fractions or Metric
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Type <code>9&apos; 2 1/2&quot;</code>, <code>110.5</code>, or <code>2800mm</code>.
                Results snap cleanly to 1/16&quot; tape-measure fractions so framers never waste time
                converting decimals.
              </p>
              <div className="mt-3 rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-slate-700">
                Input: <span className="font-bold text-blue-700">8&apos; 4 1/2&quot;</span> &rarr;{" "}
                <span className="font-bold">100.50 in</span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-amber-500 px-2.5 py-1 text-xs font-extrabold text-slate-950">
                  Step 2
                </span>
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
              </div>
              <h3 className="mt-3 text-base font-extrabold text-slate-900">
                Verify 3D Geometry &amp; Code
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Orbit the 3D framing or conduit cross-section visually while automated checks verify
                IRC 7-3/4&quot; riser limits, 3-1/2&quot; stringer throat, or NEC 40% fill.
              </p>
              <div className="mt-3 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>IRC R311.7 &bull; Throat 5.42&quot; OK</span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-slate-900 px-2.5 py-1 text-xs font-extrabold text-white">
                  Step 3
                </span>
                <Printer className="h-5 w-5 text-slate-700" />
              </div>
              <h3 className="mt-3 text-base font-extrabold text-slate-900">
                Print Cut Sheet or Share Link
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Export a crisp PNG model screenshot, print a distraction-free material sheet, or
                share an exact dimension URL with your crew or subcontractor.
              </p>
              <div className="mt-3 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-slate-700">
                <FileSpreadsheet className="h-4 w-4 text-amber-600" />
                <span>3× 2×12×16 ft PT Stringers</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Dark Blueprint Spotlight: US NEC Electrical & Solar Suite */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 text-white shadow-xl">
          <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 px-3 py-1 text-xs font-bold text-sky-300 ring-1 ring-sky-400/30">
                <Zap className="h-3.5 w-3.5 text-amber-400" />
                <span>NEC 2023 &amp; Solar Engineering Suite</span>
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Stop Guessing Wire Sizes, Conduit Fill &amp; Voltage Drop
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                Whether sizing a 200A subpanel feeder, pulling THHN through 3/4&quot; EMT, or
                sizing a home backup generator and rooftop solar array, inspect real NEC Table
                310.16 ampacities and live circuit voltage profiles before buying copper.
              </p>
              <div className="grid grid-cols-2 gap-2.5 pt-2 text-xs font-bold">
                <Link
                  href="/electrical/voltage-drop-calculator"
                  className="rounded-lg bg-slate-800 px-3.5 py-2.5 text-sky-300 hover:bg-slate-700 transition-colors"
                >
                  Voltage Drop (NEC 3%) &rarr;
                </Link>
                <Link
                  href="/electrical/conduit-fill-calculator"
                  className="rounded-lg bg-slate-800 px-3.5 py-2.5 text-sky-300 hover:bg-slate-700 transition-colors"
                >
                  Conduit Fill Diagram &rarr;
                </Link>
                <Link
                  href="/electrical/nec-ampacity-chart"
                  className="rounded-lg bg-slate-800 px-3.5 py-2.5 text-amber-300 hover:bg-slate-700 transition-colors"
                >
                  Table 310.16 Chart &rarr;
                </Link>
                <Link
                  href="/solar-hvac/solar-panel-calculator"
                  className="rounded-lg bg-slate-800 px-3.5 py-2.5 text-emerald-300 hover:bg-slate-700 transition-colors"
                >
                  Solar Array Sizer &rarr;
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-slate-700 shadow-lg">
                <Image
                  src="/graphics/electrical-card.png"
                  alt="NEC Chapter 9 Conduit Fill and Voltage Drop visual schematic"
                  width={800}
                  height={440}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Searchable Interactive Tool Directory */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Full Tool Catalog
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            All Calculators &amp; 3D Visualizers
          </h2>
        </div>
        <ToolDirectory />
      </section>

      {/* 6. Quick Reference: Nominal Lumber & US Code Standards */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                <span>Verified US Reference Constants</span>
              </div>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
                Nominal vs. Actual Lumber &amp; Code Thresholds
              </h2>
            </div>
            <Link
              href="/editorial-standards"
              className="shrink-0 rounded-lg border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100"
            >
              Read Full Standards &rarr;
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-slate-200 text-left text-xs sm:text-sm">
                <thead className="bg-slate-50 text-slate-800">
                  <tr>
                    <th className="border border-slate-200 px-3 py-2">Nominal Callout</th>
                    <th className="border border-slate-200 px-3 py-2">Actual Dressed Size</th>
                    <th className="border border-slate-200 px-3 py-2">Primary Structural Use</th>
                  </tr>
                </thead>
                <tbody className="text-slate-600 font-mono">
                  <tr>
                    <td className="border border-slate-200 px-3 py-2 font-bold text-slate-900">2×4</td>
                    <td className="border border-slate-200 px-3 py-2">1.5&quot; × 3.5&quot;</td>
                    <td className="border border-slate-200 px-3 py-2 font-sans">Stud walls &amp; light trusses</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 px-3 py-2 font-bold text-slate-900">2×8</td>
                    <td className="border border-slate-200 px-3 py-2">1.5&quot; × 7.25&quot;</td>
                    <td className="border border-slate-200 px-3 py-2 font-sans">Roof rafters &amp; deck joists</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 px-3 py-2 font-bold text-slate-900">2×10</td>
                    <td className="border border-slate-200 px-3 py-2">1.5&quot; × 9.25&quot;</td>
                    <td className="border border-slate-200 px-3 py-2 font-sans">Long rafters &amp; floor joists</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 px-3 py-2 font-bold text-blue-700">2×12</td>
                    <td className="border border-slate-200 px-3 py-2">1.5&quot; × 11.25&quot;</td>
                    <td className="border border-slate-200 px-3 py-2 font-sans">Notched stair stringer stock</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  IRC Stair Riser Max
                </p>
                <p className="mt-1 text-2xl font-extrabold text-slate-900">7-3/4&quot;</p>
                <p className="mt-1 text-xs text-slate-600">
                  Min 10&quot; tread depth &amp; 3-1/2&quot; stringer throat (IRC R311.7).
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  NEC Voltage Drop Target
                </p>
                <p className="mt-1 text-2xl font-extrabold text-blue-700">&le; 3% / 5%</p>
                <p className="mt-1 text-xs text-slate-600">
                  3% branch circuit or 5% combined feeder + branch (NEC 210.19).
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  NEC Conduit Max Fill
                </p>
                <p className="mt-1 text-2xl font-extrabold text-emerald-700">40% (3+ Wires)</p>
                <p className="mt-1 text-xs text-slate-600">
                  53% for 1 conductor, 31% for 2 conductors (NEC Ch. 9 Table 1).
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  1 Roofing Square
                </p>
                <p className="mt-1 text-2xl font-extrabold text-amber-600">100 sq ft</p>
                <p className="mt-1 text-xs text-slate-600">
                  Equals 3 standard architectural shingle bundles + pitch multiplier.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Frequently Asked Questions */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-extrabold text-slate-900">
            Common Questions About BuildSpec3D
          </h2>
          <dl className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {HOME_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
              >
                <dt className="text-sm font-bold text-slate-900">{faq.question}</dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
