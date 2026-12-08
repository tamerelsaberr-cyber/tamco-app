"use client";

import React, { useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import * as THREE from "three";
import { useCncStore } from "../../hooks/use-cnc-store";
import { WOOD_SPECS } from "../../lib/cnc/cnc-types";
import { computeDesignReliefHeight } from "../../lib/cnc/cnc-relief-patterns";

function WoodReliefBoard() {
  const { wood, widthMm, heightMm, depthMm, selectedDesign } = useCncStore();
  const woodSpec = WOOD_SPECS[wood];

  const boardW = Math.max(1.2, widthMm / 500);
  const boardH = Math.max(1.2, heightMm / 500);
  const reliefScale = Math.max(0.045, depthMm / 68);

  const reliefGeometry = useMemo(() => {
    const wSeg = 240;
    const hSeg = 240;
    const planeW = boardW * 0.94;
    const planeH = boardH * 0.94;
    const aspect = boardW / boardH;
    const geo = new THREE.PlaneGeometry(planeW, planeH, wSeg, hSeg);
    const pos = geo.attributes.position;

    const colors = new Float32Array(pos.count * 3);
    const baseColor = new THREE.Color(woodSpec.colorHex);
    const deepCarveColor = baseColor.clone().multiplyScalar(0.32);

    for (let i = 0; i < pos.count; i++) {
      const nx = pos.getX(i) / (planeW / 2);
      const ny = pos.getY(i) / (planeH / 2);
      const z = computeDesignReliefHeight({
        designId: selectedDesign.id,
        category: selectedDesign.category,
        nx,
        ny,
        aspect,
        reliefScale,
      });
      pos.setZ(i, z);

      const ratio = Math.min(1, Math.max(0, Math.pow(z / (reliefScale * 0.8), 0.85)));
      const vertexColor = deepCarveColor.clone().lerp(baseColor, ratio);
      colors[i * 3] = vertexColor.r;
      colors[i * 3 + 1] = vertexColor.g;
      colors[i * 3 + 2] = vertexColor.b;
    }

    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    return geo;
  }, [boardW, boardH, reliefScale, selectedDesign.id, selectedDesign.category, woodSpec.colorHex]);

  return (
    <group>
      <mesh receiveShadow castShadow position={[0, 0, -0.05]}>
        <boxGeometry args={[boardW, boardH, 0.1]} />
        <meshStandardMaterial color={woodSpec.colorHex} roughness={woodSpec.roughness} metalness={0.05} />
      </mesh>
      <mesh geometry={reliefGeometry} receiveShadow castShadow position={[0, 0, 0.002]}>
        <meshStandardMaterial vertexColors roughness={0.42} metalness={0.14} />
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

      <Canvas shadows camera={{ position: [0, -1.6, 2.7], fov: 44 }}>
        <ambientLight intensity={0.35} />
        <directionalLight position={[6, -4, 5]} intensity={1.8} castShadow />
        <directionalLight position={[-5, 6, 4]} intensity={0.7} color="#ffe8c8" />
        <WoodReliefBoard />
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