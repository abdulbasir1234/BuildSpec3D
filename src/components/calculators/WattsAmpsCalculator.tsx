"use client";

import { useMemo, useState } from "react";

const STANDARD_BREAKERS = [15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100, 125, 150, 175, 200];

const PRESETS = [
  { label: "12V · 150W", phase: "dc" as const, voltage: 12, watts: 150 },
  { label: "12V · 2,000W", phase: "dc" as const, voltage: 12, watts: 2000 },
  { label: "120V · 1,500W", phase: "single" as const, voltage: 120, watts: 1500 },
  { label: "120V · 2,000W", phase: "single" as const, voltage: 120, watts: 2000 },
  { label: "240V · 10,000W", phase: "single" as const, voltage: 240, watts: 10000 },
];

interface WattsAmpsCalculatorProps {
  initialPhase?: "dc" | "single" | "three";
  initialVoltage?: number;
  initialWatts?: number;
}

export function WattsAmpsCalculator({
  initialPhase = "single",
  initialVoltage = 120,
  initialWatts = 1500,
}: WattsAmpsCalculatorProps = {}) {
  const [direction, setDirection] = useState<"watts-to-amps" | "amps-to-watts">("watts-to-amps");
  const [phase, setPhase] = useState<"dc" | "single" | "three">(initialPhase);
  const [voltage, setVoltage] = useState(initialVoltage);
  const [watts, setWatts] = useState(initialWatts);
  const [amps, setAmps] = useState(initialVoltage > 0 ? Number((initialWatts / initialVoltage).toFixed(2)) : 12.5);
  const [powerFactor, setPowerFactor] = useState(1.0);

  const pf = phase === "dc" ? 1 : Math.max(0.5, Math.min(1, powerFactor));
  const factor = phase === "three" ? Math.sqrt(3) : 1;

  const result = useMemo(() => {
    if (direction === "watts-to-amps") {
      const calcAmps = voltage > 0 ? watts / (voltage * factor * pf) : 0;
      const calcKva = (watts / 1000) / pf;
      return { amps: calcAmps, watts, kw: watts / 1000, kva: calcKva };
    } else {
      const calcWatts = amps * voltage * factor * pf;
      const calcKva = (amps * voltage * factor) / 1000;
      return { amps, watts: calcWatts, kw: calcWatts / 1000, kva: calcKva };
    }
  }, [direction, voltage, watts, amps, factor, pf]);

  const minBreakerRaw = result.amps * 1.25;
  const recommendedBreaker =
    STANDARD_BREAKERS.find((size) => size >= minBreakerRaw) ??
    Math.ceil(minBreakerRaw / 50) * 50;
  const maxContinuousWatts = Math.round(recommendedBreaker * 0.8 * voltage * factor * pf);

  const handlePhaseChange = (nextPhase: "dc" | "single" | "three") => {
    setPhase(nextPhase);
    if (nextPhase === "dc" && voltage > 48) {
      setVoltage(12);
    } else if (nextPhase === "single" && voltage < 120) {
      setVoltage(120);
    } else if (nextPhase === "three" && voltage < 208) {
      setVoltage(208);
    }
  };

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
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mr-1">
              Quick Presets:
            </span>
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setDirection("watts-to-amps");
                  setPhase(preset.phase);
                  setVoltage(preset.voltage);
                  setWatts(preset.watts);
                  if (preset.phase === "dc") setPowerFactor(1);
                }}
                className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 transition-colors"
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700">Circuit Type</label>
              <select
                value={phase}
                onChange={(e) => handlePhaseChange(e.target.value as "dc" | "single" | "three")}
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
            125% continuous breaker: {recommendedBreaker}A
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
            80% Continuous ({recommendedBreaker}A)
          </p>
          <p className="mt-2 text-3xl font-extrabold text-emerald-700 tabular-nums">
            {maxContinuousWatts.toLocaleString()} W
          </p>
          <p className="mt-1 text-xs text-slate-500">Max 3+ hr load on {recommendedBreaker}A breaker</p>
        </div>
      </div>
    </div>
  );
}
