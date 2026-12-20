import type { Metadata } from "next";
import { Mail, MessageSquare } from "lucide-react";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Contact BuildSpec3D — Formula Feedback & Support",
  description:
    "Contact the BuildSpec3D engineering team to suggest a new 3D trade calculator, report a code amendment, or inquire about contractor partnerships.",
  alternates: { canonical: `${SITE_URL}/contact` },
};

export default function ContactPage() {
  return (
    <main className="flex-1 bg-slate-50 py-12">
      <div className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Contact Us</h1>
        <p className="mt-3 text-base text-slate-600">
          Have a request for a new construction calculator, notice a local IRC/NEC code detail we
          should highlight, or want to report a bug? We review every technical note.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <Mail className="h-6 w-6 text-blue-600" />
            <h2 className="mt-3 text-base font-bold text-slate-900">General &amp; Tool Support</h2>
            <p className="mt-1 text-sm text-slate-600">
              Email us directly for bug reports, formula verifications, or feature suggestions:
            </p>
            <a
              href="mailto:support@buildspec3d.com"
              className="mt-3 inline-block font-mono text-sm font-bold text-blue-700 hover:underline"
            >
              support@buildspec3d.com
            </a>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <MessageSquare className="h-6 w-6 text-amber-600" />
            <h2 className="mt-3 text-base font-bold text-slate-900">Tool Requests</h2>
            <p className="mt-1 text-sm text-slate-600">
              Let us know which framing, deck, concrete, HVAC, or electrical spec tool would save
              time on your projects—we prioritize requests from active US builders.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
