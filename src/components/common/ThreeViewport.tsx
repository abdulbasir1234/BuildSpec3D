"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Camera, RotateCcw, Box } from "lucide-react";

export interface ThreeViewportProps {
  title: string;
  subtitle?: string;
  exportFilename?: string;
  buildScene: (rootGroup: THREE.Group) => {
    cameraPosition?: [number, number, number];
    target?: [number, number, number];
    legend?: { color: string; label: string }[];
  };
  depsKey: string;
  heightClass?: string;
}

export function ThreeViewport({
  title,
  subtitle,
  exportFilename = "buildspec3d-model.png",
  buildScene,
  depsKey,
  heightClass = "h-[380px] sm:h-[430px]",
}: ThreeViewportProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const defaultCameraPosRef = useRef<[number, number, number]>([6, 4.5, 7]);
  const defaultTargetRef = useRef<[number, number, number]>([0, 1.2, 0]);
  const [legend, setLegend] = useState<{ color: string; label: string }[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        preserveDrawingBuffer: true,
        alpha: false,
      });
    } catch {
      container.innerHTML =
        '<div class="flex h-full items-center justify-center p-6 text-center text-sm text-slate-600">3D WebGL preview is unavailable in this browser environment, but all calculated dimensions and cut-sheet values remain active.</div>';
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 400;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf1f5f9);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 200);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.maxPolarAngle = Math.PI * 0.495;
    controls.minDistance = 2;
    controls.maxDistance = 40;
    controlsRef.current = controls;

    // Architectural studio lighting
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 0.95);
    hemiLight.position.set(0, 18, 0);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.15);
    dirLight.position.set(8, 14, 9);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.45);
    fillLight.position.set(-8, 6, -6);
    scene.add(fillLight);

    // Subtle ground grid
    const grid = new THREE.GridHelper(24, 24, 0x94a3b8, 0xe2e8f0);
    grid.position.y = -0.002;
    scene.add(grid);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const meta = buildScene(rootGroup);
    const camPos = meta.cameraPosition ?? [6, 4.5, 7];
    const target = meta.target ?? [0, 1.2, 0];
    defaultCameraPosRef.current = camPos;
    defaultTargetRef.current = target;

    const legendRaf = requestAnimationFrame(() => {
      setLegend(meta.legend ?? []);
    });

    camera.position.set(...camPos);
    controls.target.set(...target);
    controls.update();

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(200, Math.floor(entry.contentRect.width));
      const h = Math.max(200, Math.floor(entry.contentRect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(legendRaf);
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.dispose();
      rootGroup.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [buildScene, depsKey]);

  const handleResetView = () => {
    const cam = cameraRef.current;
    const controls = controlsRef.current;
    if (!cam || !controls) return;
    cam.position.set(...defaultCameraPosRef.current);
    controls.target.set(...defaultTargetRef.current);
    controls.update();
  };

  const handleExportPng = () => {
    const renderer = rendererRef.current;
    if (!renderer) return;
    const url = renderer.domElement.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = exportFilename;
    link.click();
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm print-break-inside-avoid">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Box className="h-4 w-4 text-blue-600" />
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-800">{title}</p>
            {subtitle && <p className="text-[11px] text-slate-500">{subtitle}</p>}
          </div>
        </div>
        <div className="flex items-center gap-1.5 no-print">
          <button
            type="button"
            onClick={handleResetView}
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
          <button
            type="button"
            onClick={handleExportPng}
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <Camera className="h-3.5 w-3.5" />
            PNG
          </button>
        </div>
      </div>

      <div className={`relative w-full bg-slate-100 ${heightClass}`}>
        <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
        <div className="pointer-events-none absolute bottom-2.5 left-3 rounded-md bg-white/90 px-2 py-1 text-[11px] font-medium text-slate-600 shadow-sm backdrop-blur-sm no-print">
          Drag to orbit &bull; Scroll to zoom &bull; Right-drag to pan
        </div>
      </div>

      {legend.length > 0 && (
        <div className="flex flex-wrap items-center gap-4 border-t border-slate-200 bg-white px-4 py-2 text-xs text-slate-600">
          {legend.map((item) => (
            <div key={item.label} className="flex items-center gap-1.5">
              <span
                className="inline-block h-2.5 w-2.5 rounded-sm border border-black/15"
                style={{ backgroundColor: item.color }}
              />
              <span className="font-medium">{item.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
