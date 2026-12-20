"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, ArrowRight, Box, ShieldCheck } from "lucide-react";
import { CATEGORIES, TOOLS, TradeCategoryId } from "@/data/catalog";

export function ToolDirectory() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<"all" | TradeCategoryId>("all");

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      if (activeCategory !== "all" && tool.category !== activeCategory) return false;
      if (!q) return true;
      return (
        tool.title.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.codeStandard.toLowerCase().includes(q)
      );
    });
  }, [query, activeCategory]);

  return (
    <div className="space-y-6">
      {/* Search + Category Pills */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search calculators (e.g. stair stringer, roof pitch, voltage drop, conduit fill)..."
            className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm font-medium text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
              activeCategory === "all"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            All ({TOOLS.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                activeCategory === cat.id
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>
      </div>

      {/* Tool Cards */}
      {filteredTools.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-600">
          No calculators match &ldquo;{query}&rdquo;. Try searching &ldquo;stair&rdquo;,
          &ldquo;rafter&rdquo;, &ldquo;shingle&rdquo;, &ldquo;voltage&rdquo;, or
          &ldquo;solar&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-700">
                    <ShieldCheck className="h-3 w-3 text-emerald-600" />
                    {tool.codeStandard}
                  </span>
                  {tool.has3D && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700">
                      <Box className="h-3 w-3" />
                      3D Preview
                    </span>
                  )}
                </div>
                <h3 className="mt-3 text-base font-extrabold text-slate-900 group-hover:text-blue-700">
                  {tool.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {tool.description}
                </p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-blue-600">
                <span>Open Tool</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
