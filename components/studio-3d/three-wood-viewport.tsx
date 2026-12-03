"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RotateCcw, ZoomIn, ZoomOut, Sun, Camera, Layers, DoorOpen, Lightbulb } from "lucide-react";
import { setupStudioEnvironment } from "./studio-scene-setup";
import { CameraPresetView } from "./studio-cad-toolbar";
import { buildWoodPartMeshes } from "./wood-mesh-builder";
import { applyExplodedOffset, attachDimensionBox } from "./studio-exploded-helpers";
import { applyInteractiveOpenings, attachWarmLedLight } from "./studio-interactive-fx";

export interface WoodPart {
  id: string;
  name: string;
  partType: "panel" | "pillar" | "cabinet" | "cushion" | "frame";
  shape?: "rect" | "oval" | "arch" | "rounded" | "bevel" | "round_leg" | "tapered_leg" | "turned_leg";
  w: number; h: number; d: number;
  x: number; y: number; z: number;
  rotY: number;
  materialId: string;
  finishId?: string;
}

interface Props {
  parts: WoodPart[];
  selectedId: string | null;
  onSelectPart: (id: string) => void;
  cameraPreset?: CameraPresetView;
}

export function ThreeWoodViewport({ parts, selectedId, onSelectPart, cameraPreset = "perspective" }: Props) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const meshesRef = useRef<THREE.Mesh[]>([]);

  const [yaw, setYaw] = useState(0.58);
  const [pitch, setPitch] = useState(0.42);
  const [zoom, setZoom] = useState(2.9);
  const [warmLight, setWarmLight] = useState(true);
  const [exploded, setExploded] = useState(false);
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [ledOn, setLedOn] = useState(false);
  const drag = useRef({ active: false, moved: false, x: 0, y: 0 });

  useEffect(() => {
    if (cameraPreset === "top") { setYaw(0); setPitch(1.48); }
    else if (cameraPreset === "front") { setYaw(0); setPitch(0.05); }
    else if (cameraPreset === "side") { setYaw(Math.PI / 2); setPitch(0.05); }
    else { setYaw(0.58); setPitch(0.42); }
  }, [cameraPreset]);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;
    setupStudioEnvironment(scene, warmLight);

    const camera = new THREE.PerspectiveCamera(38, (el.clientWidth || 640) / (el.clientHeight || 480), 0.05, 80);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    renderer.setSize(el.clientWidth || 640, el.clientHeight || 480);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    rendererRef.current = renderer;

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = ledOn ? 0.45 : 0.7;

    el.innerHTML = "";
    el.appendChild(renderer.domElement);

    const openedParts = applyInteractiveOpenings(parts, doorsOpen);
    const activeParts = applyExplodedOffset(openedParts, exploded);
    meshesRef.current = buildWoodPartMeshes(scene, activeParts, selectedId);
    attachDimensionBox(scene, activeParts.find((p) => p.id === selectedId));
    attachWarmLedLight(scene, activeParts, ledOn);

    return () => {
      meshesRef.current.forEach((m) => m.geometry.dispose());
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, [parts, selectedId, warmLight, exploded, doorsOpen, ledOn]);

  useEffect(() => {
    if (!cameraRef.current || !rendererRef.current || !sceneRef.current) return;
    cameraRef.current.position.set(
      Math.sin(yaw) * Math.cos(pitch) * zoom,
      Math.sin(pitch) * zoom + 0.52,
      Math.cos(yaw) * Math.cos(pitch) * zoom
    );
    cameraRef.current.lookAt(0, 0.45, 0);
    rendererRef.current.render(sceneRef.current, cameraRef.current);
  }, [yaw, pitch, zoom, parts, selectedId, warmLight, exploded, doorsOpen, ledOn]);

  const handleSelect = (e: React.PointerEvent<HTMLDivElement>) => {
    if (drag.current.moved || !mountRef.current || !cameraRef.current) return;
    const rect = mountRef.current.getBoundingClientRect();
    const mouse = new THREE.Vector2(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    const ray = new THREE.Raycaster();
    ray.setFromCamera(mouse, cameraRef.current);
    const hits = ray.intersectObjects(meshesRef.current, false);
    if (hits.length > 0 && hits[0].object.userData?.partId) {
      onSelectPart(hits[0].object.userData.partId);
    }
  };

  const selectedPart = parts.find((p) => p.id === selectedId);

  return (
    <div className="relative rounded-2xl overflow-hidden border-2 border-[#C88A4B]/50 bg-[#EFE7DC] shadow-lg">
      <div className="absolute top-3 inset-x-3 z-20 flex flex-wrap justify-between gap-1.5 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-1.5 bg-white/95 px-2.5 py-1.5 rounded-full shadow border border-[#E6DCD3] text-[11px] font-bold text-[#3D2414]">
          <button type="button" onClick={() => setZoom((z) => Math.max(1.2, z - 0.35))}><ZoomIn className="w-4 h-4" /></button>
          <button type="button" onClick={() => setZoom((z) => Math.min(6.5, z + 0.35))}><ZoomOut className="w-4 h-4" /></button>
          <button type="button" onClick={() => { setYaw(0.58); setPitch(0.42); setZoom(2.9); }} className="flex items-center gap-1 px-1"><RotateCcw className="w-3.5 h-3.5" /><span>360°</span></button>
        </div>

        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setDoorsOpen(!doorsOpen)}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full shadow border text-[11px] font-bold transition ${
              doorsOpen ? "bg-[#3D2414] text-amber-100 border-[#3D2414]" : "bg-white/95 text-[#3D2414] border-[#E6DCD3]"
            }`}
          >
            <DoorOpen className="w-3.5 h-3.5 text-[#05C3A2]" />
            <span>{doorsOpen ? "\u063a\u0644\u0642 \u0627\u0644\u0636\u0644\u0641" : "\u0641\u062a\u062d \u0627\u0644\u0636\u0644\u0641"}</span>
          </button>

          <button
            type="button"
            onClick={() => setLedOn(!ledOn)}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full shadow border text-[11px] font-bold transition ${
              ledOn ? "bg-amber-500 text-white border-amber-500" : "bg-white/95 text-[#3D2414] border-[#E6DCD3]"
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>LED</span>
          </button>

          <button
            type="button"
            onClick={() => setExploded(!exploded)}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full shadow border text-[11px] font-bold transition ${
              exploded ? "bg-[#3D2414] text-amber-100 border-[#3D2414]" : "bg-white/95 text-[#3D2414] border-[#E6DCD3]"
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-[#05C3A2]" />
            <span>{exploded ? "\u062a\u062c\u0645\u064a\u0639" : "\u062a\u0641\u0643\u064a\u0643 3D"}</span>
          </button>

          <button type="button" onClick={() => {
            if (!rendererRef.current) return;
            const a = document.createElement("a");
            a.download = `tamco-3d-${Date.now()}.png`;
            a.href = rendererRef.current.domElement.toDataURL("image/png");
            a.click();
          }} className="flex items-center gap-1 bg-white/95 px-2.5 py-1.5 rounded-full shadow border border-[#E6DCD3] text-[11px] font-bold text-[#3D2414]">
            <Camera className="w-3.5 h-3.5 text-[#05C3A2]" /><span>HD</span>
          </button>

          <button type="button" onClick={() => setWarmLight(!warmLight)} className="flex items-center gap-1 bg-white/95 px-2.5 py-1.5 rounded-full shadow border border-[#E6DCD3] text-[11px] font-bold text-[#3D2414]">
            <Sun className="w-3.5 h-3.5 text-[#C88A4B]" /><span>{warmLight ? "\u0627\u0644\u0645\u0639\u0631\u0636" : "\u0646\u0647\u0627\u0631\u064a\u0629"}</span>
          </button>
        </div>
      </div>

      {selectedPart && (
        <div className="absolute bottom-9 left-3 z-20 bg-[#3D2414]/90 text-amber-100 px-3 py-1 rounded-lg text-[11px] font-bold shadow">
          {selectedPart.name}: {selectedPart.w} × {selectedPart.d} × {selectedPart.h} cm
        </div>
      )}
      <div
        ref={mountRef}
        onPointerDown={(e) => { drag.current = { active: true, moved: false, x: e.clientX, y: e.clientY }; }}
        onPointerMove={(e) => {
          if (!drag.current.active) return;
          const dx = e.clientX - drag.current.x;
          const dy = e.clientY - drag.current.y;
          if (Math.abs(dx) > 2 || Math.abs(dy) > 2) drag.current.moved = true;
          drag.current.x = e.clientX; drag.current.y = e.clientY;
          setYaw((y) => y - dx * 0.01);
          setPitch((p) => Math.min(1.4, Math.max(0.08, p + dy * 0.008)));
        }}
        onPointerUp={(e) => { handleSelect(e); drag.current.active = false; }}
        onPointerLeave={() => { drag.current.active = false; }}
        className="w-full h-[490px] cursor-grab active:cursor-grabbing touch-none"
      />
<div className="bg-[#FAF7F2] px-3 py-1.5 border-t border-[#E6DCD3] text-center text-[11px] font-medium text-[#6B5344]">
        {"\u0627\u0633\u062d\u0628 \u0644\u0644\u062a\u062f\u0648\u064a\u0631 360\u00b0 \u062f\u0627\u062e\u0644 \u0635\u0627\u0644\u0629 \u0627\u0644\u0639\u0631\u0636 \u2022 \u0627\u0646\u0642\u0631 \u0639\u0644\u0649 \u0623\u064a \u0642\u0637\u0639\u0629 \u0644\u062a\u0639\u062f\u064a\u0644 \u0623\u0628\u0639\u0627\u062f\u0647\u0627"}
      </div>
    </div>
  );
}
      
 
