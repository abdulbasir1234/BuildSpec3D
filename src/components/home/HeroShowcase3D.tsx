"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ThreeViewport } from "@/components/common/ThreeViewport";

type DemoPresetId = "stairs" | "roof" | "concrete";

const DEMO_META: Record<
  DemoPresetId,
  {
    label: string;
    title: string;
    specs: string[];
    href: string;
    cta: string;
    badge: string;
  }
> = {
  stairs: {
    label: "3D Stair Stringer",
    title: "9 ft Floor-to-Floor Staircase",
    specs: ["14 Risers @ 7-11/16\"", "10-1/2\" Tread Run", "3× 2×12×16 ft PT"],
    href: "/stairs/stringer-calculator",
    cta: "Customize in Stair Calculator",
    badge: "IRC R311.7 Pass",
  },
  roof: {
    label: "6:12 Roof Rafters",
    title: "24 ft × 32 ft Gable Roof Framing",
    specs: ["26.6° Slope (6:12)", "14.42 ft Common Rafter", "38× 2×8 Rafters @ 16\" O.C."],
    href: "/roofing/rafter-length-calculator",
    cta: "Customize in Rafter Tool",
    badge: "1.118× Pitch Factor",
  },
  concrete: {
    label: "Porch Concrete Steps",
    title: "4-Step Solid Poured Entryway",
    specs: ["48\" Wide × 7\" Rise", "0.74 cu yd Total Mix", "34 × 80 lb Bags (10% waste)"],
    href: "/stairs/concrete-steps-calculator",
    cta: "Customize Concrete Steps",
    badge: "4,000 PSI Spec",
  },
};

export function HeroShowcase3D() {
  const [preset, setPreset] = useState<DemoPresetId>("stairs");
  const active = DEMO_META[preset];

  const buildScene = useCallback(
    (rootGroup: THREE.Group) => {
      if (preset === "roof") {
        const span = 5.2;
        const len = 6.8;
        const wallH = 1.9;
        const peakH = 1.3;
        const angle = Math.atan2(peakH, span / 2);
        const rafterLen = Math.hypot(span / 2 + 0.35, peakH + 0.175);

        const wallMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.9 });
        const woodMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.65 });
        const ridgeMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.6 });
        const deckMat = new THREE.MeshStandardMaterial({
          color: 0x334155,
          roughness: 0.5,
          transparent: true,
          opacity: 0.5,
        });

        const base = new THREE.Mesh(new THREE.BoxGeometry(span, wallH, len), wallMat);
        base.position.set(0, wallH / 2, 0);
        rootGroup.add(base);

        const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.22, len + 0.6), ridgeMat);
        ridge.position.set(0, wallH + peakH - 0.06, 0);
        rootGroup.add(ridge);

        const rafterGeom = new THREE.BoxGeometry(rafterLen, 0.14, 0.06);
        const count = 11;
        for (let i = 0; i < count; i++) {
          const z = -len / 2 + (i / (count - 1)) * len;
          const r1 = new THREE.Mesh(rafterGeom, woodMat);
          r1.rotation.z = angle;
          r1.position.set(-(span / 4 + 0.08), wallH + peakH / 2 - 0.06, z);
          rootGroup.add(r1);

          const r2 = new THREE.Mesh(rafterGeom, woodMat);
          r2.rotation.z = -angle;
          r2.position.set(span / 4 + 0.08, wallH + peakH / 2 - 0.06, z);
          rootGroup.add(r2);
        }

        const halfDeck = new THREE.Mesh(new THREE.BoxGeometry(rafterLen, 0.05, len + 0.6), deckMat);
        halfDeck.rotation.z = -angle;
        halfDeck.position.set(span / 4 + 0.08, wallH + peakH / 2 + 0.06, 0);
        rootGroup.add(halfDeck);

        return {
          cameraPosition: [6.4, 5.1, 7.2] as [number, number, number],
          target: [0, 2.0, 0] as [number, number, number],
          legend: [
            { color: "#d97706", label: "2×8 Rafters @ 16\" O.C." },
            { color: "#1d4ed8", label: "Ridge Board" },
          ],
        };
      }

      if (preset === "concrete") {
        const concreteMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.85 });
        const trimMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.7 });
        const steps = 4;
        const rH = 0.58;
        const tR = 1.0;
        const w = 4.0;

        const shape = new THREE.Shape();
        shape.moveTo(0, 0);
        for (let i = 0; i < steps; i++) {
          shape.lineTo(i * tR, (i + 1) * rH);
          shape.lineTo((i + 1) * tR, (i + 1) * rH);
        }
        shape.lineTo(steps * tR, 0);
        shape.closePath();

        const geom = new THREE.ExtrudeGeometry(shape, { depth: w, bevelEnabled: false });
        const mesh = new THREE.Mesh(geom, concreteMat);
        mesh.position.set(-(steps * tR) / 2, 0.2, -w / 2);
        mesh.castShadow = true;
        rootGroup.add(mesh);

        const pad = new THREE.Mesh(new THREE.BoxGeometry(steps * tR + 0.8, 0.25, w + 0.6), trimMat);
        pad.position.set(0, 0.125, 0);
        rootGroup.add(pad);

        return {
          cameraPosition: [4.8, 3.3, 5.6] as [number, number, number],
          target: [0, 1.0, 0] as [number, number, number],
          legend: [
            { color: "#94a3b8", label: "4,000 PSI Poured Concrete" },
            { color: "#475569", label: "4\" Gravel/Concrete Base" },
          ],
        };
      }

      // Default: 3D Stair Stringer flight
      const nTreads = 9;
      const rH = 0.62;
      const tR = 0.88;
      const w = 3.0;
      const treadThk = 0.085;

      const stringerMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.7 });
      const treadMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.65 });
      const riserMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.85 });

      const shape = new THREE.Shape();
      shape.moveTo(0, 0);
      for (let i = 0; i < nTreads; i++) {
        const y = (i + 1) * rH - treadThk;
        shape.lineTo(i * tR, y);
        shape.lineTo((i + 1) * tR, y);
      }
      shape.lineTo(nTreads * tR, Math.max(0, nTreads * rH - 1.15));
      shape.lineTo(0.85, 0);
      shape.closePath();

      const strGeom = new THREE.ExtrudeGeometry(shape, { depth: 0.125, bevelEnabled: false });
      const runLen = nTreads * tR;
      for (const frac of [0, 0.5, 1]) {
        const sMesh = new THREE.Mesh(strGeom, stringerMat);
        sMesh.position.set(-runLen / 2, 0, -w / 2 + frac * (w - 0.125));
        sMesh.castShadow = true;
        rootGroup.add(sMesh);
      }

      const treadGeom = new THREE.BoxGeometry(tR + 0.07, treadThk, w);
      const riserGeom = new THREE.BoxGeometry(0.05, rH - treadThk, w - 0.04);
      for (let i = 0; i < nTreads; i++) {
        const tm = new THREE.Mesh(treadGeom, treadMat);
        tm.position.set(-runLen / 2 + i * tR + tR / 2 - 0.02, (i + 1) * rH - treadThk / 2, 0);
        tm.castShadow = true;
        rootGroup.add(tm);

        const rm = new THREE.Mesh(riserGeom, riserMat);
        rm.position.set(-runLen / 2 + i * tR + 0.03, i * rH + (rH - treadThk) / 2, 0);
        rootGroup.add(rm);
      }

      const totalH = nTreads * rH;
      return {
        cameraPosition: [6.8, 4.9, 7.6] as [number, number, number],
        target: [0, totalH * 0.45, 0] as [number, number, number],
        legend: [
          { color: "#d97706", label: "3× 2×12 Notched Stringers" },
          { color: "#92400e", label: "Oak / PT Treads" },
        ],
      };
    },
    [preset]
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-900/5">
      {/* Switcher Pills */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(DEMO_META) as DemoPresetId[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setPreset(key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                preset === key
                  ? "bg-slate-900 text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {DEMO_META[key].label}
            </button>
          ))}
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
          <CheckCircle2 className="h-3 w-3" />
          {active.badge}
        </span>
      </div>

      {/* Live Interactive Three.js Canvas */}
      <ThreeViewport
        title={active.title}
        subtitle="Interactive WebGL Model — Drag to rotate"
        exportFilename={`buildspec3d-preview-${preset}.png`}
        buildScene={buildScene}
        depsKey={preset}
        heightClass="h-[300px] sm:h-[330px]"
      />

      {/* Spec Pills + Direct Tool Link */}
      <div className="mt-3 flex flex-col justify-between gap-2.5 px-1 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-1.5">
          {active.specs.map((spec) => (
            <span
              key={spec}
              className="rounded-md bg-slate-100 px-2 py-1 font-mono text-[11px] font-bold text-slate-700"
            >
              {spec}
            </span>
          ))}
        </div>
        <Link
          href={active.href}
          className="inline-flex shrink-0 items-center gap-1 text-xs font-extrabold text-blue-600 hover:text-blue-700"
        >
          <span>{active.cta}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
