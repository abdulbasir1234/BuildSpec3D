import type { Metadata } from "next";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "BuildSpec3D privacy policy covering browser calculation privacy, analytics, and advertising disclosures.",
  alternates: { canonical: `${SITE_URL}/privacy` },
};

export default function PrivacyPage() {
  return (
    <main className="flex-1 bg-slate-50 py-12">
      <div className="mx-auto max-w-4xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Privacy Policy</h1>
        <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Last Updated: December 2026
        </p>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-700">
          <section>
            <h2 className="text-lg font-bold text-slate-900">1. Client-Side Calculations</h2>
            <p className="mt-1.5">
              All framing, roofing, concrete, electrical, and solar calculations on BuildSpec3D run
              directly inside your web browser. Project dimensions you type into calculators are not
              sold or stored on external servers unless you explicitly copy a shareable URL containing
              query parameters.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">2. Cookies, Analytics &amp; Advertising</h2>
            <p className="mt-1.5">
              We may use privacy-respecting web analytics and third-party advertising partners (such
              as Google AdSense) to keep calculators free. These providers may use cookies or local
              storage identifiers to measure traffic or display relevant ads according to your region&apos;s
              consent preferences.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">3. Affiliate Links Disclosure</h2>
            <p className="mt-1.5">
              Some material shopping lists may link to retail suppliers (such as Amazon or home
              improvement retailers). If you purchase through marked affiliate links, BuildSpec3D may
              earn a small commission at no additional cost to you.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">4. Contact</h2>
            <p className="mt-1.5">
              For privacy inquiries, contact{" "}
              <a href="mailto:support@buildspec3d.com" className="font-semibold text-blue-600 underline">
                support@buildspec3d.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
