"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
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
  doorsOpen?: boolean;
  ledOn?: boolean;
  exploded?: boolean;
  warmLight?: boolean;
}

export function ThreeWoodViewport({
  parts,
  selectedId,
  onSelectPart,
  cameraPreset = "perspective",
  doorsOpen = false,
  ledOn = false,
  exploded = false,
  warmLight = true,
}: Props) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const meshesRef = useRef<THREE.Mesh[]>([]);

  const [yaw, setYaw] = useState(0.58);
  const [pitch, setPitch] = useState(0.42);
  const [zoom, setZoom] = useState(2.5);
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

    const w = el.clientWidth || 800;
    const h = el.clientHeight || 600;
    const camera = new THREE.PerspectiveCamera(38, w / h, 0.05, 80);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    renderer.setSize(w, h);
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

    const observer = new ResizeObserver(() => {
      if (!el || !rendererRef.current || !cameraRef.current) return;
      const nw = el.clientWidth || 800;
      const nh = el.clientHeight || 600;
      cameraRef.current.aspect = nw / nh;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(nw, nh);
      rendererRef.current.render(scene, cameraRef.current);
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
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
    const mouse = new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );
    const ray = new THREE.Raycaster();
    ray.setFromCamera(mouse, cameraRef.current);
    const hits = ray.intersectObjects(meshesRef.current, false);
    if (hits.length > 0 && hits[0].object.userData?.partId) {
      onSelectPart(hits[0].object.userData.partId);
    }
  };

  return (
    <div
      ref={mountRef}
      onWheel={(e) => setZoom((z) => Math.min(6.5, Math.max(1.2, z + e.deltaY * 0.002)))}
      onPointerDown={(e) => { drag.current = { active: true, moved: false, x: e.clientX, y: e.clientY }; }}
      onPointerMove={(e) => {
        if (!drag.current.active) return;
        const dx = e.clientX - drag.current.x;
        const dy = e.clientY - drag.current.y;
        if (Math.abs(dx) > 2 || Math.abs(dy) > 2) drag.current.moved = true;
        drag.current.x = e.clientX;
        drag.current.y = e.clientY;
        setYaw((y) => y - dx * 0.01);
        setPitch((p) => Math.min(1.4, Math.max(0.08, p + dy * 0.008)));
      }}
      onPointerUp={(e) => { handleSelect(e); drag.current.active = false; }}
      onPointerLeave={() => { drag.current.active = false; }}
      className="w-full h-full bg-[#EFE7DC] cursor-grab active:cursor-grabbing touch-none overflow-hidden"
    />
  );
}