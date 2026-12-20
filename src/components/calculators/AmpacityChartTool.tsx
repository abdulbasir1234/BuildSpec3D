"use client";

import { useState } from "react";
import { AWG_SPECS } from "@/lib/engines/electrical";

export function AmpacityChartTool() {
  const [material, setMaterial] = useState<"all" | "copper" | "aluminum">("all");
  const [minBreakerA, setMinBreakerA] = useState<number>(0);
  const [ambientFactor, setAmbientFactor] = useState<number>(1.0);

  const filtered = AWG_SPECS.filter((s) => {
    const cuScaled = Math.floor(s.cu75A * ambientFactor);
    const alScaled = s.al75A ? Math.floor(s.al75A * ambientFactor) : 0;
    if (material === "aluminum" && s.al75A === null) return false;
    if (minBreakerA > 0) {
      if (material === "copper") return cuScaled >= minBreakerA;
      if (material === "aluminum") return alScaled >= minBreakerA;
      return cuScaled >= minBreakerA || alScaled >= minBreakerA;
    }
    return true;
  });

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-3">
        <div>
          <label className="block text-xs font-bold text-slate-700">Conductor Material</label>
          <select
            value={material}
            onChange={(e) => setMaterial(e.target.value as "all" | "copper" | "aluminum")}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium"
          >
            <option value="all">Both Copper &amp; Aluminum</option>
            <option value="copper">Copper Only</option>
            <option value="aluminum">Aluminum Only</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700">
            Filter Minimum Required Amps
          </label>
          <select
            value={minBreakerA}
            onChange={(e) => setMinBreakerA(Number(e.target.value))}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium"
          >
            <option value={0}>Show All Gauges</option>
            {[15, 20, 30, 40, 50, 60, 100, 125, 150, 200].map((a) => (
              <option key={a} value={a}>
                &ge; {a} Amps (75°C Column)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700">
            Ambient / Conduit Derating
          </label>
          <select
            value={ambientFactor}
            onChange={(e) => setAmbientFactor(Number(e.target.value))}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium"
          >
            <option value={1.0}>1.00× (Standard 86°F / &le;3 Conductors)</option>
            <option value={0.8}>0.80× (4–6 Current-Carrying Wires)</option>
            <option value={0.7}>0.70× (7–9 Current-Carrying Wires)</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-700">
            <tr>
              <th className="px-4 py-3">Size (AWG / kcmil)</th>
              {material !== "aluminum" && (
                <>
                  <th className="px-4 py-3 text-blue-700">Cu 60°C (NM-B)</th>
                  <th className="px-4 py-3 text-blue-700">Cu 75°C (THHN)</th>
                  <th className="px-4 py-3 text-blue-700">Cu 90°C</th>
                </>
              )}
              {material !== "copper" && (
                <>
                  <th className="px-4 py-3 text-slate-700">Al 60°C</th>
                  <th className="px-4 py-3 text-slate-700">Al 75°C</th>
                  <th className="px-4 py-3 text-slate-700">Al 90°C</th>
                </>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 tabular-nums">
            {filtered.map((row) => (
              <tr key={row.awg} className="hover:bg-slate-50">
                <td className="px-4 py-2.5 font-mono font-bold text-slate-900">
                  {row.awg} {Number(row.awg) >= 250 ? "kcmil" : "AWG"}
                </td>
                {material !== "aluminum" && (
                  <>
                    <td className="px-4 py-2.5">{Math.floor(row.cu60A * ambientFactor)} A</td>
                    <td className="px-4 py-2.5 font-bold text-blue-700">
                      {Math.floor(row.cu75A * ambientFactor)} A
                    </td>
                    <td className="px-4 py-2.5 text-slate-500">
                      {Math.floor(row.cu90A * ambientFactor)} A
                    </td>
                  </>
                )}
                {material !== "copper" && (
                  <>
                    <td className="px-4 py-2.5">
                      {row.al60A ? `${Math.floor(row.al60A * ambientFactor)} A` : "—"}
                    </td>
                    <td className="px-4 py-2.5 font-bold text-slate-800">
                      {row.al75A ? `${Math.floor(row.al75A * ambientFactor)} A` : "—"}
                    </td>
                    <td className="px-4 py-2.5 text-slate-500">
                      {row.al90A ? `${Math.floor(row.al90A * ambientFactor)} A` : "—"}
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
