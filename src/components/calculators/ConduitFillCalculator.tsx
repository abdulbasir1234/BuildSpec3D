"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2, CheckCircle2, AlertTriangle } from "lucide-react";
import {
  AWG_SPECS,
  CONDUIT_SIZES,
  ConduitType,
  getNecMaxFillPercent,
} from "@/lib/engines/electrical";

interface WireGroup {
  id: number;
  awg: string;
  count: number;
}

export function ConduitFillCalculator() {
  const [conduitType, setConduitType] = useState<ConduitType>("EMT");
  const [tradeSize, setTradeSize] = useState('3/4"');
  const [groups, setGroups] = useState<WireGroup[]>([
    { id: 1, awg: "10", count: 3 },
    { id: 2, awg: "10", count: 1 },
  ]);

  const analysis = useMemo(() => {
    const conduit =
      CONDUIT_SIZES.find((c) => c.tradeSize === tradeSize) ?? CONDUIT_SIZES[1];
    const conduitArea = conduit.internalAreaSqIn[conduitType];

    let totalWireArea = 0;
    let totalConductors = 0;
    const wireCircles: { awg: string; diam: number; color: string }[] = [];

    const palette = ["#2563eb", "#dc2626", "#16a34a", "#0f172a", "#d97706"];

    groups.forEach((g, idx) => {
      const spec = AWG_SPECS.find((s) => s.awg === g.awg) ?? AWG_SPECS[2];
      totalWireArea += spec.thhnAreaSqIn * g.count;
      totalConductors += g.count;
      for (let i = 0; i < Math.min(g.count, 36); i++) {
        wireCircles.push({
          awg: g.awg,
          diam: spec.thhnOuterDiamIn,
          color: palette[idx % palette.length],
        });
      }
    });

    const maxFillAllowed = getNecMaxFillPercent(totalConductors);
    const fillPercent = conduitArea > 0 ? (totalWireArea / conduitArea) * 100 : 0;
    const passes = fillPercent <= maxFillAllowed;

    const minRecommendedConduit =
      CONDUIT_SIZES.find(
        (c) => (totalWireArea / c.internalAreaSqIn[conduitType]) * 100 <= maxFillAllowed
      )?.tradeSize ?? '4"+';

    return {
      conduitArea,
      totalWireArea,
      totalConductors,
      maxFillAllowed,
      fillPercent,
      passes,
      minRecommendedConduit,
      wireCircles,
    };
  }, [conduitType, tradeSize, groups]);

  // Lay out circles cleanly inside a SVG circle of radius R=82
  const svgR = 82;
  const conduitOuterDiamIn = Math.sqrt((analysis.conduitArea * 4) / Math.PI);
  const scalePxPerIn = (svgR * 2) / conduitOuterDiamIn;

  const packedCircles = useMemo(() => {
    const placed: { x: number; y: number; r: number; color: string; awg: string }[] = [];
    for (const w of analysis.wireCircles) {
      const r = Math.max(5, (w.diam / 2) * scalePxPerIn);
      let pos: { x: number; y: number } | null = null;
      // Spiral search inside conduit inner circle
      for (let dist = 0; dist <= svgR - r - 2; dist += 3) {
        const steps = dist === 0 ? 1 : Math.max(8, Math.floor((2 * Math.PI * dist) / 6));
        for (let s = 0; s < steps; s++) {
          const ang = (s / steps) * Math.PI * 2;
          const cx = dist * Math.cos(ang);
          const cy = dist * Math.sin(ang);
          const overlaps = placed.some(
            (p) => Math.hypot(p.x - cx, p.y - cy) < p.r + r + 1.2
          );
          if (!overlaps) {
            pos = { x: cx, y: cy };
            break;
          }
        }
        if (pos) break;
      }
      if (!pos) pos = { x: 0, y: 0 };
      placed.push({ ...pos, r, color: w.color, awg: w.awg });
    }
    return placed;
  }, [analysis.wireCircles, scalePxPerIn]);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Controls */}
      <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="border-b border-slate-100 pb-3 text-sm font-bold uppercase tracking-wider text-slate-900">
          Conduit &amp; THHN Conductors
        </h2>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700">Conduit Type</label>
            <select
              value={conduitType}
              onChange={(e) => setConduitType(e.target.value as ConduitType)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium"
            >
              <option value="EMT">EMT (Electrical Metallic Tubing)</option>
              <option value="PVC40">PVC Schedule 40</option>
              <option value="PVC80">PVC Schedule 80</option>
              <option value="RMC">RMC (Rigid Metal Conduit)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700">Trade Size</label>
            <select
              value={tradeSize}
              onChange={(e) => setTradeSize(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium"
            >
              {CONDUIT_SIZES.map((c) => (
                <option key={c.tradeSize} value={c.tradeSize}>
                  {c.tradeSize} ({c.internalAreaSqIn[conduitType]} in&sup2;)
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
              Wire Groups (THHN / THWN-2)
            </span>
            <button
              type="button"
              onClick={() =>
                setGroups((prev) => [
                  ...prev,
                  { id: Date.now(), awg: "12", count: 2 },
                ])
              }
              className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700 hover:bg-blue-100"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Wire Size
            </button>
          </div>

          {groups.map((grp) => (
            <div
              key={grp.id}
              className="grid grid-cols-12 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-2.5"
            >
              <div className="col-span-6">
                <select
                  aria-label="Wire gauge"
                  value={grp.awg}
                  onChange={(e) =>
                    setGroups((prev) =>
                      prev.map((item) =>
                        item.id === grp.id ? { ...item, awg: e.target.value } : item
                      )
                    )
                  }
                  className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-medium"
                >
                  {AWG_SPECS.map((s) => (
                    <option key={s.awg} value={s.awg}>
                      {s.awg} AWG ({s.thhnAreaSqIn} in&sup2;)
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-span-4">
                <input
                  type="number"
                  aria-label="Conductor count"
                  min={1}
                  max={50}
                  value={grp.count}
                  onChange={(e) =>
                    setGroups((prev) =>
                      prev.map((item) =>
                        item.id === grp.id
                          ? { ...item, count: Math.max(1, Number(e.target.value)) }
                          : item
                      )
                    )
                  }
                  className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-medium"
                />
              </div>
              <div className="col-span-2 flex justify-end">
                <button
                  type="button"
                  aria-label="Remove wire group"
                  disabled={groups.length <= 1}
                  onClick={() =>
                    setGroups((prev) => prev.filter((item) => item.id !== grp.id))
                  }
                  className="rounded p-1.5 text-slate-400 hover:bg-slate-200 hover:text-red-600 disabled:opacity-30"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Conduit Cross-Section & Status */}
      <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
            Live Conduit Cross-Section
          </h2>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
              analysis.passes
                ? "bg-emerald-50 text-emerald-700"
                : "bg-red-50 text-red-700"
            }`}
          >
            {analysis.passes ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                Within NEC {analysis.maxFillAllowed}% Max
              </>
            ) : (
              <>
                <AlertTriangle className="h-3.5 w-3.5" />
                Overfilled &bull; Use {analysis.minRecommendedConduit}
              </>
            )}
          </span>
        </div>

        <div className="mt-4 flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 py-5">
          <svg width="210" height="210" viewBox="-105 -105 210 210" aria-label="Conduit cross-section fill diagram">
            <circle cx="0" cy="0" r={svgR + 10} fill="#94a3b8" stroke="#475569" strokeWidth="2" />
            <circle cx="0" cy="0" r={svgR} fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
            {packedCircles.map((c, idx) => (
              <g key={idx}>
                <circle cx={c.x} cy={c.y} r={c.r} fill={c.color} fillOpacity="0.9" stroke="#ffffff" strokeWidth="1" />
                <circle cx={c.x} cy={c.y} r={Math.max(2, c.r * 0.45)} fill="#d97706" />
              </g>
            ))}
          </svg>
          <p className="mt-2 text-xs font-semibold text-slate-600">
            {tradeSize} {conduitType} &bull; {analysis.totalConductors} THHN conductors
          </p>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <p className="text-[11px] font-bold uppercase text-slate-500">Current Fill</p>
            <p
              className={`mt-1 text-xl font-extrabold tabular-nums ${
                analysis.passes ? "text-emerald-700" : "text-red-600"
              }`}
            >
              {analysis.fillPercent.toFixed(1)}%
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <p className="text-[11px] font-bold uppercase text-slate-500">NEC Max Fill</p>
            <p className="mt-1 text-xl font-extrabold text-slate-900 tabular-nums">
              {analysis.maxFillAllowed}%
            </p>
          </div>
          <div className="rounded-lg border border-blue-200 bg-blue-50 p-3">
            <p className="text-[11px] font-bold uppercase text-blue-700">Min Conduit</p>
            <p className="mt-1 text-xl font-extrabold text-blue-800 tabular-nums">
              {analysis.minRecommendedConduit}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
