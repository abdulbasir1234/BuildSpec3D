"use client";

import { useCallback, useMemo, useState } from "react";
import * as THREE from "three";
import { Printer } from "lucide-react";
import { ThreeViewport } from "@/components/common/ThreeViewport";
import { calculateRoof, RoofInputs, RoofMode } from "@/lib/engines/roofing";

interface RoofCalculatorProps {
  defaultMode: RoofMode;
  initialPitchRise?: number;
  initialInputMode?: "pitch" | "rise-run";
}

export function RoofCalculator({
  defaultMode,
  initialPitchRise,
  initialInputMode,
}: RoofCalculatorProps) {
  const startPitch = initialPitchRise ?? 6;
  const [roofStyle, setRoofStyle] = useState<"gable" | "shed">("gable");
  const [inputMode, setInputMode] = useState<"pitch" | "rise-run">(
    initialInputMode ?? (defaultMode === "pitch" ? "rise-run" : "pitch")
  );
  const [pitchRisePer12, setPitchRisePer12] = useState(startPitch);
  const [riseFt, setRiseFt] = useState(startPitch);
  const [runFt, setRunFt] = useState(12);
  const [buildingSpanFt, setBuildingSpanFt] = useState(24);
  const [buildingLengthFt, setBuildingLengthFt] = useState(32);
  const [overhangIn, setOverhangIn] = useState(16);
  const [rafterSpacingIn, setRafterSpacingIn] = useState(16);
  const [wastePercent, setWastePercent] = useState(10);
  const [metalPanelWidthIn, setMetalPanelWidthIn] = useState(36);

  const inputs: RoofInputs = useMemo(
    () => ({
      mode: defaultMode,
      roofStyle,
      inputMode,
      pitchRisePer12,
      riseFt,
      runFt,
      buildingSpanFt,
      buildingLengthFt,
      overhangIn,
      ridgeThicknessIn: 1.5,
      rafterSpacingIn,
      wastePercent,
      metalPanelWidthIn,
    }),
    [
      defaultMode,
      roofStyle,
      inputMode,
      pitchRisePer12,
      riseFt,
      runFt,
      buildingSpanFt,
      buildingLengthFt,
      overhangIn,
      rafterSpacingIn,
      wastePercent,
      metalPanelWidthIn,
    ]
  );

  const calc = useMemo(() => calculateRoof(inputs), [inputs]);

  // Build Three.js 3D Roof Model (1 scene unit = 4 feet for crisp architectural framing scale)
  const buildScene = useCallback(
    (rootGroup: THREE.Group) => {
      const SCALE = 0.25; // 4 ft = 1 scene unit
      const span = inputs.buildingSpanFt * SCALE;
      const len = inputs.buildingLengthFt * SCALE;
      const wallH = 2.0; // 8 ft reference top plate
      const peakH = calc.peakHeightFt * SCALE;
      const angle = (calc.angleDeg * Math.PI) / 180;
      const overhang = (inputs.overhangIn / 12) * SCALE;

      const wallMat = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        roughness: 0.9,
      });
      const woodMat = new THREE.MeshStandardMaterial({
        color: 0xd4a373,
        roughness: 0.72,
      });
      const roofMat = new THREE.MeshStandardMaterial({
        color: inputs.mode === "metal" ? 0x334155 : 0x475569,
        roughness: inputs.mode === "metal" ? 0.35 : 0.85,
        metalness: inputs.mode === "metal" ? 0.55 : 0.05,
      });
      const ridgeMat = new THREE.MeshStandardMaterial({
        color: 0xb45309,
        roughness: 0.65,
      });

      // Base building mass / top-plate reference box
      const boxGeom = new THREE.BoxGeometry(span, wallH, len);
      const boxMesh = new THREE.Mesh(boxGeom, wallMat);
      boxMesh.position.set(0, wallH / 2, 0);
      boxMesh.receiveShadow = true;
      rootGroup.add(boxMesh);

      const rafterTotal = calc.totalRafterLengthFt * SCALE;
      const rafterDepth = 0.16;
      const rafterThick = 0.06;

      if (inputs.roofStyle === "gable") {
        // Ridge board
        const ridgeGeom = new THREE.BoxGeometry(0.06, 0.22, len + overhang * 2);
        const ridgeMesh = new THREE.Mesh(ridgeGeom, ridgeMat);
        ridgeMesh.position.set(0, wallH + peakH - 0.08, 0);
        rootGroup.add(ridgeMesh);

        // Rafters both sides
        const spacingU = (inputs.rafterSpacingIn / 12) * SCALE;
        const countZ = Math.max(3, Math.floor(len / spacingU) + 1);
        const rafterGeom = new THREE.BoxGeometry(rafterTotal, rafterDepth, rafterThick);

        for (let i = 0; i < countZ; i++) {
          const z = -len / 2 + (i / (countZ - 1)) * len;

          // Left rafter
          const leftRafter = new THREE.Mesh(rafterGeom, woodMat);
          const midX = (span / 2 + overhang) / 2 - overhang / 2;
          const midY = wallH + peakH / 2 - (overhang * Math.tan(angle)) / 2;

          leftRafter.rotation.z = angle;
          leftRafter.position.set(-midX, midY, z);
          leftRafter.castShadow = true;
          rootGroup.add(leftRafter);

          // Right rafter
          const rightRafter = new THREE.Mesh(rafterGeom, woodMat);
          rightRafter.rotation.z = -angle;
          rightRafter.position.set(midX, midY, z);
          rightRafter.castShadow = true;
          rootGroup.add(rightRafter);
        }

        // Translucent roof deck sheathing / metal panels on right slope (leaving left framing visible!)
        if (inputs.mode === "shingle" || inputs.mode === "square" || inputs.mode === "metal") {
          const deckGeom = new THREE.BoxGeometry(rafterTotal, 0.06, len + overhang * 2);
          const midX = (span / 2 + overhang) / 2 - overhang / 2;
          const midY = wallH + peakH / 2 - (overhang * Math.tan(angle)) / 2 + 0.11;

          const rightDeck = new THREE.Mesh(deckGeom, roofMat);
          rightDeck.rotation.z = -angle;
          rightDeck.position.set(midX, midY, 0);
          rightDeck.castShadow = true;
          rootGroup.add(rightDeck);

          const leftDeck = new THREE.Mesh(deckGeom, roofMat);
          leftDeck.rotation.z = angle;
          leftDeck.position.set(-midX, midY, 0);
          leftDeck.castShadow = true;
          rootGroup.add(leftDeck);

          // Standing seam ribs for metal roof mode
          if (inputs.mode === "metal") {
            const ribGeom = new THREE.BoxGeometry(rafterTotal, 0.05, 0.03);
            const step = Math.max(0.25, (inputs.metalPanelWidthIn / 12) * SCALE);
            const numRibs = Math.floor((len + overhang * 2) / step);
            for (let r = 0; r <= numRibs; r++) {
              const rz = -(len + overhang * 2) / 2 + r * step;
              const rRib = new THREE.Mesh(ribGeom, ridgeMat);
              rRib.rotation.z = -angle;
              rRib.position.set(midX, midY + 0.04, rz);
              rootGroup.add(rRib);
            }
          }
        }
      } else {
        // Shed / mono-pitch roof
        const spacingU = (inputs.rafterSpacingIn / 12) * SCALE;
        const countZ = Math.max(3, Math.floor(len / spacingU) + 1);
        const rafterGeom = new THREE.BoxGeometry(rafterTotal, rafterDepth, rafterThick);

        for (let i = 0; i < countZ; i++) {
          const z = -len / 2 + (i / (countZ - 1)) * len;
          const rafter = new THREE.Mesh(rafterGeom, woodMat);
          rafter.rotation.z = -angle;
          rafter.position.set(0, wallH + peakH / 2, z);
          rootGroup.add(rafter);
        }

        if (inputs.mode === "shingle" || inputs.mode === "square" || inputs.mode === "metal") {
          const deckGeom = new THREE.BoxGeometry(rafterTotal, 0.06, len + overhang * 2);
          const deck = new THREE.Mesh(deckGeom, roofMat);
          deck.rotation.z = -angle;
          deck.position.set(0, wallH + peakH / 2 + 0.11, 0);
          rootGroup.add(deck);
        }
      }

      const maxDim = Math.max(span, len, wallH + peakH);
      return {
        cameraPosition: [maxDim * 0.95, wallH + peakH + 2.5, maxDim * 1.05] as [
          number,
          number,
          number,
        ],
        target: [0, wallH + peakH * 0.35, 0] as [number, number, number],
        legend: [
          { color: "#d4a373", label: `${calc.rafterCount} Rafters @ ${inputs.rafterSpacingIn}" O.C.` },
          { color: "#b45309", label: `Ridge & ${calc.pitchRatio.toFixed(1)}:12 Slope` },
          { color: "#e2e8f0", label: `${inputs.buildingSpanFt}' × ${inputs.buildingLengthFt}' Footprint` },
        ],
      };
    },
    [calc, inputs]
  );

  const depsKey = JSON.stringify({ calc, inputs });

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Inputs */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm print-full-width">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              Roof Geometry &amp; Framing
            </h2>
            <select
              aria-label="Roof style"
              value={roofStyle}
              onChange={(e) => setRoofStyle(e.target.value as "gable" | "shed")}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-800"
            >
              <option value="gable">Gable Roof (2 Slopes)</option>
              <option value="shed">Shed Roof (1 Slope)</option>
            </select>
          </div>

          <div className="mt-4 space-y-4">
            {/* Pitch or Rise/Run Toggle */}
            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700">Slope Specification</label>
                <div className="flex rounded-md border border-slate-200 bg-slate-50 p-0.5 text-[11px] font-semibold">
                  <button
                    type="button"
                    onClick={() => setInputMode("pitch")}
                    className={`rounded px-2 py-0.5 ${
                      inputMode === "pitch" ? "bg-white text-blue-700 shadow-sm" : "text-slate-600"
                    }`}
                  >
                    x:12 Pitch
                  </button>
                  <button
                    type="button"
                    onClick={() => setInputMode("rise-run")}
                    className={`rounded px-2 py-0.5 ${
                      inputMode === "rise-run"
                        ? "bg-white text-blue-700 shadow-sm"
                        : "text-slate-600"
                    }`}
                  >
                    Rise &amp; Run
                  </button>
                </div>
              </div>

              {inputMode === "pitch" ? (
                <div className="mt-2">
                  <div className="flex justify-between text-xs font-semibold text-slate-600">
                    <span>Roof Pitch: {pitchRisePer12}/12</span>
                    <span className="font-mono text-blue-700">{calc.angleDeg.toFixed(1)}°</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={18}
                    step={0.5}
                    value={pitchRisePer12}
                    onChange={(e) => setPitchRisePer12(Number(e.target.value))}
                    className="mt-1.5 w-full accent-blue-600"
                  />
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {[3, 4, 6, 8, 10, 12].map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPitchRisePer12(p)}
                        className={`rounded border px-2 py-0.5 text-xs font-semibold ${
                          pitchRisePer12 === p
                            ? "border-blue-600 bg-blue-50 text-blue-700"
                            : "border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        {p}:12
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="mt-2 grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">Rise (ft)</label>
                    <input
                      type="number"
                      min={0.5}
                      step={0.5}
                      value={riseFt}
                      onChange={(e) => setRiseFt(Math.max(0.5, Number(e.target.value)))}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">Run (ft)</label>
                    <input
                      type="number"
                      min={1}
                      step={0.5}
                      value={runFt}
                      onChange={(e) => setRunFt(Math.max(1, Number(e.target.value)))}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Building Width / Span (ft)
                </label>
                <input
                  type="number"
                  min={6}
                  max={100}
                  value={buildingSpanFt}
                  onChange={(e) => setBuildingSpanFt(Math.max(4, Number(e.target.value)))}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Ridge Length (ft)
                </label>
                <input
                  type="number"
                  min={6}
                  max={200}
                  value={buildingLengthFt}
                  onChange={(e) => setBuildingLengthFt(Math.max(4, Number(e.target.value)))}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Eave Overhang (inches)
                </label>
                <input
                  type="number"
                  min={0}
                  max={48}
                  value={overhangIn}
                  onChange={(e) => setOverhangIn(Math.max(0, Number(e.target.value)))}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium"
                />
              </div>

              {inputs.mode === "metal" ? (
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Metal Panel Coverage
                  </label>
                  <select
                    value={metalPanelWidthIn}
                    onChange={(e) => setMetalPanelWidthIn(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium"
                  >
                    <option value={36}>36&quot; Ribbed / Ag Panel</option>
                    <option value={16}>16&quot; Standing Seam</option>
                    <option value={24}>24&quot; Commercial Panel</option>
                  </select>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    {inputs.mode === "shingle" || inputs.mode === "square"
                      ? "Waste Factor (%)"
                      : "Rafter Spacing"}
                  </label>
                  {inputs.mode === "shingle" || inputs.mode === "square" ? (
                    <select
                      value={wastePercent}
                      onChange={(e) => setWastePercent(Number(e.target.value))}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium"
                    >
                      <option value={10}>10% (Simple Gable)</option>
                      <option value={15}>15% (Hip / Dormers)</option>
                      <option value={20}>20% (Cut-Up Complex)</option>
                    </select>
                  ) : (
                    <select
                      value={rafterSpacingIn}
                      onChange={(e) => setRafterSpacingIn(Number(e.target.value))}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium"
                    >
                      <option value={16}>16&quot; On-Center</option>
                      <option value={24}>24&quot; On-Center</option>
                    </select>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2.5 text-xs font-bold text-white hover:bg-slate-800 no-print"
            >
              <Printer className="h-3.5 w-3.5" />
              Print Roof Spec &amp; Cut Sheet
            </button>
          </div>
        </div>

        {/* Right 3D Viewport */}
        <div className="lg:col-span-7">
          <ThreeViewport
            title="Live 3D Roof Geometry"
            subtitle={`${calc.pitchRatio.toFixed(1)}:12 pitch (${calc.angleDeg.toFixed(1)}°) • ${Math.round(calc.slopedAreaSqFt)} sq ft true roof area`}
            exportFilename={`buildspec3d-roof-${inputs.mode}.png`}
            buildScene={buildScene}
            depsKey={depsKey}
          />
        </div>
      </div>

      {/* Primary KPI Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Roof Pitch
          </p>
          <p className="mt-1 text-2xl font-extrabold text-blue-700 tabular-nums">
            {calc.pitchRatio.toFixed(1)}:12
          </p>
          <p className="mt-0.5 text-xs text-slate-500">{calc.gradePercent.toFixed(1)}% grade</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Slope Angle
          </p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900 tabular-nums">
            {calc.angleDeg.toFixed(2)}°
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            Multiplier: {calc.slopeMultiplier.toFixed(4)}×
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Total Rafter Length
          </p>
          <p className="mt-1 text-2xl font-extrabold text-amber-600 tabular-nums">
            {calc.totalRafterLengthFt.toFixed(2)} ft
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            Buy {calc.recommendedLumberFt} ft board
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Plumb / Seat Cuts
          </p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900 tabular-nums">
            {calc.plumbCutDeg.toFixed(1)}° / {calc.seatCutDeg.toFixed(1)}°
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            Ridge peak +{calc.peakHeightFt.toFixed(2)} ft
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Roofing Area (Sq Ft)
          </p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900 tabular-nums">
            {Math.round(calc.slopedAreaSqFt).toLocaleString()}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            {Math.round(calc.slopedWithWasteSqFt).toLocaleString()} w/ waste
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Roofing Squares
          </p>
          <p className="mt-1 text-2xl font-extrabold text-emerald-700 tabular-nums">
            {calc.roofingSquares.toFixed(2)} sq
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            {calc.shingleBundles} shingle bundles
          </p>
        </div>
      </div>

      {/* Materials Shopping List */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm print-break-inside-avoid">
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
            Roofing Materials &amp; Framing Cut List
          </h3>
          <span className="text-xs font-semibold text-slate-500">
            1 Roofing Square = 100 sq ft sloped surface
          </span>
        </div>
        <div className="divide-y divide-slate-100">
          {calc.shoppingList.map((row) => (
            <div
              key={row.item}
              className="flex flex-col justify-between gap-1 px-5 py-3 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-sm font-bold text-slate-900">{row.item}</p>
                <p className="text-xs text-slate-500">{row.spec}</p>
              </div>
              <span className="inline-flex w-fit rounded-md bg-amber-50 px-3 py-1 font-mono text-sm font-bold text-amber-800">
                {row.qty}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
