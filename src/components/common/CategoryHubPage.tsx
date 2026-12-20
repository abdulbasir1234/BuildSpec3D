import Link from "next/link";
import { ArrowRight, Box, ShieldCheck } from "lucide-react";
import { CATEGORIES, getToolsByCategory, TradeCategoryId } from "@/data/catalog";

interface CategoryHubPageProps {
  categoryId: TradeCategoryId;
  introText: string;
}

export function CategoryHubPage({ categoryId, introText }: CategoryHubPageProps) {
  const category = CATEGORIES.find((c) => c.id === categoryId)!;
  const tools = getToolsByCategory(categoryId);

  return (
    <main className="flex-1 blueprint-bg">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{category.badgeText}</span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {category.name} Calculators
          </h1>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-600">{introText}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-bold text-slate-700">
                    {tool.codeStandard}
                  </span>
                  {tool.has3D && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700">
                      <Box className="h-3 w-3" />
                      3D Model
                    </span>
                  )}
                </div>
                <h2 className="mt-3 text-lg font-extrabold text-slate-900 group-hover:text-blue-700">
                  {tool.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {tool.description}
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-blue-600">
                <span>Open Calculator</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
