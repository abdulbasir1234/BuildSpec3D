import Link from "next/link";
import { ReactNode } from "react";
import { ArrowRight, ChevronRight, ShieldCheck } from "lucide-react";
import { SITE_URL, TOOLS } from "@/data/catalog";
import type { FaqItem } from "@/components/common/CalculatorShell";

export interface GuideShellProps {
  slug: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  codeStandard: string;
  datePublished?: string;
  dateModified?: string;
  ctaToolPaths: string[];
  faqs: FaqItem[];
  children: ReactNode;
}

export function GuideShell({
  slug,
  title,
  subtitle,
  categoryLabel,
  codeStandard,
  datePublished = "2026-12-26",
  dateModified = "2026-12-26",
  ctaToolPaths,
  faqs,
  children,
}: GuideShellProps) {
  const url = `${SITE_URL}/guides/${slug}`;
  const ctaTools = ctaToolPaths
    .map((href) => TOOLS.find((t) => t.href === href))
    .filter((t): t is (typeof TOOLS)[number] => Boolean(t));

  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: title,
        description: subtitle,
        mainEntityOfPage: url,
        datePublished,
        dateModified,
        inLanguage: "en-US",
        author: {
          "@type": "Organization",
          name: "BuildSpec3D",
          url: SITE_URL,
        },
        publisher: {
          "@type": "Organization",
          name: "BuildSpec3D",
          url: SITE_URL,
          logo: {
            "@type": "ImageObject",
            url: `${SITE_URL}/icon-512.png`,
          },
        },
        about: codeStandard,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
          { "@type": "ListItem", position: 3, name: title, item: url },
        ],
      },
      ...(faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: f.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <main className="flex-1 blueprint-bg">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-2 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500"
          >
            <Link href="/" className="hover:text-blue-600">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/guides" className="hover:text-blue-600">
              Guides
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-slate-800">{categoryLabel}</span>
          </nav>

          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {subtitle}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-800">
              <ShieldCheck className="h-3.5 w-3.5" />
              {codeStandard}
            </span>
            <span>
              Last reviewed <time dateTime={dateModified}>{dateModified}</time>
            </span>
            <Link href="/editorial-standards" className="text-blue-600 hover:underline">
              Editorial Standards
            </Link>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <article className="lg:col-span-2 space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="prose prose-slate max-w-none">{children}</div>

            {faqs.length > 0 && (
              <div className="border-t border-slate-200 pt-6">
                <h2 className="text-xl font-bold text-slate-900">Frequently Asked Questions</h2>
                <dl className="mt-4 space-y-4">
                  {faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="rounded-lg border border-slate-200 bg-slate-50/70 p-4"
                    >
                      <dt className="text-sm font-bold text-slate-900">{faq.question}</dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {faq.answer}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </article>

          <aside className="space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                Interactive Calculators
              </h2>
              <div className="mt-3 space-y-3">
                {ctaTools.map((tool) => (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className="group block rounded-lg border border-blue-200 bg-blue-50/50 p-3.5 hover:border-blue-400 hover:bg-blue-50 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-bold text-blue-950">{tool.shortTitle}</p>
                      <ArrowRight className="h-4 w-4 text-blue-600 transition-transform group-hover:translate-x-0.5" />
                    </div>
                    <p className="mt-1 text-xs text-slate-600">{tool.description}</p>
                  </Link>
                ))}
              </div>
              <Link
                href="/guides"
                className="mt-4 inline-flex items-center text-xs font-bold text-blue-600 hover:text-blue-700"
              >
                Browse all engineering guides &rarr;
              </Link>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-5 text-xs leading-relaxed text-amber-950">
              <p className="font-bold uppercase tracking-wider text-amber-900">
                Verification Notice
              </p>
              <p className="mt-1.5">
                Cost ranges reflect typical US residential planning estimates and vary by region,
                pitch, tear-off, and code jurisdiction. Confirm local AHJ amendments before pulling
                permits or signing contracts.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
