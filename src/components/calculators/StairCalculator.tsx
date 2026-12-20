"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { CheckCircle2, AlertTriangle, Printer, Share2, Check } from "lucide-react";
import { ThreeViewport } from "@/components/common/ThreeViewport";
import { calculateStairs, StairInputs, StairMode } from "@/lib/engines/stairs";
import {
  formatDecimalInches,
  formatLength,
  parseLengthToInches,
  UnitSystem,
} from "@/lib/units";

interface StairCalculatorProps {
  defaultMode: StairMode;
}

const MODE_PRESETS: Record<StairMode, Partial<StairInputs>> = {
  stringer: {
    totalRiseIn: 108,
    targetTreadRunIn: 10.5,
    stairWidthIn: 36,
    mountStyle: "standard",
    stringerSpacingIn: 16,
    treadThicknessIn: 1.0,
  },
  landing: {
    totalRiseIn: 112,
    targetTreadRunIn: 10.5,
    stairWidthIn: 36,
    mountStyle: "standard",
    landingDepthIn: 36,
    landingShape: "l-shape",
    stringerSpacingIn: 16,
  },
  deck: {
    totalRiseIn: 48,
    targetTreadRunIn: 11.25,
    stairWidthIn: 42,
    mountStyle: "standard",
    stringerSpacingIn: 12,
    treadThicknessIn: 1.0,
  },
  concrete: {
    totalRiseIn: 28,
    targetTreadRunIn: 12,
    stairWidthIn: 48,
    mountStyle: "standard",
    slabBaseThicknessIn: 4,
    wastePercent: 10,
  },
};

export function StairCalculator({ defaultMode }: StairCalculatorProps) {
  const preset = MODE_PRESETS[defaultMode];

  const [unit, setUnit] = useState<UnitSystem>("imperial");
  const [riseText, setRiseText] = useState(String(preset.totalRiseIn ?? 96));
  const [treadText, setTreadText] = useState(String(preset.targetTreadRunIn ?? 10.5));
  const [widthText, setWidthText] = useState(String(preset.stairWidthIn ?? 36));
  const [mountStyle, setMountStyle] = useState<"standard" | "flush">(
    preset.mountStyle ?? "standard"
  );
  const [stringerSpacingIn, setStringerSpacingIn] = useState(preset.stringerSpacingIn ?? 16);
  const [landingDepthIn, setLandingDepthIn] = useState(preset.landingDepthIn ?? 36);
  const [landingShape, setLandingShape] = useState<"l-shape" | "straight">(
    preset.landingShape ?? "l-shape"
  );
  const [slabBaseThicknessIn, setSlabBaseThicknessIn] = useState(
    preset.slabBaseThicknessIn ?? 4
  );
  const [wastePercent, setWastePercent] = useState(preset.wastePercent ?? 10);
  const [copied, setCopied] = useState(false);

  // Hydrate optional share parameters on mount without triggering CSR bailout
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      const r = params.get("rise");
      const t = params.get("tread");
      const w = params.get("width");
      const m = params.get("mount");
      if (r && Number(r) > 0) setRiseText(r);
      if (t && Number(t) > 0) setTreadText(t);
      if (w && Number(w) > 0) setWidthText(w);
      if (m === "flush" || m === "standard") setMountStyle(m);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const inputs: StairInputs = useMemo(() => {
    const parsedRise = parseLengthToInches(riseText);
    const parsedTread = parseLengthToInches(treadText);
    const parsedWidth = parseLengthToInches(widthText);
    return {
      mode: defaultMode,
      totalRiseIn: parsedRise && parsedRise >= 12 ? parsedRise : preset.totalRiseIn ?? 96,
      targetTreadRunIn:
        parsedTread && parsedTread >= 8 ? parsedTread : preset.targetTreadRunIn ?? 10.5,
      stairWidthIn: parsedWidth && parsedWidth >= 24 ? parsedWidth : preset.stairWidthIn ?? 36,
      mountStyle,
      treadThicknessIn: preset.treadThicknessIn ?? 1.0,
      stringerSpacingIn,
      landingDepthIn,
      landingShape,
      slabBaseThicknessIn,
      wastePercent,
    };
  }, [
    defaultMode,
    riseText,
    treadText,
    widthText,
    mountStyle,
    stringerSpacingIn,
    landingDepthIn,
    landingShape,
    slabBaseThicknessIn,
    wastePercent,
    preset,
  ]);

  const calc = useMemo(() => calculateStairs(inputs), [inputs]);

  // Build Three.js 3D staircase model in meters-scaled scene units (1 unit = 12 inches / 1 ft)
  const buildScene = useCallback(
    (rootGroup: THREE.Group) => {
      const IN_TO_UNIT = 1 / 12;
      const rH = calc.riserHeightIn * IN_TO_UNIT;
      const tR = calc.treadRunIn * IN_TO_UNIT;
      const w = inputs.stairWidthIn * IN_TO_UNIT;
      const treadThk = inputs.treadThicknessIn * IN_TO_UNIT;

      const stringerMat = new THREE.MeshStandardMaterial({
        color: inputs.mode === "deck" ? 0xa38b61 : 0xd4a373,
        roughness: 0.72,
      });
      const treadMat = new THREE.MeshStandardMaterial({
        color: inputs.mode === "deck" ? 0x8b6f47 : 0x9c6644,
        roughness: 0.65,
      });
      const riserMat = new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        roughness: 0.85,
      });
      const concreteMat = new THREE.MeshStandardMaterial({
        color: 0x94a3b8,
        roughness: 0.9,
      });
      const postMat = new THREE.MeshStandardMaterial({
        color: 0x785d3d,
        roughness: 0.75,
      });

      if (inputs.mode === "concrete") {
        const basePad = inputs.slabBaseThicknessIn * IN_TO_UNIT;
        const n = calc.numRisers;
        const shape = new THREE.Shape();
        shape.moveTo(0, 0);
        for (let i = 0; i < n; i++) {
          const x0 = i * tR;
          const yTop = (i + 1) * rH;
          shape.lineTo(x0, yTop);
          shape.lineTo(x0 + tR, yTop);
        }
        shape.lineTo(n * tR, 0);
        shape.closePath();

        const geom = new THREE.ExtrudeGeometry(shape, {
          depth: w,
          bevelEnabled: false,
        });
        const mesh = new THREE.Mesh(geom, concreteMat);
        mesh.position.set(-(n * tR) / 2, basePad * 0.1, -w / 2);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        rootGroup.add(mesh);

        // Slab pad beneath
        const padGeom = new THREE.BoxGeometry(n * tR + 0.6, basePad, w + 0.4);
        const padMesh = new THREE.Mesh(padGeom, concreteMat);
        padMesh.position.set(0, basePad / 2, 0);
        rootGroup.add(padMesh);

        const totalHeight = n * rH;
        const span = Math.max(n * tR, totalHeight, w);
        return {
          cameraPosition: [span * 1.1, totalHeight * 1.15 + 1.5, span * 1.35] as [
            number,
            number,
            number,
          ],
          target: [0, totalHeight * 0.45, 0] as [number, number, number],
          legend: [{ color: "#94a3b8", label: `Poured Concrete (${calc.concreteCubicYd.toFixed(2)} cu yd)` }],
        };
      }

      // Helper to render one straight notched stringer flight
      const addFlight = (
        flightGroup: THREE.Group,
        risersCount: number,
        startY: number,
        includeRisers: boolean
      ) => {
        const treadsCount =
          inputs.mountStyle === "flush" ? risersCount : Math.max(1, risersCount - 1);
        const sThk = 1.5 * IN_TO_UNIT;
        const boardDepth = 11.25 * IN_TO_UNIT;

        // Build sawtooth stringer profile in XY
        const shape = new THREE.Shape();
        shape.moveTo(0, 0);
        for (let i = 0; i < treadsCount; i++) {
          const x = i * tR;
          const yStepTop = (i + 1) * rH - treadThk;
          shape.lineTo(x, Math.max(0.02, yStepTop));
          shape.lineTo(x + tR, Math.max(0.02, yStepTop));
        }
        // Back plumb cut
        const topBackY = treadsCount * rH - treadThk;
        const pitchRad = Math.atan2(rH, tR);
        const verticalDepth = boardDepth / Math.cos(pitchRad);
        const backBottomY = topBackY - verticalDepth;
        shape.lineTo(treadsCount * tR, Math.max(0, backBottomY));

        // Bottom edge down to floor
        const bottomInterceptX = Math.max(0.2, (verticalDepth - rH) / Math.tan(pitchRad));
        shape.lineTo(bottomInterceptX, 0);
        shape.closePath();

        const stringerGeom = new THREE.ExtrudeGeometry(shape, {
          depth: sThk,
          bevelEnabled: false,
        });

        const count = calc.stringerCount;
        for (let s = 0; s < count; s++) {
          const zFrac = count === 1 ? 0.5 : s / (count - 1);
          const zPos = -w / 2 + zFrac * (w - sThk);
          const sMesh = new THREE.Mesh(stringerGeom, stringerMat);
          sMesh.position.set(0, startY, zPos);
          sMesh.castShadow = true;
          sMesh.receiveShadow = true;
          flightGroup.add(sMesh);
        }

        // Treads & optional closed risers
        const treadGeom = new THREE.BoxGeometry(tR + 0.08, treadThk, w);
        const riserGeom = new THREE.BoxGeometry(0.06, Math.max(0.05, rH - treadThk), w - 0.04);

        for (let i = 0; i < treadsCount; i++) {
          const x = i * tR;
          const y = startY + (i + 1) * rH - treadThk / 2;
          const tMesh = new THREE.Mesh(treadGeom, treadMat);
          tMesh.position.set(x + tR / 2 - 0.03, y, 0);
          tMesh.castShadow = true;
          tMesh.receiveShadow = true;
          flightGroup.add(tMesh);

          if (includeRisers) {
            const rMesh = new THREE.Mesh(riserGeom, riserMat);
            rMesh.position.set(x + 0.03, startY + i * rH + (rH - treadThk) / 2, 0);
            flightGroup.add(rMesh);
          }
        }

        return treadsCount * tR;
      };

      if (inputs.mode === "landing") {
        const landDepth = inputs.landingDepthIn * IN_TO_UNIT;
        const landHeight = calc.lowerRisers * rH;

        const lowerGroup = new THREE.Group();
        const lowerLen = addFlight(lowerGroup, calc.lowerRisers, 0, true);
        lowerGroup.position.set(-lowerLen - landDepth * 0.5, 0, 0);
        rootGroup.add(lowerGroup);

        // Landing deck platform + 4 posts
        const platformThickness = 0.65;
        const platGeom = new THREE.BoxGeometry(landDepth, platformThickness, w);
        const platMesh = new THREE.Mesh(platGeom, treadMat);
        platMesh.position.set(0, landHeight - platformThickness / 2, 0);
        platMesh.castShadow = true;
        platMesh.receiveShadow = true;
        rootGroup.add(platMesh);

        const postGeom = new THREE.BoxGeometry(0.28, landHeight - platformThickness, 0.28);
        const postOffsets: [number, number][] = [
          [-landDepth / 2 + 0.16, -w / 2 + 0.16],
          [landDepth / 2 - 0.16, -w / 2 + 0.16],
          [-landDepth / 2 + 0.16, w / 2 - 0.16],
          [landDepth / 2 - 0.16, w / 2 - 0.16],
        ];
        for (const [px, pz] of postOffsets) {
          const post = new THREE.Mesh(postGeom, postMat);
          post.position.set(px, (landHeight - platformThickness) / 2, pz);
          post.castShadow = true;
          rootGroup.add(post);
        }

        // Upper flight
        const upperGroup = new THREE.Group();
        addFlight(upperGroup, calc.upperRisers, landHeight, true);
        if (inputs.landingShape === "l-shape") {
          upperGroup.rotation.y = -Math.PI / 2;
          upperGroup.position.set(0, 0, w / 2);
        } else {
          upperGroup.position.set(landDepth / 2, 0, 0);
        }
        rootGroup.add(upperGroup);

        const totalH = inputs.totalRiseIn * IN_TO_UNIT;
        const span = Math.max(totalH, lowerLen + landDepth, w * 2) + 2;
        return {
          cameraPosition: [span * 0.85, totalH * 0.95 + 2.5, span * 0.95] as [
            number,
            number,
            number,
          ],
          target: [0, totalH * 0.45, 0] as [number, number, number],
          legend: [
            { color: "#d4a373", label: `${calc.stringerCount}× 2×12 Stringers / Flight` },
            { color: "#9c6644", label: "Treads & Landing Platform" },
            { color: "#785d3d", label: "4×4 Support Posts" },
          ],
        };
      }

      // Straight stringer / Deck stair mode
      const flightGroup = new THREE.Group();
      const runUnits = addFlight(
        flightGroup,
        calc.numRisers,
        0,
        inputs.mode === "stringer"
      );
      flightGroup.position.set(-runUnits / 2, 0, 0);
      rootGroup.add(flightGroup);

      // Upper floor ledger reference line/block
      const totalH = inputs.totalRiseIn * IN_TO_UNIT;
      const ledgerMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.8 });
      const ledgerGeom = new THREE.BoxGeometry(0.4, 0.85, w + 0.6);
      const ledgerMesh = new THREE.Mesh(ledgerGeom, ledgerMat);
      ledgerMesh.position.set(runUnits / 2 + 0.2, totalH - 0.425, 0);
      rootGroup.add(ledgerMesh);

      const span = Math.max(runUnits, totalH, w) + 1.5;
      return {
        cameraPosition: [span * 0.78, totalH * 0.9 + 2, span * 0.95] as [
          number,
          number,
          number,
        ],
        target: [0, totalH * 0.45, 0] as [number, number, number],
        legend: [
          {
            color: inputs.mode === "deck" ? "#a38b61" : "#d4a373",
            label: `${calc.stringerCount}× 2×12 Stringers (${calc.recommendedBoardFt} ft)`,
          },
          {
            color: inputs.mode === "deck" ? "#8b6f47" : "#9c6644",
            label: `${calc.numTreads} Treads`,
          },
          { color: "#64748b", label: "Top Header / Rim Joist" },
        ],
      };
    },
    [calc, inputs]
  );

  const handleCopyShareLink = async () => {
    const url = new URL(window.location.href);
    url.searchParams.set("rise", String(inputs.totalRiseIn));
    url.searchParams.set("tread", String(inputs.targetTreadRunIn));
    url.searchParams.set("width", String(inputs.stairWidthIn));
    url.searchParams.set("mount", mountStyle);
    window.history.replaceState({}, "", url.toString());
    await navigator.clipboard.writeText(url.toString());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const depsKey = JSON.stringify({
    calc,
    unit,
    landingShape,
    landingDepthIn,
    slabBaseThicknessIn,
  });

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Inputs Panel */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm print-full-width">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              Dimensions &amp; Framing Specs
            </h2>
            <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold no-print">
              <button
                type="button"
                onClick={() => setUnit("imperial")}
                className={`rounded-md px-2.5 py-1 transition-colors ${
                  unit === "imperial"
                    ? "bg-white text-blue-700 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Imperial (in/ft)
              </button>
              <button
                type="button"
                onClick={() => setUnit("metric")}
                className={`rounded-md px-2.5 py-1 transition-colors ${
                  unit === "metric"
                    ? "bg-white text-blue-700 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Metric (mm)
              </button>
            </div>
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <label className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>Total Rise (Floor to Floor / Ground to Deck)</span>
                <span className="font-mono text-blue-700">
                  {formatLength(inputs.totalRiseIn, unit, { includeFeet: true })}
                </span>
              </label>
              <input
                type="text"
                value={riseText}
                onChange={(e) => setRiseText(e.target.value)}
                placeholder={`e.g. 108 or 9' 0" or 2400mm`}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
              <p className="mt-1 text-[11px] text-slate-500">
                Accepts inches (<code>96</code>), feet-inches (<code>8&apos; 4 1/2&quot;</code>),
                or metric (<code>2450mm</code>).
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Target Tread Run ({formatDecimalInches(inputs.targetTreadRunIn, unit)})
                </label>
                <input
                  type="text"
                  value={treadText}
                  onChange={(e) => setTreadText(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Stair Width ({formatDecimalInches(inputs.stairWidthIn, unit)})
                </label>
                <input
                  type="text"
                  value={widthText}
                  onChange={(e) => setWidthText(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            {inputs.mode !== "concrete" && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Top Step Mount
                  </label>
                  <select
                    value={mountStyle}
                    onChange={(e) =>
                      setMountStyle(e.target.value as "standard" | "flush")
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-blue-500 focus:outline-none"
                  >
                    <option value="standard">Step-Down Below Floor</option>
                    <option value="flush">Flush w/ Top Floor</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Stringer Spacing
                  </label>
                  <select
                    value={stringerSpacingIn}
                    onChange={(e) => setStringerSpacingIn(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-blue-500 focus:outline-none"
                  >
                    <option value={12}>12&quot; O.C. (Heavy / Composite)</option>
                    <option value={16}>16&quot; O.C. (Standard IRC)</option>
                  </select>
                </div>
              </div>
            )}

            {inputs.mode === "landing" && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Landing Configuration
                  </label>
                  <select
                    value={landingShape}
                    onChange={(e) =>
                      setLandingShape(e.target.value as "l-shape" | "straight")
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-blue-500 focus:outline-none"
                  >
                    <option value="l-shape">90° L-Shaped Turn</option>
                    <option value="straight">Straight Landing</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Landing Depth (in)
                  </label>
                  <input
                    type="number"
                    min={36}
                    max={96}
                    value={landingDepthIn}
                    onChange={(e) => setLandingDepthIn(Math.max(36, Number(e.target.value)))}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {inputs.mode === "concrete" && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Base Slab Thickness (in)
                  </label>
                  <input
                    type="number"
                    min={4}
                    max={12}
                    value={slabBaseThicknessIn}
                    onChange={(e) =>
                      setSlabBaseThicknessIn(Math.max(2, Number(e.target.value)))
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Overfill / Waste (%)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={25}
                    value={wastePercent}
                    onChange={(e) => setWastePercent(Math.max(0, Number(e.target.value)))}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Live IRC Status Banner */}
            <div
              className={`rounded-lg border p-3 text-xs ${
                calc.ircChecks.allPass
                  ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                  : "border-amber-200 bg-amber-50 text-amber-950"
              }`}
            >
              <div className="flex items-center gap-2 font-bold">
                {calc.ircChecks.allPass ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>Passes US IRC R311.7 Dimensional Guidelines</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="h-4 w-4 text-amber-600" />
                    <span>Check IRC Limits Before Cutting</span>
                  </>
                )}
              </div>
              <div className="mt-1.5 grid grid-cols-3 gap-2 text-[11px]">
                <span>
                  Riser &le; 7-3/4&quot;:{" "}
                  <strong>{calc.ircChecks.riserOk ? "OK" : "Exceeds"}</strong>
                </span>
                <span>
                  Tread &ge; 10&quot;:{" "}
                  <strong>{calc.ircChecks.treadOk ? "OK" : "Short"}</strong>
                </span>
                <span>
                  {inputs.mode === "concrete" ? (
                    <>2R+T: <strong>{calc.comfortSum2RPlusT.toFixed(1)}&quot;</strong></>
                  ) : (
                    <>
                      Throat &ge; 3.5&quot;:{" "}
                      <strong>{calc.throatDepthIn.toFixed(2)}&quot;</strong>
                    </>
                  )}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-2 pt-1 no-print">
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Share2 className="h-3.5 w-3.5" />}
                {copied ? "Link Copied" : "Share Spec URL"}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-bold text-white hover:bg-slate-800"
              >
                <Printer className="h-3.5 w-3.5" />
                Print Cut Sheet
              </button>
            </div>
          </div>
        </div>

        {/* Right 3D Interactive Viewport */}
        <div className="lg:col-span-7">
          <ThreeViewport
            title="Live 3D Structural Assembly"
            subtitle={`${calc.numRisers} risers @ ${formatLength(calc.riserHeightIn, unit)} • ${calc.pitchDeg.toFixed(1)}° slope`}
            exportFilename={`buildspec3d-stairs-${inputs.mode}.png`}
            buildScene={buildScene}
            depsKey={depsKey}
          />
        </div>
      </div>

      {/* Primary Results & Jobsite Cut Sheet */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Total Risers (Steps)
          </p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900 tabular-nums">
            {calc.numRisers}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">{calc.numTreads} treads</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Exact Riser Height
          </p>
          <p className="mt-1 text-2xl font-extrabold text-blue-700 tabular-nums">
            {formatLength(calc.riserHeightIn, unit)}
          </p>
          <p className="mt-0.5 text-xs text-slate-500 font-mono">
            {calc.riserHeightIn.toFixed(3)}&quot; decimal
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Tread Run Depth
          </p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900 tabular-nums">
            {formatLength(calc.treadRunIn, unit)}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">w/o nosing overhang</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Total Horizontal Run
          </p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900 tabular-nums">
            {formatLength(calc.totalRunIn, unit, { includeFeet: true })}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            {inputs.mode === "landing"
              ? `Lower ${calc.lowerRisers} / Upper ${calc.upperRisers} risers`
              : `${(calc.totalRunIn / 12).toFixed(2)} ft`}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            {inputs.mode === "concrete" ? "Concrete Volume" : "Stringer Length"}
          </p>
          <p className="mt-1 text-2xl font-extrabold text-amber-600 tabular-nums">
            {inputs.mode === "concrete"
              ? `${calc.concreteCubicYd.toFixed(2)} yd³`
              : formatLength(calc.stringerLengthIn, unit, { includeFeet: true })}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            {inputs.mode === "concrete"
              ? `${calc.bags80Lb} × 80 lb bags`
              : `Buy ${calc.recommendedBoardFt} ft 2×12`}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Stair Pitch Angle
          </p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900 tabular-nums">
            {calc.pitchDeg.toFixed(1)}°
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            Ideal: 30°–38°
          </p>
        </div>
      </div>

      {/* Material Cut & Shopping List Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm print-break-inside-avoid">
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
            Jobsite Materials &amp; Cut List
          </h3>
          <span className="text-xs font-semibold text-slate-500">
            {inputs.mode === "concrete"
              ? `Includes ${inputs.wastePercent}% overage`
              : `${calc.stringerCount} stringers @ ${inputs.stringerSpacingIn}" O.C.`}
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
              <span className="inline-flex w-fit rounded-md bg-blue-50 px-3 py-1 font-mono text-sm font-bold text-blue-700">
                {row.qty}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
