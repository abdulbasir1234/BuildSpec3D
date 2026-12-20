"use client";

import { useMemo, useState } from "react";
import { formatCurrency } from "@/lib/units";

interface SolarEnergyCalculatorProps {
  mode: "solar" | "electricity-cost";
}

export function SolarEnergyCalculator({ mode }: SolarEnergyCalculatorProps) {
  // Solar sizing inputs
  const [monthlyKwh, setMonthlyKwh] = useState(950);
  const [peakSunHours, setPeakSunHours] = useState(4.5);
  const [panelWatts, setPanelWatts] = useState(400);
  const [offsetPercent, setOffsetPercent] = useState(100);
  const [utilityRate, setUtilityRate] = useState(0.17);

  // Appliance electricity cost inputs
  const [applianceWatts, setApplianceWatts] = useState(1500);
  const [hoursPerDay, setHoursPerDay] = useState(6);

  const solarResult = useMemo(() => {
    const dailyKwhNeeded = ((monthlyKwh * (offsetPercent / 100)) / 30);
    // 0.80 system derating factor accounts for inverter, heat, wiring losses
    const requiredKwDc = dailyKwhNeeded / (peakSunHours * 0.8);
    const numPanels = Math.ceil((requiredKwDc * 1000) / panelWatts);
    const actualKwDc = (numPanels * panelWatts) / 1000;
    const roofAreaSqFt = numPanels * 19.5; // ~19.5 sq ft per 400W panel
    const annualSavingsUsd = monthlyKwh * (offsetPercent / 100) * 12 * utilityRate;

    return {
      requiredKwDc,
      numPanels,
      actualKwDc,
      roofAreaSqFt,
      annualSavingsUsd,
    };
  }, [monthlyKwh, peakSunHours, panelWatts, offsetPercent, utilityRate]);

  const costResult = useMemo(() => {
    const dailyKwh = (applianceWatts * hoursPerDay) / 1000;
    const monthlyApplianceKwh = dailyKwh * 30;
    const yearlyKwh = dailyKwh * 365;
    return {
      dailyKwh,
      monthlyCost: monthlyApplianceKwh * utilityRate,
      yearlyCost: yearlyKwh * utilityRate,
      monthlyApplianceKwh,
    };
  }, [applianceWatts, hoursPerDay, utilityRate]);

  if (mode === "electricity-cost") {
    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
          <h2 className="border-b border-slate-100 pb-3 text-sm font-bold uppercase tracking-wider text-slate-900">
            Appliance &amp; Utility Rate Inputs
          </h2>

          <div>
            <label className="block text-xs font-bold text-slate-700">
              Appliance Power Draw (Watts)
            </label>
            <input
              type="number"
              min={1}
              value={applianceWatts}
              onChange={(e) => setApplianceWatts(Math.max(1, Number(e.target.value)))}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {[
                { label: "Space Heater (1500W)", w: 1500 },
                { label: "Gaming PC (450W)", w: 450 },
                { label: "EV Charger L2 (7200W)", w: 7200 },
                { label: "Central AC (3500W)", w: 3500 },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setApplianceWatts(p.w)}
                  className="rounded border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-blue-50"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Usage (Hours / Day)
              </label>
              <input
                type="number"
                min={0.25}
                max={24}
                step={0.5}
                value={hoursPerDay}
                onChange={(e) => setHoursPerDay(Math.max(0.1, Math.min(24, Number(e.target.value))))}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700">
                US Electricity Rate ($ / kWh)
              </label>
              <input
                type="number"
                min={0.05}
                max={0.8}
                step={0.01}
                value={utilityRate}
                onChange={(e) => setUtilityRate(Math.max(0.01, Number(e.target.value)))}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-5 shadow-sm">
            <p className="text-xs font-bold uppercase text-blue-800">Monthly Cost (30 Days)</p>
            <p className="mt-2 text-3xl font-extrabold text-blue-950 tabular-nums">
              ${costResult.monthlyCost.toFixed(2)}
            </p>
            <p className="mt-1 text-xs text-blue-700">
              {costResult.monthlyApplianceKwh.toFixed(1)} kWh / month
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase text-slate-500">Annual Cost (365 Days)</p>
            <p className="mt-2 text-3xl font-extrabold text-slate-900 tabular-nums">
              ${costResult.yearlyCost.toFixed(2)}
            </p>
            <p className="mt-1 text-xs text-slate-500">At ${utilityRate.toFixed(2)}/kWh</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm col-span-2">
            <p className="text-xs font-bold uppercase text-slate-500">Daily Energy Consumption</p>
            <p className="mt-1 text-2xl font-extrabold text-emerald-700 tabular-nums">
              {costResult.dailyKwh.toFixed(2)} kWh / day &bull; $
              {(costResult.dailyKwh * utilityRate).toFixed(2)} / day
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
        <h2 className="border-b border-slate-100 pb-3 text-sm font-bold uppercase tracking-wider text-slate-900">
          US Home Solar Array Inputs
        </h2>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700">
              Avg Monthly Bill Usage (kWh)
            </label>
            <input
              type="number"
              min={100}
              max={10000}
              value={monthlyKwh}
              onChange={(e) => setMonthlyKwh(Math.max(100, Number(e.target.value)))}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700">US Region Sun Hours</label>
            <select
              value={peakSunHours}
              onChange={(e) => setPeakSunHours(Number(e.target.value))}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium"
            >
              <option value={3.8}>Pacific NW / Northeast (3.8 hrs)</option>
              <option value={4.5}>Midwest / Mid-Atlantic (4.5 hrs)</option>
              <option value={5.2}>Southeast / Texas (5.2 hrs)</option>
              <option value={6.0}>Southwest / SoCal / AZ (6.0 hrs)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700">Panel Size (W)</label>
            <select
              value={panelWatts}
              onChange={(e) => setPanelWatts(Number(e.target.value))}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium"
            >
              <option value={370}>370W</option>
              <option value={400}>400W</option>
              <option value={430}>430W</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700">Bill Offset (%)</label>
            <input
              type="number"
              min={25}
              max={120}
              value={offsetPercent}
              onChange={(e) => setOffsetPercent(Math.max(10, Number(e.target.value)))}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700">Utility ($/kWh)</label>
            <input
              type="number"
              min={0.05}
              max={0.75}
              step={0.01}
              value={utilityRate}
              onChange={(e) => setUtilityRate(Math.max(0.01, Number(e.target.value)))}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium"
            />
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-5 shadow-sm">
          <p className="text-xs font-bold uppercase text-blue-800">Recommended Array</p>
          <p className="mt-2 text-3xl font-extrabold text-blue-950 tabular-nums">
            {solarResult.actualKwDc.toFixed(1)} kW DC
          </p>
          <p className="mt-1 text-xs text-blue-700">Includes 0.80 inverter/heat derate</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-bold uppercase text-slate-500">Solar Panels Needed</p>
          <p className="mt-2 text-3xl font-extrabold text-slate-900 tabular-nums">
            {solarResult.numPanels} panels
          </p>
          <p className="mt-1 text-xs text-slate-500">
            At {panelWatts}W each (~{Math.round(solarResult.roofAreaSqFt)} sq ft roof)
          </p>
        </div>

        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 shadow-sm col-span-2">
          <p className="text-xs font-bold uppercase text-emerald-800">
            Estimated Annual Bill Savings
          </p>
          <p className="mt-1 text-3xl font-extrabold text-emerald-900 tabular-nums">
            {formatCurrency(solarResult.annualSavingsUsd)} / year
          </p>
          <p className="mt-1 text-xs text-emerald-700">
            Before state incentives or net-metering adjustments
          </p>
        </div>
      </div>
    </div>
  );
}
