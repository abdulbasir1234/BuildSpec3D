"use client";

import { useMemo, useState } from "react";

export function WattsAmpsCalculator() {
  const [direction, setDirection] = useState<"watts-to-amps" | "amps-to-watts">("watts-to-amps");
  const [phase, setPhase] = useState<"dc" | "single" | "three">("single");
  const [voltage, setVoltage] = useState(120);
  const [watts, setWatts] = useState(1800);
  const [amps, setAmps] = useState(15);
  const [powerFactor, setPowerFactor] = useState(1.0);

  const result = useMemo(() => {
    const pf = phase === "dc" ? 1 : Math.max(0.5, Math.min(1, powerFactor));
    const factor = phase === "three" ? Math.sqrt(3) : 1;

    if (direction === "watts-to-amps") {
      const calcAmps = voltage > 0 ? watts / (voltage * factor * pf) : 0;
      const calcKva = (watts / 1000) / pf;
      return { amps: calcAmps, watts, kw: watts / 1000, kva: calcKva };
    } else {
      const calcWatts = amps * voltage * factor * pf;
      const calcKva = (amps * voltage * factor) / 1000;
      return { amps, watts: calcWatts, kw: calcWatts / 1000, kva: calcKva };
    }
  }, [direction, phase, voltage, watts, amps, powerFactor]);

  const minBreaker = Math.ceil((result.amps * 1.25) / 5) * 5;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
            Power Conversion Inputs
          </h2>
          <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-bold">
            <button
              type="button"
              onClick={() => setDirection("watts-to-amps")}
              className={`rounded-md px-2.5 py-1 ${
                direction === "watts-to-amps" ? "bg-white text-blue-700 shadow-sm" : "text-slate-600"
              }`}
            >
              Watts &rarr; Amps
            </button>
            <button
              type="button"
              onClick={() => setDirection("amps-to-watts")}
              className={`rounded-md px-2.5 py-1 ${
                direction === "amps-to-watts" ? "bg-white text-blue-700 shadow-sm" : "text-slate-600"
              }`}
            >
              Amps &rarr; Watts
            </button>
          </div>
        </div>

        <div className="mt-4 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700">Circuit Type</label>
              <select
                value={phase}
                onChange={(e) => setPhase(e.target.value as "dc" | "single" | "three")}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium"
              >
                <option value="single">Single-Phase AC (US 120V/240V)</option>
                <option value="three">Three-Phase AC (208V/480V)</option>
                <option value="dc">DC (12V/24V/48V Battery)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">Voltage (V)</label>
              <select
                value={voltage}
                onChange={(e) => setVoltage(Number(e.target.value))}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium"
              >
                <option value={12}>12V DC</option>
                <option value={24}>24V DC</option>
                <option value={48}>48V DC</option>
                <option value={120}>120V AC</option>
                <option value={208}>208V AC</option>
                <option value={240}>240V AC</option>
                <option value={277}>277V AC</option>
                <option value={480}>480V AC</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {direction === "watts-to-amps" ? (
              <div>
                <label className="block text-xs font-bold text-slate-700">Power (Watts)</label>
                <input
                  type="number"
                  min={1}
                  value={watts}
                  onChange={(e) => setWatts(Math.max(1, Number(e.target.value)))}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium"
                />
              </div>
            ) : (
              <div>
                <label className="block text-xs font-bold text-slate-700">Current (Amps)</label>
                <input
                  type="number"
                  min={0.1}
                  step={0.5}
                  value={amps}
                  onChange={(e) => setAmps(Math.max(0.1, Number(e.target.value)))}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700">
                Power Factor (AC)
              </label>
              <input
                type="number"
                min={0.5}
                max={1}
                step={0.05}
                disabled={phase === "dc"}
                value={phase === "dc" ? 1 : powerFactor}
                onChange={(e) => setPowerFactor(Number(e.target.value))}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium disabled:bg-slate-100"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-800">
            Current (Amps)
          </p>
          <p className="mt-2 text-3xl font-extrabold text-blue-900 tabular-nums">
            {result.amps.toFixed(2)} A
          </p>
          <p className="mt-1 text-xs text-blue-700">
            125% continuous breaker: ~{Math.max(15, minBreaker)}A
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Real Power (Watts)
          </p>
          <p className="mt-2 text-3xl font-extrabold text-slate-900 tabular-nums">
            {Math.round(result.watts).toLocaleString()} W
          </p>
          <p className="mt-1 text-xs text-slate-500">{result.kw.toFixed(3)} kW</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Apparent Power (kVA)
          </p>
          <p className="mt-2 text-3xl font-extrabold text-slate-900 tabular-nums">
            {result.kva.toFixed(2)} kVA
          </p>
          <p className="mt-1 text-xs text-slate-500">Transformer / generator load</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            80% Continuous Limit
          </p>
          <p className="mt-2 text-3xl font-extrabold text-emerald-700 tabular-nums">
            {Math.round(voltage * 0.8 * (direction === "amps-to-watts" ? amps : result.amps))} W
          </p>
          <p className="mt-1 text-xs text-slate-500">Safe 3+ hr continuous load</p>
        </div>
      </div>
    </div>
  );
}
