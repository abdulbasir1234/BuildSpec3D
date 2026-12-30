import Link from "next/link";
import { ReactNode } from "react";
import { ChevronRight, ShieldCheck } from "lucide-react";
import { CATEGORIES, SITE_URL, TOOLS, TradeCategoryId } from "@/data/catalog";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CalculatorShellProps {
  title: string;
  subtitle: string;
  category: TradeCategoryId;
  toolPath: string;
  codeStandard: string;
  children: ReactNode;
  guideContent: ReactNode;
  faqs: FaqItem[];
  lastReviewed?: string;
  relatedToolPaths?: string[];
}

export function CalculatorShell({
  title,
  subtitle,
  category,
  toolPath,
  codeStandard,
  children,
  guideContent,
  faqs,
  lastReviewed = "2026-12-26",
  relatedToolPaths = [],
}: CalculatorShellProps) {
  const categoryMeta = CATEGORIES.find((c) => c.id === category)!;
  const siblingTools = TOOLS.filter(
    (t) => t.category === category && t.href !== toolPath
  );
  const crossCategoryTools = relatedToolPaths
    .map((href) => TOOLS.find((t) => t.href === href && t.category !== category))
    .filter((t): t is (typeof TOOLS)[number] => Boolean(t));

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: title,
    url: `${SITE_URL}${toolPath}`,
    description: subtitle,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    inLanguage: "en-US",
    isAccessibleForFree: true,
    dateModified: lastReviewed,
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
    citation: `${SITE_URL}/editorial-standards`,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: categoryMeta.name,
        item: `${SITE_URL}${categoryMeta.href}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: `${SITE_URL}${toolPath}`,
      },
    ],
  };

  const faqSchema =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }
      : null;

  return (
    <main className="flex-1 blueprint-bg">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Top Hero Header */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-2 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 no-print"
          >
            <Link href="/" className="hover:text-blue-600">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href={categoryMeta.href} className="hover:text-blue-600">
              {categoryMeta.name}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-slate-800">{title}</span>
          </nav>

          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {title}
              </h1>
              <p className="mt-1 max-w-3xl text-sm text-slate-600 sm:text-base">{subtitle}</p>
              <p className="mt-2 text-xs text-slate-500">
                Formula verified against <span className="font-semibold text-slate-700">{codeStandard}</span>{" "}
                &bull; Last reviewed{" "}
                <time dateTime={lastReviewed}>{lastReviewed}</time>{" "}
                &bull;{" "}
                <Link href="/editorial-standards" className="text-blue-600 hover:underline">
                  Methodology
                </Link>
              </p>
            </div>
            <div className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Reference: {codeStandard}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Calculator Workspace */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</div>

      {/* Educational Reference & Guide Section */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8 no-print">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="prose prose-slate max-w-none">{guideContent}</div>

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
          </div>

          {/* Right Sidebar: Related Trade Calculators */}
          <aside className="space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                More {categoryMeta.name} Tools
              </h2>
              <div className="mt-3 space-y-2.5">
                {siblingTools.map((tool) => (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className="block rounded-lg border border-slate-200 p-3 hover:border-blue-300 hover:bg-blue-50/40 transition-colors"
                  >
                    <p className="text-sm font-bold text-slate-900">{tool.shortTitle}</p>
                    <p className="mt-0.5 text-xs text-slate-600 line-clamp-2">
                      {tool.description}
                    </p>
                  </Link>
                ))}
              </div>
              <Link
                href={categoryMeta.href}
                className="mt-4 inline-flex items-center text-xs font-bold text-blue-600 hover:text-blue-700"
              >
                View all {categoryMeta.name} &rarr;
              </Link>
            </div>

            {crossCategoryTools.length > 0 && (
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                  Related Calculators
                </h2>
                <div className="mt-3 space-y-2.5">
                  {crossCategoryTools.map((tool) => (
                    <Link
                      key={tool.href}
                      href={tool.href}
                      className="block rounded-lg border border-slate-200 p-3 hover:border-blue-300 hover:bg-blue-50/40 transition-colors"
                    >
                      <p className="text-sm font-bold text-slate-900">{tool.shortTitle}</p>
                      <p className="mt-0.5 text-xs text-slate-600 line-clamp-2">
                        {tool.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-5 text-xs leading-relaxed text-amber-950">
              <p className="font-bold uppercase tracking-wider text-amber-900">
                Field Verification Notice
              </p>
              <p className="mt-1.5">
                Outputs follow standard US IRC / NEC reference math for estimation and planning.
                Always confirm local Authority Having Jurisdiction (AHJ) amendments, snow/wind
                loads, and licensed structural stamps before pulling permits or cutting materials.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
