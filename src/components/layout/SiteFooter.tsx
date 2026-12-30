import Link from "next/link";
import { CATEGORIES, TOOLS } from "@/data/catalog";
import { BrandLogo } from "@/components/common/BrandLogo";

export function SiteFooter() {
  const featuredTools = TOOLS.slice(0, 6);

  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <Link href="/" aria-label="BuildSpec3D Home" className="inline-block">
              <BrandLogo variant="dark" size="sm" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Precision 3D construction, carpentry, roofing, US NEC electrical, and solar sizing
              calculators built for American contractors, remodelers, and DIY builders.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Trade Hubs</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link href={cat.href} className="hover:text-white transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Popular Tools</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {featuredTools.map((tool) => (
                <li key={tool.href}>
                  <Link href={tool.href} className="hover:text-white transition-colors">
                    {tool.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/electrical/voltage-drop-calculator"
                  className="hover:text-white transition-colors"
                >
                  Voltage Drop Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/electrical/conduit-fill-calculator"
                  className="hover:text-white transition-colors"
                >
                  Conduit Fill Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/electrical/wire-gauge-calculator"
                  className="hover:text-white transition-colors"
                >
                  Wire Gauge Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/electrical/nec-ampacity-chart"
                  className="hover:text-white transition-colors"
                >
                  NEC Ampacity Chart
                </Link>
              </li>
              <li>
                <Link
                  href="/electrical/generator-size-calculator"
                  className="hover:text-white transition-colors"
                >
                  Generator Size Calculator
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Standards &amp; Company
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/guides" className="hover:text-white transition-colors">
                  Engineering Guides
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/editorial-standards" className="hover:text-white transition-colors">
                  Editorial &amp; Code Standards
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Use
                </Link>
              </li>
              <li>
                <a href="/llms.txt" className="hover:text-white transition-colors">
                  AI Reference (llms.txt)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>&copy; 2026 BuildSpec3D. All specifications for estimation only—verify local AHJ codes before construction.</p>
          <p>US Imperial &amp; Metric Ready &bull; IRC / NEC Reference Tools</p>
        </div>
      </div>
    </footer>
  );
}
