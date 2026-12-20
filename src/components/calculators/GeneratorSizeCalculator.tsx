"use client";

import { useMemo, useState } from "react";

interface AppliancePreset {
  id: string;
  name: string;
  runningWatts: number;
  surgeWatts: number;
  enabled: boolean;
}

const DEFAULT_APPLIANCES: AppliancePreset[] = [
  { id: "fridge", name: "Refrigerator / Freezer", runningWatts: 700, surgeWatts: 1800, enabled: true },
  { id: "furnace", name: "Gas Furnace Blower (1/2 HP)", runningWatts: 800, surgeWatts: 2200, enabled: true },
  { id: "sump", name: "Sump Pump (1/2 HP)", runningWatts: 950, surgeWatts: 2100, enabled: true },
  { id: "well", name: "Submersible Well Pump (3/4 HP)", runningWatts: 1200, surgeWatts: 3000, enabled: false },
  { id: "ac3ton", name: "Central AC (3-Ton w/ Soft Start off)", runningWatts: 3500, surgeWatts: 5200, enabled: false },
  { id: "lights", name: "LED Lights, Wi-Fi & Routers", runningWatts: 400, surgeWatts: 400, enabled: true },
  { id: "microwave", name: "Microwave / Coffee Maker", runningWatts: 1200, surgeWatts: 1200, enabled: false },
  { id: "waterheater", name: "Electric Water Heater", runningWatts: 4500, surgeWatts: 4500, enabled: false },
];

export function GeneratorSizeCalculator() {
  const [items, setItems] = useState<AppliancePreset[]>(DEFAULT_APPLIANCES);
  const [headroomPercent, setHeadroomPercent] = useState(20);

  const summary = useMemo(() => {
    const active = items.filter((i) => i.enabled);
    const totalRunning = active.reduce((acc, i) => acc + i.runningWatts, 0);
    // Peak surge assumes largest motor starts while other running loads are active
    const maxExtraSurge = active.reduce(
      (max, i) => Math.max(max, i.surgeWatts - i.runningWatts),
      0
    );
    const peakStartingWatts = totalRunning + maxExtraSurge;
    const recommendedRunning = Math.ceil(
      (totalRunning * (1 + headroomPercent / 100)) / 500
    ) * 500;
    const recommendedPeak = Math.ceil((peakStartingWatts * 1.1) / 500) * 500;

    return {
      activeCount: active.length,
      totalRunning,
      peakStartingWatts,
      recommendedRunning,
      recommendedPeak,
    };
  }, [items, headroomPercent]);

  const toggleItem = (id: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, enabled: !item.enabled } : item))
    );
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
            Select Essential Home Loads
          </h2>
          <span className="text-xs font-semibold text-slate-500">
            {summary.activeCount} loads selected
          </span>
        </div>

        <div className="mt-4 divide-y divide-slate-100">
          {items.map((item) => (
            <label
              key={item.id}
              className="flex cursor-pointer items-center justify-between gap-3 py-2.5 hover:bg-slate-50 px-2 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={item.enabled}
                  onChange={() => toggleItem(item.id)}
                  className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm font-semibold text-slate-800">{item.name}</span>
              </div>
              <div className="text-right font-mono text-xs text-slate-600">
                <span className="font-bold text-slate-900">{item.runningWatts}W</span> run /{" "}
                <span>{item.surgeWatts}W</span> surge
              </div>
            </label>
          ))}
        </div>
      </div>

      <div className="lg:col-span-5 space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
            Safety Headroom Margin ({headroomPercent}%)
          </label>
          <input
            type="range"
            min={10}
            max={35}
            step={5}
            value={headroomPercent}
            onChange={(e) => setHeadroomPercent(Number(e.target.value))}
            className="mt-2 w-full accent-blue-600"
          />

          <div className="mt-5 grid grid-cols-1 gap-3">
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-800">
                Recommended Generator Size
              </p>
              <p className="mt-1 text-3xl font-extrabold text-blue-950 tabular-nums">
                {(summary.recommendedRunning / 1000).toFixed(1)} kW Running
              </p>
              <p className="mt-0.5 text-xs font-semibold text-blue-700">
                Min {(summary.recommendedPeak / 1000).toFixed(1)} kW starting surge rating
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <p className="text-[11px] font-bold uppercase text-slate-500">Base Running</p>
                <p className="mt-1 text-xl font-extrabold text-slate-900 tabular-nums">
                  {summary.totalRunning.toLocaleString()} W
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <p className="text-[11px] font-bold uppercase text-slate-500">Peak Motor Surge</p>
                <p className="mt-1 text-xl font-extrabold text-amber-600 tabular-nums">
                  {summary.peakStartingWatts.toLocaleString()} W
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
