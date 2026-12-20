"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Zap, Home, Sun, Ruler } from "lucide-react";
import { CATEGORIES } from "@/data/catalog";
import { BrandLogo } from "@/components/common/BrandLogo";

const CATEGORY_ICONS = {
  stairs: Ruler,
  roofing: Home,
  electrical: Zap,
  "solar-hvac": Sun,
};

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="BuildSpec3D Home">
          <BrandLogo variant="light" size="md" />
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id];
            const active = pathname === cat.href || pathname.startsWith(`${cat.href}/`);
            return (
              <Link
                key={cat.id}
                href={cat.href}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{cat.shortName}</span>
              </Link>
            );
          })}
          <Link
            href="/editorial-standards"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              pathname === "/editorial-standards"
                ? "bg-blue-50 text-blue-700"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            Codes &amp; Formulas
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <Link
            href="/stairs/stringer-calculator"
            className="rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
          >
            Launch 3D Stair Tool
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id];
              return (
                <Link
                  key={cat.id}
                  href={cat.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
                >
                  <Icon className="h-4 w-4 text-blue-600" />
                  <span>{cat.name}</span>
                </Link>
              );
            })}
            <Link
              href="/editorial-standards"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Codes &amp; Formulas
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              About BuildSpec3D
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
