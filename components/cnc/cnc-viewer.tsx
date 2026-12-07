"use client";

import React, { useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stage, Environment } from "@react-three/drei";
import * as THREE from "three";
import { useCncStore } from "../../hooks/use-cnc-store";
import { WOOD_SPECS } from "../../lib/cnc/cnc-types";

function WoodReliefBoard() {
  const { wood, widthMm, heightMm, depthMm, selectedDesign } = useCncStore();
  const woodSpec = WOOD_SPECS[wood];

  const boardW = Math.max(1.2, widthMm / 500);
  const boardH = Math.max(1.2, heightMm / 500);
  const reliefScale = Math.max(0.02, depthMm / 120);

  const reliefGeometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(boardW * 0.85, boardH * 0.85, 64, 64);
    const pos = geo.attributes.position;
    const seed = selectedDesign.id.charCodeAt(selectedDesign.id.length - 1);

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const wave =
        Math.sin(x * (4 + (seed % 3))) * Math.cos(y * (4 + (seed % 3))) * reliefScale;
      pos.setZ(i, Math.max(0, wave + reliefScale * 0.5));
    }
    geo.computeVertexNormals();
    return geo;
  }, [boardW, boardH, reliefScale, selectedDesign.id]);

  return (
    <group>
      <mesh receiveShadow castShadow position={[0, 0, -0.05]}>
        <boxGeometry args={[boardW, boardH, 0.1]} />
        <meshStandardMaterial
          color={woodSpec.colorHex}
          roughness={woodSpec.roughness}
          metalness={0.05}
        />
      </mesh>

      <mesh geometry={reliefGeometry} receiveShadow castShadow position={[0, 0, 0.002]}>
        <meshStandardMaterial
          color={woodSpec.colorHex}
          roughness={woodSpec.roughness * 0.85}
          metalness={0.08}
        />
      </mesh>
    </group>
  );
}

export function CncViewer() {
  const { wood, widthMm, heightMm, depthMm, uploadedFileName, selectedDesign } = useCncStore();
  const woodSpec = WOOD_SPECS[wood];

  return (
    <div className="relative w-full h-[380px] sm:h-[450px] rounded-2xl overflow-hidden border border-[#D8C7B4] bg-gradient-to-b from-[#2B1E16] to-[#1A120D] shadow-inner">
      <div className="absolute top-3 right-3 left-3 z-10 flex flex-wrap justify-between items-center gap-2 pointer-events-none">
        <span className="bg-black/60 backdrop-blur-md text-amber-200 text-xs font-bold px-3 py-1.5 rounded-lg border border-amber-500/30">
          🪵 الخامة: {woodSpec.nameAr} | العمق: {depthMm} مم
        </span>
        <span className="bg-black/60 backdrop-blur-md text-emerald-300 text-xs font-bold px-3 py-1.5 rounded-lg border border-emerald-500/30">
          📐 {widthMm} × {heightMm} مم
        </span>
      </div>

      <Canvas shadows camera={{ position: [0, -1.8, 2.8], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 8]} intensity={1.2} castShadow />
        <Stage environment="city" intensity={0.5} adjustCamera={false}>
          <WoodReliefBoard />
        </Stage>
        <Environment preset="studio" />
        <OrbitControls enablePan={true} enableZoom={true} maxPolarAngle={Math.PI / 2} />
      </Canvas>

      <div className="absolute bottom-3 right-3 left-3 z-10 flex justify-between items-center bg-black/65 backdrop-blur-md px-3 py-2 rounded-xl text-xs text-white">
        <span className="truncate font-medium">
          {uploadedFileName ? `📡 ملف سكانر مرفوع: ${uploadedFileName}` : `🎨 تصميم: ${selectedDesign.titleAr}`}
        </span>
        <span className="text-amber-300 font-bold shrink-0">اسحب للتدوير 360°</span>
      </div>
    </div>
  );
}