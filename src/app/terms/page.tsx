import type { Metadata } from "next";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use and construction estimation disclaimer for BuildSpec3D.",
  alternates: { canonical: `${SITE_URL}/terms` },
};

export default function TermsPage() {
  return (
    <main className="flex-1 bg-slate-50 py-12">
      <div className="mx-auto max-w-4xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Terms of Use</h1>
        <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Last Updated: December 2026
        </p>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-700">
          <section>
            <h2 className="text-lg font-bold text-slate-900">1. Estimation Purpose Only</h2>
            <p className="mt-1.5">
              BuildSpec3D provides interactive geometry visualizers and material estimation tools for
              educational and preliminary planning purposes only. Outputs are provided &ldquo;as
              is&rdquo; without warranty of structural engineering adequacy or municipal permit
              approval.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">2. Local Building Code Verification</h2>
            <p className="mt-1.5">
              Building codes (IRC, IBC, NEC) vary by state, county, and city, and depend on wind
              zones, ground snow loads, soil bearing capacity, and ambient conditions. You are
              solely responsible for verifying measurements and local code requirements with your
              Authority Having Jurisdiction (AHJ) or licensed trade professionals prior to cutting
              materials or performing electrical work.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">3. Intellectual Property</h2>
            <p className="mt-1.5">
              You are welcome to print cut-sheets and export 3D PNG screenshots for personal or client
              project bids. Automated scraping or republishing of BuildSpec3D calculator interfaces
              is prohibited without permission.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
