"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, AlertTriangle } from "lucide-react";
import { AWG_SPECS, calculateVoltageDrop } from "@/lib/engines/electrical";

interface VoltageDropCalculatorProps {
  focusMode?: "voltage-drop" | "wire-gauge";
}

export function VoltageDropCalculator({
  focusMode = "voltage-drop",
}: VoltageDropCalculatorProps) {
  const [material, setMaterial] = useState<"copper" | "aluminum">("copper");
  const [phase, setPhase] = useState<"dc" | "single" | "three">("single");
  const [voltage, setVoltage] = useState(240);
  const [currentAmps, setCurrentAmps] = useState(40);
  const [oneWayLengthFt, setOneWayLengthFt] = useState(120);
  const [awg, setAwg] = useState(focusMode === "wire-gauge" ? "6" : "8");
  const [maxAllowedDropPercent, setMaxAllowedDropPercent] = useState(3);

  const result = useMemo(
    () =>
      calculateVoltageDrop({
        material,
        phase,
        voltage,
        currentAmps,
        oneWayLengthFt,
        awg,
        maxAllowedDropPercent,
      }),
    [material, phase, voltage, currentAmps, oneWayLengthFt, awg, maxAllowedDropPercent]
  );

  // Sync displayed AWG when in wire-gauge recommendation mode or let user test any gauge
  const dropColor = result.passesTarget ? "#059669" : "#d97706";

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Inputs */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="border-b border-slate-100 pb-3 text-sm font-bold uppercase tracking-wider text-slate-900">
            Circuit Parameters (NEC)
          </h2>

          <div className="mt-4 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700">Conductor</label>
                <select
                  value={material}
                  onChange={(e) => setMaterial(e.target.value as "copper" | "aluminum")}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium"
                >
                  <option value="copper">Copper (K = 12.9)</option>
                  <option value="aluminum">Aluminum (K = 21.2)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700">System Phase</label>
                <select
                  value={phase}
                  onChange={(e) =>
                    setPhase(e.target.value as "dc" | "single" | "three")
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium"
                >
                  <option value="single">Single-Phase AC</option>
                  <option value="three">Three-Phase AC</option>
                  <option value="dc">DC (Solar / Battery)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Source Voltage (V)
                </label>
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

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Load Current (Amps)
                </label>
                <input
                  type="number"
                  min={1}
                  max={500}
                  value={currentAmps}
                  onChange={(e) => setCurrentAmps(Math.max(1, Number(e.target.value)))}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  One-Way Distance (ft)
                </label>
                <input
                  type="number"
                  min={1}
                  max={5000}
                  value={oneWayLengthFt}
                  onChange={(e) => setOneWayLengthFt(Math.max(1, Number(e.target.value)))}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">Wire Size (AWG)</label>
                <select
                  value={awg}
                  onChange={(e) => setAwg(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium"
                >
                  {AWG_SPECS.filter((s) => material === "copper" || s.al75A !== null).map(
                    (spec) => (
                      <option key={spec.awg} value={spec.awg}>
                        {spec.awg} {Number(spec.awg) >= 250 ? "kcmil" : "AWG"}
                      </option>
                    )
                  )}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700">
                Max Allowable Drop Target (NEC 210.19)
              </label>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                {[
                  { val: 3, label: "3% Branch / Feeder" },
                  { val: 5, label: "5% Combined Total" },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => setMaxAllowedDropPercent(opt.val)}
                    className={`rounded-lg border px-3 py-2 text-xs font-bold transition-colors ${
                      maxAllowedDropPercent === opt.val
                        ? "border-blue-600 bg-blue-50 text-blue-700"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Visual Circuit Diagram + Status */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                Live Circuit Voltage Profile
              </h2>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                  result.passesTarget && result.ampacityOk
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-800"
                }`}
              >
                {result.passesTarget && result.ampacityOk ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    NEC Compliant
                  </>
                ) : (
                  <>
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Upsize to {result.recommendedAwg} AWG
                  </>
                )}
              </span>
            </div>

            {/* Clean Blueprint SVG Circuit Diagram */}
            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <svg viewBox="0 0 640 190" className="w-full h-auto" role="img" aria-label="Circuit voltage drop schematic">
                {/* Panel Box */}
                <rect x="20" y="38" width="110" height="104" rx="8" fill="#0f172a" />
                <text x="75" y="78" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="700">
                  PANEL SOURCE
                </text>
                <text x="75" y="106" textAnchor="middle" fill="#ffffff" fontSize="20" fontWeight="800">
                  {voltage}V
                </text>
                <text x="75" y="126" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="700">
                  {currentAmps}A Load
                </text>

                {/* Conductors */}
                <line x1="130" y1="68" x2="510" y2="68" stroke="#2563eb" strokeWidth="6" />
                <line x1="130" y1="112" x2="510" y2="112" stroke="#64748b" strokeWidth="6" />

                {/* Run label pill */}
                <rect x="215" y="42" width="210" height="24" rx="12" fill="#eff6ff" stroke="#bfdbfe" />
                <text x="320" y="58" textAnchor="middle" fill="#1d4ed8" fontSize="11" fontWeight="700">
                  {oneWayLengthFt} ft &bull; {awg} AWG {material.toUpperCase()}
                </text>

                {/* Voltage Drop Loss Pill */}
                <rect x="225" y="126" width="190" height="28" rx="6" fill="#ffffff" stroke={dropColor} strokeWidth="1.5" />
                <text x="320" y="144" textAnchor="middle" fill={dropColor} fontSize="12" fontWeight="800">
                  Drop: {result.voltageDropVolts.toFixed(2)}V ({result.voltageDropPercent.toFixed(2)}%)
                </text>

                {/* Load Box */}
                <rect x="510" y="38" width="110" height="104" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
                <text x="565" y="78" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="700">
                  AT LOAD
                </text>
                <text x="565" y="106" textAnchor="middle" fill={dropColor} fontSize="20" fontWeight="800">
                  {result.voltageAtLoad.toFixed(1)}V
                </text>
                <text x="565" y="126" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="600">
                  Max {maxAllowedDropPercent}% target
                </text>
              </svg>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-[11px] font-bold uppercase text-slate-500">Voltage Drop</p>
              <p className="mt-1 text-xl font-extrabold text-slate-900 tabular-nums">
                {result.voltageDropVolts.toFixed(2)} V
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-[11px] font-bold uppercase text-slate-500">Drop Percent</p>
              <p
                className={`mt-1 text-xl font-extrabold tabular-nums ${
                  result.passesTarget ? "text-emerald-700" : "text-amber-600"
                }`}
              >
                {result.voltageDropPercent.toFixed(2)}%
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-[11px] font-bold uppercase text-slate-500">75°C Ampacity</p>
              <p
                className={`mt-1 text-xl font-extrabold tabular-nums ${
                  result.ampacityOk ? "text-slate-900" : "text-red-600"
                }`}
              >
                {result.ampacity75C} A
              </p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-blue-50 p-3">
              <p className="text-[11px] font-bold uppercase text-blue-700">
                Min Compliant Wire
              </p>
              <p className="mt-1 text-xl font-extrabold text-blue-800 tabular-nums">
                {result.recommendedAwg} {Number(result.recommendedAwg) >= 250 ? "kcmil" : "AWG"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
